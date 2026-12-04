import { FormEvent, useEffect, useState } from 'react';
import { ArrowUpRight, Calendar, CheckCircle2, Clock, MapPin, Search, XCircle } from 'lucide-react';
import {
  BUDGET_OPTIONS,
  CONSULTATION_TIME_SLOTS,
  NAVER_BLOG_URL,
  PORTFOLIO_PROJECTS,
  SPACE_TYPE_OPTIONS,
  STUDIO_INFO,
} from '../data/studioData';
import { ConsultationMethod, ConsultationRecord } from '../types/studio';

export interface BookingPrefill {
  spaceType?: string;
  areaPyeong?: number;
  budgetRange?: string;
  finishTier?: string;
  referenceProject?: string;
}

interface ConsultationBookingProps {
  prefill?: BookingPrefill | null;
}

function getTodayDateString(): string {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offsetMs).toISOString().slice(0, 10);
}

function getTomorrowDateString(): string {
  const now = new Date();
  now.setDate(now.getDate() + 1);
  const offsetMs = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offsetMs).toISOString().slice(0, 10);
}

function formatKoreanPhoneInput(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

const METHOD_LABELS: Record<ConsultationMethod, string> = {
  studio: '스튜디오 대면 미팅',
  site: '현장 방문 실측 상담',
  phone: '1차 유선 · 화상 상담',
};

export function ConsultationBooking({ prefill }: ConsultationBookingProps) {
  const [activeTab, setActiveTab] = useState<'book' | 'lookup'>('book');

  // Booking form state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [spaceType, setSpaceType] = useState(SPACE_TYPE_OPTIONS[0]);
  const [areaPyeong, setAreaPyeong] = useState<number>(28);
  const [budgetRange, setBudgetRange] = useState(BUDGET_OPTIONS[2]);
  const [finishTier, setFinishTier] = useState('스탠다드 리뉴얼 (Standard Renewal)');
  const [referenceProject, setReferenceProject] = useState('미지정 (맞춤 제안)');
  const [location, setLocation] = useState('');
  const [preferredDate, setPreferredDate] = useState(getTomorrowDateString());
  const [preferredTime, setPreferredTime] = useState('14:00');
  const [consultationMethod, setConsultationMethod] = useState<ConsultationMethod>('studio');
  const [notes, setNotes] = useState('');

  // Slots & submission state
  const [bookedTimes, setBookedTimes] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<ConsultationRecord | null>(null);

  // Lookup state
  const [lookupCode, setLookupCode] = useState('');
  const [lookupLast4, setLookupLast4] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState('');
  const [lookupResult, setLookupResult] = useState<ConsultationRecord | null>(null);
  const [cancelling, setCancelling] = useState(false);

  // Apply external prefill from Portfolio Modal or Estimator
  useEffect(() => {
    if (!prefill) return;
    setActiveTab('book');
    setConfirmedBooking(null);
    if (prefill.spaceType) setSpaceType(prefill.spaceType);
    if (prefill.areaPyeong) setAreaPyeong(prefill.areaPyeong);
    if (prefill.budgetRange) setBudgetRange(prefill.budgetRange);
    if (prefill.finishTier) setFinishTier(prefill.finishTier);
    if (prefill.referenceProject) setReferenceProject(prefill.referenceProject);
  }, [prefill]);

  // Fetch booked slots whenever date changes
  useEffect(() => {
    let ignore = false;
    async function fetchSlots() {
      if (!preferredDate) return;
      setLoadingSlots(true);
      try {
        const res = await fetch(`/api/consultations/slots?date=${encodeURIComponent(preferredDate)}`);
        if (!res.ok) return;
        const data = await res.json();
        if (!ignore && Array.isArray(data.bookedTimes)) {
          setBookedTimes(data.bookedTimes);
          if (data.bookedTimes.includes(preferredTime)) {
            const firstAvailable = CONSULTATION_TIME_SLOTS.find(
              (slot) => !data.bookedTimes.includes(slot)
            );
            if (firstAvailable) setPreferredTime(firstAvailable);
          }
        }
      } catch {
        // Ignore silent slot fetch error
      } finally {
        if (!ignore) setLoadingSlots(false);
      }
    }
    fetchSlots();
    return () => {
      ignore = true;
    };
  }, [preferredDate, preferredTime]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitError('');

    const phoneDigits = phone.replace(/\D/g, '');
    if (name.trim().length < 2) {
      setSubmitError('성함을 2자 이상 정확히 입력해 주세요.');
      return;
    }
    if (phoneDigits.length < 10) {
      setSubmitError('연락 가능한 휴대폰 번호를 정확히 입력해 주세요.');
      return;
    }
    if (bookedTimes.includes(preferredTime)) {
      setSubmitError('선택하신 시간은 이미 예약 마감되었습니다. 다른 시간을 선택해 주세요.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone,
          spaceType,
          areaPyeong,
          budgetRange,
          finishTier,
          referenceProject,
          location: location.trim(),
          preferredDate,
          preferredTime,
          consultationMethod,
          notes: notes.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error || '예약 접수 중 문제가 발생했습니다.');
        return;
      }

      setConfirmedBooking(data.consultation);
      setBookedTimes((prev) => [...prev, preferredTime]);
    } catch {
      setSubmitError('네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleLookup(event: FormEvent) {
    event.preventDefault();
    setLookupError('');
    setLookupResult(null);

    if (!lookupCode.trim() || lookupLast4.trim().length !== 4) {
      setLookupError('예약 번호(예: GL-2026-1234)와 휴대폰 뒷자리 4자리를 입력해 주세요.');
      return;
    }

    setLookupLoading(true);
    try {
      const res = await fetch(
        `/api/consultations/lookup?code=${encodeURIComponent(lookupCode.trim())}&phoneLast4=${encodeURIComponent(lookupLast4.trim())}`
      );
      const data = await res.json();
      if (!res.ok) {
        setLookupError(data.error || '예약 내역을 찾을 수 없습니다.');
        return;
      }
      setLookupResult(data.consultation);
    } catch {
      setLookupError('예약 조회 중 오류가 발생했습니다.');
    } finally {
      setLookupLoading(false);
    }
  }

  async function handleCancelBooking(code: string, phoneLast4: string) {
    setCancelling(true);
    try {
      const res = await fetch(`/api/consultations/${encodeURIComponent(code)}/cancel`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneLast4 }),
      });
      const data = await res.json();
      if (res.ok) {
        setLookupResult(data.consultation);
        if (data.consultation.preferredDate === preferredDate) {
          setBookedTimes((prev) => prev.filter((t) => t !== data.consultation.preferredTime));
        }
      }
    } finally {
      setCancelling(false);
    }
  }

  return (
    <section id="consultation" className="bg-white py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.1em] text-[#6E6E73] mb-3">
                PRIVATE CONSULTATION
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3.1vw,2.6rem)] font-bold tracking-[-0.03em] text-[#111111] leading-[1.16] text-balance mb-5">
                지오인테리어
                <br />
                1:1 무료 방문 실측 · 견적 상담
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#424245]">
                관악구 인헌동·낙성대역 인근 1층 매장에 편하게 방문하시거나 현장 무료 실측을 예약해 주세요. 예산과 공간 조건에 맞는 가장 합리적인 시공 방향을 안내해 드립니다.
              </p>
            </div>

            <div className="inline-flex items-center gap-1 p-1 bg-[#F5F5F7] rounded-full border border-black/[0.06]">
              <button
                type="button"
                onClick={() => setActiveTab('book')}
                className={`px-5 py-2 text-[13px] font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'book'
                    ? 'bg-[#111111] text-white'
                    : 'text-[#6E6E73] hover:text-[#111111]'
                }`}
              >
                신규 상담 예약
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('lookup')}
                className={`px-5 py-2 text-[13px] font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'lookup'
                    ? 'bg-[#111111] text-white'
                    : 'text-[#6E6E73] hover:text-[#111111]'
                }`}
              >
                예약 조회 · 취소
              </button>
            </div>

            <div className="pt-6 border-t border-black/[0.08] space-y-5 text-[14px]">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#6E6E73] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[#111111]">{STUDIO_INFO.name} ({STUDIO_INFO.englishName})</p>
                  <p className="text-[#6E6E73]">{STUDIO_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-4 h-4 text-[#6E6E73] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[#111111]">상담 문의 · 운영 시간</p>
                  <p className="text-[#6E6E73] tabular-nums">{STUDIO_INFO.phone} · {STUDIO_INFO.tel}</p>
                  <p className="text-[#6E6E73] tabular-nums mt-0.5">{STUDIO_INFO.hours}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Calendar className="w-4 h-4 text-[#6E6E73] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[#111111]">공식 포트폴리오 채널</p>
                  <a
                    href={NAVER_BLOG_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#0066CC] font-medium hover:underline"
                  >
                    <span>blog.naver.com/giolivart</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {activeTab === 'lookup' ? (
              <div className="bg-[#F5F5F7] rounded-2xl p-6 md:p-9 border border-black/[0.06]">
                <h3 className="font-display text-[20px] font-bold text-[#111111] mb-2">
                  상담 예약 내역 조회
                </h3>
                <p className="text-[14px] text-[#6E6E73] mb-6">
                  예약 확정 시 발급된 예약 번호와 휴대폰 뒷자리 4자리를 입력해 주세요.
                </p>

                <form onSubmit={handleLookup} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="lookup-code" className="block text-[12px] font-semibold text-[#424245] mb-1.5">
                        예약 번호
                      </label>
                      <input
                        id="lookup-code"
                        type="text"
                        placeholder="예: GL-2026-4821"
                        value={lookupCode}
                        onChange={(e) => setLookupCode(e.target.value)}
                        className="w-full px-4 py-3 bg-white rounded-xl border border-black/[0.1] text-[14px] text-[#111111] focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                    <div>
                      <label htmlFor="lookup-last4" className="block text-[12px] font-semibold text-[#424245] mb-1.5">
                        휴대폰 뒷자리 4자리
                      </label>
                      <input
                        id="lookup-last4"
                        type="text"
                        inputMode="numeric"
                        maxLength={4}
                        placeholder="예: 1234"
                        value={lookupLast4}
                        onChange={(e) => setLookupLast4(e.target.value.replace(/\D/g, '').slice(0, 4))}
                        className="w-full px-4 py-3 bg-white rounded-xl border border-black/[0.1] text-[14px] text-[#111111] tabular-nums focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                  </div>

                  {lookupError && (
                    <div className="flex items-center gap-2 text-[13px] text-[#B91C1C] bg-white px-4 py-3 rounded-xl border border-[#B91C1C]/20">
                      <XCircle className="w-4 h-4 shrink-0" />
                      <span>{lookupError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={lookupLoading}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[14px] font-semibold text-white bg-[#111111] rounded-full hover:bg-[#2C2C2E] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Search className="w-4 h-4" />
                    <span>{lookupLoading ? '조회 중...' : '예약 내역 확인'}</span>
                  </button>
                </form>

                {lookupResult && (
                  <div className="mt-7 bg-white rounded-2xl p-6 border border-black/[0.08] space-y-4">
                    <div className="flex items-center justify-between gap-4 pb-4 border-b border-black/[0.06]">
                      <div>
                        <p className="text-[12px] text-[#6E6E73]">예약 번호</p>
                        <p className="font-display text-[18px] font-bold text-[#111111] tabular-nums">
                          {lookupResult.bookingCode}
                        </p>
                      </div>
                      <span
                        className={`text-[13px] font-semibold ${
                          lookupResult.status === 'confirmed' ? 'text-[#0066CC]' : 'text-[#6E6E73]'
                        }`}
                      >
                        {lookupResult.status === 'confirmed' ? '예약 확정됨' : '예약 취소됨'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
                      <div>
                        <span className="text-[#6E6E73]">예약자</span>
                        <p className="font-medium text-[#111111]">{lookupResult.name} ({lookupResult.phone})</p>
                      </div>
                      <div>
                        <span className="text-[#6E6E73]">상담 일시</span>
                        <p className="font-medium text-[#111111] tabular-nums">
                          {lookupResult.preferredDate} · {lookupResult.preferredTime}
                        </p>
                      </div>
                      <div>
                        <span className="text-[#6E6E73]">공간 및 규모</span>
                        <p className="font-medium text-[#111111] tabular-nums">
                          {lookupResult.spaceType} · {lookupResult.areaPyeong}평
                        </p>
                      </div>
                      <div>
                        <span className="text-[#6E6E73]">상담 방식</span>
                        <p className="font-medium text-[#111111]">
                          {METHOD_LABELS[lookupResult.consultationMethod]}
                        </p>
                      </div>
                    </div>

                    {lookupResult.status === 'confirmed' && (
                      <div className="pt-3 border-t border-black/[0.06] flex justify-end">
                        <button
                          type="button"
                          disabled={cancelling}
                          onClick={() =>
                            handleCancelBooking(lookupResult.bookingCode, lookupLast4.trim())
                          }
                          className="px-4 py-2 text-[13px] font-medium text-[#B91C1C] border border-[#B91C1C]/30 rounded-full hover:bg-[#FEF2F2] transition-colors cursor-pointer"
                        >
                          {cancelling ? '취소 처리 중...' : '예약 취소하기'}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : confirmedBooking ? (
              <div className="bg-[#F5F5F7] rounded-2xl p-7 md:p-10 border border-black/[0.08]">
                <div className="flex items-start justify-between gap-4 pb-6 border-b border-black/[0.08]">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#111111] shrink-0" />
                    <div>
                      <p className="text-[12px] font-semibold text-[#0066CC]">CONSULTATION CONFIRMED</p>
                      <h3 className="font-display text-[22px] font-bold text-[#111111]">
                        견적 상담 예약이 확정되었습니다
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="my-6 bg-white rounded-2xl p-6 border border-black/[0.06] space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-black/[0.06]">
                    <div>
                      <p className="text-[12px] text-[#6E6E73]">예약 번호 (조회 시 필요)</p>
                      <p className="font-display text-[22px] font-bold tracking-tight text-[#111111] tabular-nums">
                        {confirmedBooking.bookingCode}
                      </p>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="text-[12px] text-[#6E6E73]">상담 일정</p>
                      <p className="text-[16px] font-bold text-[#111111] tabular-nums">
                        {confirmedBooking.preferredDate} · {confirmedBooking.preferredTime}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
                    <div>
                      <span className="text-[#6E6E73]">신청인</span>
                      <p className="font-semibold text-[#111111] mt-0.5">
                        {confirmedBooking.name} ({confirmedBooking.phone})
                      </p>
                    </div>
                    <div>
                      <span className="text-[#6E6E73]">상담 방식</span>
                      <p className="font-semibold text-[#111111] mt-0.5">
                        {METHOD_LABELS[confirmedBooking.consultationMethod]}
                      </p>
                    </div>
                    <div>
                      <span className="text-[#6E6E73]">공간 유형 · 규모</span>
                      <p className="font-semibold text-[#111111] mt-0.5 tabular-nums">
                        {confirmedBooking.spaceType} · {confirmedBooking.areaPyeong}평
                      </p>
                    </div>
                    <div>
                      <span className="text-[#6E6E73]">희망 예산 · 마감 등급</span>
                      <p className="font-semibold text-[#111111] mt-0.5">
                        {confirmedBooking.budgetRange} / {confirmedBooking.finishTier}
                      </p>
                    </div>
                    <div>
                      <span className="text-[#6E6E73]">참고 포트폴리오 스타일</span>
                      <p className="font-semibold text-[#111111] mt-0.5">
                        {confirmedBooking.referenceProject}
                      </p>
                    </div>
                    <div>
                      <span className="text-[#6E6E73]">현장 위치</span>
                      <p className="font-semibold text-[#111111] mt-0.5">
                        {confirmedBooking.location}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <p className="text-[13px] text-[#6E6E73]">
                    담당 디자인 디렉터가 예약 시간 전 사전 안내 연락을 드립니다.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmedBooking(null);
                      setNotes('');
                    }}
                    className="px-5 py-2.5 text-[13px] font-semibold text-[#111111] bg-white border border-black/[0.12] rounded-full hover:border-[#111111] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    추가 상담 예약하기
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-[#F5F5F7] rounded-2xl p-6 md:p-9 border border-black/[0.06] space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="booking-name" className="block text-[12px] font-semibold text-[#424245] mb-1.5">
                      성함 *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      placeholder="홍길동"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 bg-white rounded-xl border border-black/[0.1] text-[14px] text-[#111111] focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                  <div>
                    <label htmlFor="booking-phone" className="block text-[12px] font-semibold text-[#424245] mb-1.5">
                      연락처 *
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      required
                      placeholder="010-0000-0000"
                      value={phone}
                      onChange={(e) => setPhone(formatKoreanPhoneInput(e.target.value))}
                      className="w-full px-4 py-3 bg-white rounded-xl border border-black/[0.1] text-[14px] text-[#111111] tabular-nums focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="booking-space" className="block text-[12px] font-semibold text-[#424245] mb-1.5">
                      공간 유형 *
                    </label>
                    <select
                      id="booking-space"
                      value={spaceType}
                      onChange={(e) => setSpaceType(e.target.value)}
                      className="w-full px-4 py-3 bg-white rounded-xl border border-black/[0.1] text-[14px] text-[#111111] focus:outline-none focus:border-[#111111]"
                    >
                      {SPACE_TYPE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="booking-area" className="block text-[12px] font-semibold text-[#424245] mb-1.5">
                      공급 면적 (평수) *
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        id="booking-area"
                        type="number"
                        min={5}
                        max={500}
                        required
                        value={areaPyeong}
                        onChange={(e) => setAreaPyeong(Number(e.target.value) || 10)}
                        className="w-28 px-4 py-3 bg-white rounded-xl border border-black/[0.1] text-[14px] text-[#111111] tabular-nums focus:outline-none focus:border-[#111111]"
                      />
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {[21, 28, 32, 42].map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setAreaPyeong(preset)}
                            className={`px-2.5 py-1.5 text-[12px] font-medium rounded-lg border transition-colors cursor-pointer tabular-nums ${
                              areaPyeong === preset
                                ? 'bg-[#111111] text-white border-[#111111]'
                                : 'bg-white text-[#6E6E73] border-black/[0.08] hover:text-[#111111]'
                            }`}
                          >
                            {preset}평
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="booking-budget" className="block text-[12px] font-semibold text-[#424245] mb-1.5">
                      희망 공사 예산 *
                    </label>
                    <select
                      id="booking-budget"
                      value={budgetRange}
                      onChange={(e) => setBudgetRange(e.target.value)}
                      className="w-full px-4 py-3 bg-white rounded-xl border border-black/[0.1] text-[14px] text-[#111111] focus:outline-none focus:border-[#111111]"
                    >
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="booking-ref" className="block text-[12px] font-semibold text-[#424245] mb-1.5">
                      참고 포트폴리오 스타일
                    </label>
                    <select
                      id="booking-ref"
                      value={referenceProject}
                      onChange={(e) => setReferenceProject(e.target.value)}
                      className="w-full px-4 py-3 bg-white rounded-xl border border-black/[0.1] text-[14px] text-[#111111] focus:outline-none focus:border-[#111111]"
                    >
                      <option value="미지정 (맞춤 제안)">미지정 (맞춤 제안)</option>
                      {PORTFOLIO_PROJECTS.map((proj) => (
                        <option key={proj.id} value={proj.title}>
                          {proj.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="booking-location" className="block text-[12px] font-semibold text-[#424245] mb-1.5">
                      현장 위치 (시/구/단지명)
                    </label>
                    <input
                      id="booking-location"
                      type="text"
                      placeholder="예: 서울 관악구 인헌동 / 낙성대역 인근 아파트·빌라"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full px-4 py-3 bg-white rounded-xl border border-black/[0.1] text-[14px] text-[#111111] focus:outline-none focus:border-[#111111]"
                    />
                  </div>

                  <div>
                    <span className="block text-[12px] font-semibold text-[#424245] mb-1.5">
                      상담 희망 방식 *
                    </span>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(['studio', 'site', 'phone'] as ConsultationMethod[]).map((method) => {
                        const active = consultationMethod === method;
                        const shortLabel =
                          method === 'studio' ? '스튜디오' : method === 'site' ? '현장 실측' : '유선 상담';
                        return (
                          <button
                            key={method}
                            type="button"
                            onClick={() => setConsultationMethod(method)}
                            className={`py-3 px-2 text-[13px] font-medium rounded-xl border transition-colors cursor-pointer whitespace-nowrap ${
                              active
                                ? 'bg-[#111111] text-white border-[#111111]'
                                : 'bg-white text-[#424245] border-black/[0.1] hover:border-[#111111]'
                            }`}
                          >
                            {shortLabel}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-black/[0.08] space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                    <div>
                      <label htmlFor="booking-date" className="block text-[12px] font-semibold text-[#424245] mb-1.5">
                        상담 희망 날짜 *
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        min={getTodayDateString()}
                        required
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full px-4 py-3 bg-white rounded-xl border border-black/[0.1] text-[14px] text-[#111111] tabular-nums focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                    <div className="text-[12px] text-[#6E6E73] pb-2">
                      {loadingSlots
                        ? '예약 가능 시간 확인 중...'
                        : '선택하신 날짜의 실시간 예약 가능 슬롯입니다.'}
                    </div>
                  </div>

                  <div>
                    <span className="block text-[12px] font-semibold text-[#424245] mb-2">
                      상담 시간 선택 *
                    </span>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                      {CONSULTATION_TIME_SLOTS.map((slot) => {
                        const isBooked = bookedTimes.includes(slot);
                        const isSelected = preferredTime === slot && !isBooked;
                        return (
                          <button
                            key={slot}
                            type="button"
                            disabled={isBooked}
                            onClick={() => setPreferredTime(slot)}
                            className={`py-2.5 px-2 rounded-xl border text-[13px] font-medium tabular-nums transition-colors ${
                              isBooked
                                ? 'bg-[#EAEAEF] text-[#9A9AA0] border-black/[0.05] cursor-not-allowed line-through'
                                : isSelected
                                ? 'bg-[#111111] text-white border-[#111111] cursor-pointer'
                                : 'bg-white text-[#111111] border-black/[0.1] hover:border-[#111111] cursor-pointer'
                            }`}
                            title={isBooked ? '예약 마감' : `${slot} 예약 가능`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="booking-notes" className="block text-[12px] font-semibold text-[#424245] mb-1.5">
                    희망 입주 시기 및 요청 사항
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    placeholder="입주 예정일, 선호하는 마감재, 가족 구성원 또는 브랜드 컨셉 등을 자유롭게 남겨주세요."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-4 py-3 bg-white rounded-xl border border-black/[0.1] text-[14px] text-[#111111] focus:outline-none focus:border-[#111111] resize-none"
                  />
                </div>

                {submitError && (
                  <div className="flex items-center gap-2 text-[13px] text-[#B91C1C] bg-white px-4 py-3 rounded-xl border border-[#B91C1C]/20">
                    <XCircle className="w-4 h-4 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 px-6 text-[15px] font-semibold text-white bg-[#111111] rounded-full hover:bg-[#2C2C2E] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {submitting ? '예약 처리 중...' : '견적 상담 예약 확정하기'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
