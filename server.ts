import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(__dirname, 'data');
const BOOKINGS_FILE = path.resolve(DATA_DIR, 'consultations.json');

interface StoredConsultation {
  bookingCode: string;
  name: string;
  phone: string;
  phoneLast4: string;
  spaceType: string;
  areaPyeong: number;
  budgetRange: string;
  finishTier: string;
  referenceProject: string;
  location: string;
  preferredDate: string;
  preferredTime: string;
  consultationMethod: 'studio' | 'site' | 'phone';
  notes: string;
  status: 'confirmed' | 'cancelled';
  createdAt: string;
}

const VALID_TIMES = new Set([
  '10:00',
  '11:30',
  '14:00',
  '15:30',
  '17:00',
  '18:30',
]);

function ensureDataStore(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(BOOKINGS_FILE)) {
    fs.writeFileSync(BOOKINGS_FILE, '[]', 'utf-8');
  }
}

function readConsultations(): StoredConsultation[] {
  ensureDataStore();
  try {
    const raw = fs.readFileSync(BOOKINGS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeConsultations(records: StoredConsultation[]): void {
  ensureDataStore();
  const tempPath = `${BOOKINGS_FILE}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(records, null, 2), 'utf-8');
  fs.renameSync(tempPath, BOOKINGS_FILE);
}

function sanitizeString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/[<>]/g, '').slice(0, maxLen);
}

function generateBookingCode(existing: StoredConsultation[]): string {
  const existingSet = new Set(existing.map((item) => item.bookingCode));
  const year = new Date().getFullYear();
  for (let i = 0; i < 20; i += 1) {
    const num = Math.floor(1000 + Math.random() * 9000);
    const candidate = `GL-${year}-${num}`;
    if (!existingSet.has(candidate)) {
      return candidate;
    }
  }
  return `GL-${year}-${Date.now().toString().slice(-4)}`;
}

async function createApp() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'gio-interior' });
  });

  app.get('/api/consultations/slots', (req, res) => {
    const date = sanitizeString(req.query.date, 16);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      res.status(400).json({ error: '유효한 날짜 형식(YYYY-MM-DD)이 필요합니다.' });
      return;
    }
    const records = readConsultations();
    const bookedTimes = records
      .filter((r) => r.preferredDate === date && r.status === 'confirmed')
      .map((r) => r.preferredTime);

    res.json({ date, bookedTimes });
  });

  app.post('/api/consultations', (req, res) => {
    const body = req.body ?? {};
    const name = sanitizeString(body.name, 40);
    const phoneRaw = sanitizeString(body.phone, 24);
    const phoneDigits = phoneRaw.replace(/\D/g, '');
    const spaceType = sanitizeString(body.spaceType, 40);
    const areaPyeong = Number(body.areaPyeong);
    const budgetRange = sanitizeString(body.budgetRange, 50);
    const finishTier = sanitizeString(body.finishTier, 40) || '스탠다드 리뉴얼';
    const referenceProject = sanitizeString(body.referenceProject, 80);
    const location = sanitizeString(body.location, 80);
    const preferredDate = sanitizeString(body.preferredDate, 16);
    const preferredTime = sanitizeString(body.preferredTime, 10);
    const methodRaw = sanitizeString(body.consultationMethod, 16);
    const consultationMethod: 'studio' | 'site' | 'phone' =
      methodRaw === 'site' || methodRaw === 'phone' ? methodRaw : 'studio';
    const notes = sanitizeString(body.notes, 600);

    if (name.length < 2) {
      res.status(400).json({ error: '성함을 2자 이상 정확히 입력해 주세요.' });
      return;
    }
    if (phoneDigits.length < 10 || phoneDigits.length > 11) {
      res.status(400).json({ error: '유효한 휴대폰 번호(10~11자리)를 입력해 주세요.' });
      return;
    }
    if (!spaceType || !budgetRange) {
      res.status(400).json({ error: '공간 유형과 희망 예산 범위를 선택해 주세요.' });
      return;
    }
    if (!Number.isFinite(areaPyeong) || areaPyeong < 5 || areaPyeong > 500) {
      res.status(400).json({ error: '시공 평수는 5평에서 500평 사이로 입력해 주세요.' });
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
      res.status(400).json({ error: '상담 희망 날짜를 선택해 주세요.' });
      return;
    }
    if (!VALID_TIMES.has(preferredTime)) {
      res.status(400).json({ error: '유효한 상담 시간대를 선택해 주세요.' });
      return;
    }

    const todayStr = new Date().toISOString().slice(0, 10);
    if (preferredDate < todayStr) {
      res.status(400).json({ error: '과거 날짜로는 상담을 예약할 수 없습니다.' });
      return;
    }

    const records = readConsultations();
    const conflict = records.find(
      (r) =>
        r.preferredDate === preferredDate &&
        r.preferredTime === preferredTime &&
        r.status === 'confirmed'
    );

    if (conflict) {
      res.status(409).json({ error: '선택하신 날짜와 시간은 이미 예약되었습니다. 다른 시간을 선택해 주세요.' });
      return;
    }

    const formattedPhone =
      phoneDigits.length === 11
        ? `${phoneDigits.slice(0, 3)}-${phoneDigits.slice(3, 7)}-${phoneDigits.slice(7)}`
        : `${phoneDigits.slice(0, 3)}-${phoneDigits.slice(3, 6)}-${phoneDigits.slice(6)}`;

    const newRecord: StoredConsultation = {
      bookingCode: generateBookingCode(records),
      name,
      phone: formattedPhone,
      phoneLast4: phoneDigits.slice(-4),
      spaceType,
      areaPyeong: Math.round(areaPyeong),
      budgetRange,
      finishTier,
      referenceProject: referenceProject || '미지정 (맞춤 제안)',
      location: location || '상담 시 협의',
      preferredDate,
      preferredTime,
      consultationMethod,
      notes,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    records.push(newRecord);
    writeConsultations(records);

    res.status(201).json({
      consultation: {
        bookingCode: newRecord.bookingCode,
        name: newRecord.name,
        phone: newRecord.phone,
        spaceType: newRecord.spaceType,
        areaPyeong: newRecord.areaPyeong,
        budgetRange: newRecord.budgetRange,
        finishTier: newRecord.finishTier,
        referenceProject: newRecord.referenceProject,
        location: newRecord.location,
        preferredDate: newRecord.preferredDate,
        preferredTime: newRecord.preferredTime,
        consultationMethod: newRecord.consultationMethod,
        notes: newRecord.notes,
        status: newRecord.status,
        createdAt: newRecord.createdAt,
      },
    });
  });

  app.get('/api/consultations/lookup', (req, res) => {
    const code = sanitizeString(req.query.code, 24).toUpperCase();
    const phoneLast4 = sanitizeString(req.query.phoneLast4, 4).replace(/\D/g, '');

    if (!code || phoneLast4.length !== 4) {
      res.status(400).json({ error: '예약 번호와 휴대폰 뒷자리 4자리를 모두 입력해 주세요.' });
      return;
    }

    const records = readConsultations();
    const match = records.find(
      (r) => r.bookingCode.toUpperCase() === code && r.phoneLast4 === phoneLast4
    );

    if (!match) {
      res.status(404).json({ error: '일치하는 상담 예약 내역을 찾을 수 없습니다.' });
      return;
    }

    res.json({
      consultation: {
        bookingCode: match.bookingCode,
        name: match.name,
        phone: match.phone,
        spaceType: match.spaceType,
        areaPyeong: match.areaPyeong,
        budgetRange: match.budgetRange,
        finishTier: match.finishTier,
        referenceProject: match.referenceProject,
        location: match.location,
        preferredDate: match.preferredDate,
        preferredTime: match.preferredTime,
        consultationMethod: match.consultationMethod,
        notes: match.notes,
        status: match.status,
        createdAt: match.createdAt,
      },
    });
  });

  app.patch('/api/consultations/:code/cancel', (req, res) => {
    const code = sanitizeString(req.params.code, 24).toUpperCase();
    const phoneLast4 = sanitizeString(req.body?.phoneLast4, 4).replace(/\D/g, '');

    if (!code || phoneLast4.length !== 4) {
      res.status(400).json({ error: '본인 확인을 위해 휴대폰 뒷자리 4자리가 필요합니다.' });
      return;
    }

    const records = readConsultations();
    const idx = records.findIndex(
      (r) => r.bookingCode.toUpperCase() === code && r.phoneLast4 === phoneLast4
    );

    if (idx === -1) {
      res.status(404).json({ error: '예약 정보를 찾을 수 없습니다.' });
      return;
    }

    records[idx].status = 'cancelled';
    writeConsultations(records);

    res.json({
      consultation: {
        bookingCode: records[idx].bookingCode,
        name: records[idx].name,
        phone: records[idx].phone,
        spaceType: records[idx].spaceType,
        areaPyeong: records[idx].areaPyeong,
        budgetRange: records[idx].budgetRange,
        finishTier: records[idx].finishTier,
        referenceProject: records[idx].referenceProject,
        location: records[idx].location,
        preferredDate: records[idx].preferredDate,
        preferredTime: records[idx].preferredTime,
        consultationMethod: records[idx].consultationMethod,
        notes: records[idx].notes,
        status: records[idx].status,
        createdAt: records[idx].createdAt,
      },
    });
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`지오인테리어 server running on http://0.0.0.0:${PORT}`);
  });
}

createApp();
