export type PortfolioCategory = '전체' | '주거 공간' | '주방 · 욕실' | '상업 공간';

export interface PortfolioProject {
  id: string;
  title: string;
  englishTitle: string;
  category: Exclude<PortfolioCategory, '전체'>;
  location: string;
  area: string;
  duration: string;
  year: string;
  imageUrl: string;
  featured?: boolean;
  summary: string;
  concept: string;
  materials: string[];
  costGuide: string;
  highlights: { label: string; value: string }[];
}

export type FinishTierId = 'minimal-essential' | 'signature-stone' | 'bespoke-flagship';

export interface FinishTier {
  id: FinishTierId;
  name: string;
  koreanName: string;
  pricePerPyeongMin: number;
  pricePerPyeongMax: number;
  summary: string;
  specs: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  description: string;
  deliverable: string;
}

export type ConsultationMethod = 'studio' | 'site' | 'phone';

export interface ConsultationRecord {
  bookingCode: string;
  name: string;
  phone: string;
  spaceType: string;
  areaPyeong: number;
  budgetRange: string;
  finishTier: string;
  referenceProject: string;
  location: string;
  preferredDate: string;
  preferredTime: string;
  consultationMethod: ConsultationMethod;
  notes: string;
  status: 'confirmed' | 'cancelled';
  createdAt: string;
}
