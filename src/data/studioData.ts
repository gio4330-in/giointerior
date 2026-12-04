import { FinishTier, PortfolioProject, ProcessStep } from '../types/studio';

export const NAVER_BLOG_URL = 'https://blog.naver.com/giolivart';

export const STUDIO_INFO = {
  name: '지오인테리어',
  englishName: 'GIO INTERIOR',
  address: '서울특별시 관악구 인헌길 101, 1층 (낙성대역 인근)',
  phone: '010-7440-4330',
  tel: '02-871-5571',
  hours: '월 – 토 10:00 – 19:00 (일요일·공휴일 사전 예약 상담)',
};

export const STUDIO_METRICS = [
  { value: '관악 · 낙성대', label: '인헌동 1층 로드샵 직영 상담 · 현장 밀착 감리' },
  { value: '200+', label: '관악·서울·경기 아파트·빌라·상가 시공 실적' },
  { value: '100% 직영', label: '거품 없는 실속 정찰제 견적 및 직접 시공' },
  { value: '책임 A/S', label: '준공 후 사후관리까지 책임지는 오랜 현장 경력' },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'inheon-samjung-31',
    title: '관악구 인헌동 삼정아파트 31평 전체 인테리어',
    englishTitle: 'Inheon-dong Samjung Apt 31PY',
    category: '주거 공간',
    location: '서울 관악구 인헌동',
    area: '31평 (102㎡)',
    duration: '4주',
    year: '2025',
    imageUrl: '/src/assets/images/blog/223850142206_5.jpg',
    featured: true,
    summary:
      '관악산 자락이 시원하게 보이는 인헌동 삼정아파트 31평형. 우물천장 간접등과 실링팬, 포세린 톤 마루로 넓고 단정한 미니멀 거실을 완성했습니다.',
    concept:
      '오래된 몰딩과 좁아 보이던 거실 구조를 단정하게 정리하고, 천장 우물 간접 조명과 매립 다운라이트만으로 눈이 편안한 조도를 구현했습니다. 합리적인 예산 안에서 창호·도배·바닥·도어 라인을 통일감 있게 마감한 대표 사례입니다.',
    materials: [
      '웜 그레이 무광 실크 벽지 & 슬림 걸레받이',
      '타일 느낌 광폭 강마루 (포세린 텍스처)',
      '천장 우물 간접등(3000K) & 화이트 실링팬',
      '무문선 민자 도어 & 블랙 매트 손잡이',
    ],
    costGuide: '평당 150–185만 원대 (총 4,600만 원대)',
    highlights: [
      { label: '시공 범위', value: '도배 · 마루 · 목공 · 조명 · 도어 전체' },
      { label: '공사 기간', value: '4주' },
      { label: '시공 지역', value: '서울 관악구 인헌동' },
    ],
  },
  {
    id: 'inheon-villa-total',
    title: '인헌동 · 봉천동 노후 빌라 전체 올수리',
    englishTitle: 'Inheon-dong Villa Total Remodeling',
    category: '주거 공간',
    location: '서울 관악구 인헌동',
    area: '24평 (79㎡)',
    duration: '5주',
    year: '2024',
    imageUrl: '/src/assets/images/blog/223485964105_2.jpg',
    featured: false,
    summary:
      '단열과 설비 배관부터 바닥 기계미장(방통), 모루유리 중문, 간접 조명까지 뼈대부터 튼튼하게 다시 세운 관악구 빌라 전체 리모델링 현장입니다.',
    concept:
      '구축 빌라에서 가장 중요한 결로·단열·배관 문제를 기초 철거 단계에서 완벽히 해결한 뒤, 모루유리 여닫이 중문과 우드 포인트 선반으로 실용적이면서 세련된 주거 공간을 완성했습니다.',
    materials: [
      '단열 보강 및 난방 설비·배관 전면 교체',
      '슬림 화이트 프레임 모루유리 중문',
      '간접 코브 라인 조명 & 화이트 실링팬',
      '스크래치에 강한 광폭 바닥재',
    ],
    costGuide: '평당 160–200만 원대 (철거·설비 포함)',
    highlights: [
      { label: '시공 범위', value: '전체 철거 · 설비 · 방통 · 창호 · 내장' },
      { label: '공사 기간', value: '5주' },
      { label: '시공 지역', value: '서울 관악구 인헌동 · 봉천동' },
    ],
  },
  {
    id: 'banseok-apt-bath',
    title: '인헌동 반석아파트 28평 욕실 · 중문 리모델링',
    englishTitle: 'Banseok Apt Bath & Entrance',
    category: '주방 · 욕실',
    location: '서울 관악구 인헌동',
    area: '28평 (92㎡)',
    duration: '3주',
    year: '2026',
    imageUrl: '/src/assets/images/blog/224485756818_8.jpg',
    featured: false,
    summary:
      '따뜻한 베이지 스톤 질감의 포세린 타일과 거울 수납장 하부 간접 조명으로 호텔처럼 정갈하게 바뀐 관악구 인헌동 반석아파트 욕실 사례입니다.',
    concept:
      '답답해 보이던 기존 욕실 타일을 모두 철거하고 방수 작업부터 꼼꼼히 다시 시공했습니다. 젠다이 선반과 브러시드 무광 수전, 현관 3연동 모루유리 중문까지 실속 있게 구성했습니다.',
    materials: [
      '600각 베이지 스톤 포세린 타일',
      '거울 슬라이딩 상부장 + 하부 LED 간접등',
      '무광 니켈 세면 수전 & 일체형 젠다이',
      '3연동 초슬림 화이트 모루유리 중문',
    ],
    costGuide: '욕실 1개소 320–450만 원대 · 중문 130만 원대',
    highlights: [
      { label: '시공 범위', value: '욕실 방수·타일 · 현관 중문 · 도배' },
      { label: '공사 기간', value: '2.5–3주' },
      { label: '시공 지역', value: '서울 관악구 인헌동' },
    ],
  },
  {
    id: 'inheon-apt-kitchen',
    title: '봉천동 인헌아파트 꼭대기층 주방 · 거실 리뉴얼',
    englishTitle: 'Bongcheon Inheon Apt Kitchen',
    category: '주방 · 욕실',
    location: '서울 관악구 봉천동',
    area: '21평 (69㎡)',
    duration: '3주',
    year: '2024',
    imageUrl: '/src/assets/images/blog/223425430821_8.jpg',
    featured: false,
    summary:
      '복도식 소형 평수의 좁은 주방 동선을 재구성하고 무광 그레이지 하부장과 상부장 하부 라인 조명으로 수납과 개방감을 모두 잡았습니다.',
    concept:
      '식기세척기 빌트인 공간과 아일랜드 가전 수납 동선을 맞춤 설계해 작은 평형대에서도 넉넉한 조리 공간을 확보했습니다. 관리가 편한 대형 주방 벽타일과 매트 도어가 포인트입니다.',
    materials: [
      '리바트 집테리어 무광 그레이지 싱크대',
      '상부장 하부 터치형 리니어 LED 조명',
      '600×300mm 무광 라이트 그레이 주방 타일',
      '빌트인 식기세척기 & 인덕션 맞춤 장',
    ],
    costGuide: '주방 450–680만 원대 · 부분 시공 2,200만 원대',
    highlights: [
      { label: '시공 범위', value: '주방 가구 · 타일 · 거실 도배/바닥' },
      { label: '공사 기간', value: '3주' },
      { label: '시공 지역', value: '서울 관악구 봉천동 · 인헌동' },
    ],
  },
  {
    id: 'snu-nakseongdae-lab',
    title: '관악구 · 낙성대역 서울대 교수 연구실 인테리어',
    englishTitle: 'Nakseongdae Academic Research Studio',
    category: '상업 공간',
    location: '서울 관악구 낙성대역',
    area: '18평 (59㎡)',
    duration: '2주',
    year: '2026',
    imageUrl: '/src/assets/images/blog/224489725498_0.jpg',
    featured: false,
    summary:
      '낙성대역 인근 서울대 교수님 연구실 시공 현장. 기존 노후 사무 공간을 집중도 높은 화이트 미니멀 스튜디오와 맞춤 월 수납 공간으로 탈바꿈했습니다.',
    concept:
      '장시간 연구와 미팅이 이루어지는 공간인 만큼 눈 피로도를 줄이는 벽면 월워시(Wall-wash) 다운라이트 배치와 깔끔한 콘센트·통신 배선 매립 정리에 집중했습니다.',
    materials: [
      '친환경 화이트 방염 도배 & 매트 걸레받이',
      '벽면 간접 월워시 LED 다운라이트',
      '우드 톤 맞춤 수납장 및 콤비 블라인드',
      '내구성 높은 상업용 데코타일',
    ],
    costGuide: '평당 120–160만 원대',
    highlights: [
      { label: '시공 범위', value: '벽체 · 조명 · 바닥 · 맞춤 수납 가구' },
      { label: '공사 기간', value: '2주' },
      { label: '시공 지역', value: '서울 관악구 낙성대역' },
    ],
  },
  {
    id: 'livart-l100g-kitchen',
    title: '리바트 키친 L100G · 월넛 & 화이트 주방',
    englishTitle: 'Livart L100G Walnut Kitchen',
    category: '주방 · 욕실',
    location: '서울 · 경기 주거 현장',
    area: '29평 (96㎡)',
    duration: '1.5주',
    year: '2024',
    imageUrl: '/src/assets/images/blog/223505261618_5.jpg',
    featured: false,
    summary:
      '군더더기 없는 매트 화이트 상부장과 내추럴 월넛 우드 하부장이 어우러진 지오인테리어의 인기 주방 라인업입니다.',
    concept:
      '오래 보아도 질리지 않는 화이트+우드 조합에 사각 싱크볼, 거위목 수전, 인덕션 빌트인 컷팅까지 합리적인 가격대로 깔끔하게 시공해 드립니다.',
    materials: [
      '리바트 L100G 매트 화이트 & 월넛 우드 도어',
      '인조대리석 오로라 스노우 상판',
      '스테인리스 사각 싱크볼 & 무광 거위목 수전',
      '300×100mm 화이트 모자이크 벽타일',
    ],
    costGuide: '주방 단품 420–650만 원대 (규격별 상이)',
    highlights: [
      { label: '시공 범위', value: '주방 철거 · 타일 · 싱크대 · 후드/수전' },
      { label: '공사 기간', value: '7–10일' },
      { label: '시공 지역', value: '관악구 · 서울 전 지역' },
    ],
  },
  {
    id: 'rumiel-pilates-studio',
    title: '르미엘 필라테스 · 상업공간 인테리어',
    englishTitle: 'Lumiel Pilates Commercial Space',
    category: '상업 공간',
    location: '서울 동대문구 장한평역',
    area: '36평 (119㎡)',
    duration: '3.5주',
    year: '2025',
    imageUrl: '/src/assets/images/blog/223719912873_4.jpg',
    featured: true,
    summary:
      '따뜻한 웜 베이지 톤과 천장 라운드 간접 조명, 대형 전면 거울이 어우러져 방문객에게 편안함을 주는 상업공간 리모델링 사례입니다.',
    concept:
      '운동 기구 배치 동선과 탈의실·상담실 프라이버시를 최적화하고, 불필요한 장식 비용을 줄여 오픈 일정에 맞춘 가성비 높은 상업공간 인테리어를 완성했습니다.',
    materials: [
      '천장 덴조 간접 조명 (3000K 웜화이트)',
      '라운드 모서리 대형 안전 거울 월 시공',
      '밝은 우드 톤 상업용 강마루 / 데코타일',
      '방음 가벽 및 탈의실·샤워실 설비',
    ],
    costGuide: '평당 130–170만 원대',
    highlights: [
      { label: '시공 범위', value: '목공 가벽 · 전기 조명 · 거울 · 바닥 · 도장' },
      { label: '공사 기간', value: '3.5주' },
      { label: '시공 형태', value: '필라테스 · PT · 오피스 상업공간' },
    ],
  },
];

export const STUDIO_PRINCIPLES = [
  {
    number: '01.',
    title: '관악구·낙성대·인헌동 현장 전문가',
    description:
      '구축 아파트와 다세대 빌라, 상가 구조가 다양한 관악구 현장을 수백 차례 시공해 온 경험으로 단열·누수·배관까지 근본적으로 해결합니다.',
  },
  {
    number: '02.',
    title: '리바트 집테리어 정품 자재 & 미니멀 디자인',
    description:
      '불필요한 장식을 빼고 무몰딩·간접조명·모루유리·포세린 톤 등 유행 타지 않는 정갈한 마감재를 정품 보증으로 시공합니다.',
  },
  {
    number: '03.',
    title: '거품 없는 실속 정찰제 견적',
    description:
      '불투명한 추가 요금 없이 예산에 맞춘 합리적인 공정 조합을 제안하며, 상담 시 도면 기반 상세 내역서를 투명하게 안내합니다.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01.',
    title: '로드샵 방문 상담 & 현장 무료 실측',
    duration: '1–2일',
    description:
      '인헌길 101 1층 지오인테리어 매장에서 자재를 직접 보며 상담하고, 현장에 방문해 구조와 설비 상태를 꼼꼼히 실측합니다.',
    deliverable: '현장 실측 체크 · 예산 맞춤 1차 견적',
  },
  {
    number: '02.',
    title: '도면 설계 & 투명한 공정별 견적 확정',
    duration: '1주',
    description:
      '동선과 수납, 조명 계획을 반영해 도배·타일·주방·욕실 자재를 선택하고 거품 없는 확정 견적서를 공유합니다.',
    deliverable: '평면 레이아웃 · 자재 스펙 · 확정 견적서',
  },
  {
    number: '03.',
    title: '대표 직접 관리 · 꼼꼼한 직영 시공',
    duration: '2–5주',
    description:
      '철거와 방수, 설비부터 마감까지 오랜 호흡을 맞춘 숙련 기술팀이 시공하며 진행 사진과 일정을 실시간으로 공유합니다.',
    deliverable: '공정별 현장 사진 공유 · 중간 점검',
  },
  {
    number: '04.',
    title: '입주 전 최종 검수 & 책임 A/S',
    duration: '준공 후 지속',
    description:
      '마감·조명·수전·도어 작동 상태를 고객과 함께 확인 후 입주하며, 관악구 1층 매장이 가까이 있어 사후 관리도 빠릅니다.',
    deliverable: '최종 마감 검수 · 신속한 A/S 지원',
  },
];

export const FINISH_TIERS: FinishTier[] = [
  {
    id: 'minimal-essential',
    name: 'Basic Minimal',
    koreanName: '실속 미니멀',
    pricePerPyeongMin: 110,
    pricePerPyeongMax: 145,
    summary: '도배·장판(또는 강마루)·조명·필름 리폼 중심으로 꼭 필요한 공정만 담아 예산을 지키는 실속형 라인입니다.',
    specs: ['전체 친환경 합지/실크 도배', '강마루 또는 고강도 장판 시공', 'LED 등기구 교체 및 도어 필름 리폼'],
  },
  {
    id: 'signature-stone',
    name: 'Standard Renewal',
    koreanName: '스탠다드 리뉴얼',
    pricePerPyeongMin: 150,
    pricePerPyeongMax: 195,
    summary: '지오인테리어 최다 선택 라인. 전체 도배·광폭 마루·리바트 주방·욕실·모루유리 중문·간접 조명을 포함합니다.',
    specs: ['실크 도배 + 광폭 강마루', '리바트 주방 & 포세린 타일 욕실 1–2개소', '우물천장 간접등 & 초슬림 3연동 중문'],
  },
  {
    id: 'bespoke-flagship',
    name: 'Total Signature',
    koreanName: '토탈 올수리 (창호 포함)',
    pricePerPyeongMin: 200,
    pricePerPyeongMax: 260,
    summary: '구축 아파트·빌라 대상. 단열 보강, 배관 설비, 창호(샷시) 교체, 전체 철거 및 맞춤 가구까지 한 번에 해결합니다.',
    specs: ['전체 철거 · 단열 · 설비 배관 보강', '이중창 샷시 교체 & 무몰딩 마감', '맞춤 붙박이장·주방·욕실 토탈 시공'],
  },
];

export const CONSULTATION_TIME_SLOTS = ['10:00', '11:30', '14:00', '15:30', '17:00', '18:30'];

export const SPACE_TYPE_OPTIONS = [
  '주거 · 아파트 전체 리모델링',
  '주거 · 빌라 / 다세대 주택 올수리',
  '부분 시공 · 주방 / 욕실 / 도배·마루',
  '상업 · 연구실 / 오피스 / 매장',
];

export const BUDGET_OPTIONS = [
  '1,500만 원 미만 (부분 시공)',
  '1,500만 원 – 3,000만 원',
  '3,000만 원 – 5,000만 원',
  '5,000만 원 – 7,500만 원',
  '7,500만 원 이상 (전체 올수리·대형)',
];
