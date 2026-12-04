import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FINISH_TIERS, STUDIO_PRINCIPLES } from '../data/studioData';
import { FinishTierId } from '../types/studio';
import { ResilientImage } from './ResilientImage';

interface EstimatorSelection {
  areaPyeong: number;
  finishTierName: string;
  budgetRange: string;
  spaceType: string;
}

interface PhilosophyAndEstimatorProps {
  onApplyEstimate: (selection: EstimatorSelection) => void;
}

const SPACE_MODES = [
  { id: 'residential', label: '아파트 · 빌라 전체', multiplier: 1.0, spaceType: '주거 · 아파트 전체 리모델링' },
  { id: 'commercial', label: '연구실 · 오피스 · 매장', multiplier: 0.9, spaceType: '상업 · 연구실 / 오피스 / 매장' },
  { id: 'partial', label: '주방·욕실·도배 부분 시공', multiplier: 0.52, spaceType: '부분 시공 · 주방 / 욕실 / 도배·마루' },
] as const;

function mapAmountToBudgetRange(midMillions: number): string {
  if (midMillions < 15) return '1,500만 원 미만 (부분 시공)';
  if (midMillions < 30) return '1,500만 원 – 3,000만 원';
  if (midMillions < 50) return '3,000만 원 – 5,000만 원';
  if (midMillions < 75) return '5,000만 원 – 7,500만 원';
  return '7,500만 원 이상 (전체 올수리·대형)';
}

export function PhilosophyAndEstimator({ onApplyEstimate }: PhilosophyAndEstimatorProps) {
  const [spaceModeId, setSpaceModeId] = useState<'residential' | 'commercial' | 'partial'>('residential');
  const [areaPyeong, setAreaPyeong] = useState<number>(28);
  const [selectedTierId, setSelectedTierId] = useState<FinishTierId>('signature-stone');

  const activeTier = useMemo(
    () => FINISH_TIERS.find((t) => t.id === selectedTierId) || FINISH_TIERS[1],
    [selectedTierId]
  );

  const activeSpaceMode = useMemo(
    () => SPACE_MODES.find((m) => m.id === spaceModeId) || SPACE_MODES[0],
    [spaceModeId]
  );

  const estimate = useMemo(() => {
    const minTotal = Math.round((areaPyeong * activeTier.pricePerPyeongMin * activeSpaceMode.multiplier) / 50) * 50;
    const maxTotal = Math.round((areaPyeong * activeTier.pricePerPyeongMax * activeSpaceMode.multiplier) / 50) * 50;
    const midTotal = Math.round((minTotal + maxTotal) / 2);

    const breakdown = [
      { label: '도배 · 마루 · 목공 기본 마감', ratio: 0.36 },
      { label: '주방 · 욕실 · 중문 및 맞춤 수납', ratio: 0.34 },
      { label: '전기 · 조명 · 설비 · 철거 공정', ratio: 0.22 },
      { label: '현장 관리 및 설계 감리', ratio: 0.08 },
    ].map((part) => ({
      label: part.label,
      range: `${Math.round(minTotal * part.ratio).toLocaleString()}–${Math.round(maxTotal * part.ratio).toLocaleString()}만 원`,
    }));

    return {
      minTotal,
      maxTotal,
      budgetRange: mapAmountToBudgetRange(midTotal / 100),
      breakdown,
    };
  }, [areaPyeong, activeTier, activeSpaceMode]);

  const formatKoreanCurrency = (manWon: number): string => {
    const eok = Math.floor(manWon / 10000);
    const remainder = manWon % 10000;
    if (eok > 0 && remainder > 0) {
      return `${eok}억 ${remainder.toLocaleString()}만 원`;
    }
    if (eok > 0) {
      return `${eok}억 원`;
    }
    return `${manWon.toLocaleString()}만 원`;
  };

  return (
    <section id="philosophy" className="bg-[#0A0A0A] text-white py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch pb-20 border-b border-white/[0.1]">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.12em] text-white/55 mb-4">
                WHY GIO INTERIOR
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold tracking-[-0.03em] leading-[1.16] text-balance mb-6">
                관악구에서 오래 신뢰받는
                <br />
                단정하고 탄탄한 시공.
              </h2>
              <p className="text-[15px] leading-[1.75] text-white/75 mb-10">
                지오인테리어는 과장된 비용 없이 꼭 필요한 공정에 집중합니다. 보이지 않는 배관·방수·단열 기초부터 손끝에 닿는 마감 디테일까지 책임지고 시공합니다.
              </p>
            </div>

            <div className="space-y-7">
              {STUDIO_PRINCIPLES.map((principle) => (
                <div
                  key={principle.number}
                  className="pt-6 border-t border-white/[0.1] flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-5"
                >
                  <span className="font-display text-[15px] font-bold text-white/45 tabular-nums shrink-0 pt-0.5">
                    {principle.number}
                  </span>
                  <div>
                    <h3 className="text-[16px] font-semibold text-white mb-1.5 tracking-tight">
                      {principle.title}
                    </h3>
                    <p className="text-[14px] leading-[1.65] text-white/65">
                      {principle.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 flex">
            <div className="relative w-full min-h-[340px] lg:min-h-[520px] rounded-2xl overflow-hidden border border-white/[0.12] bg-[#141416]">
              <ResilientImage
                src="/src/assets/images/blog/224485756818_15.jpg"
                alt="관악구 인헌동 반석아파트 3연동 모루유리 중문 및 현관 마감 사례"
                title="인헌동 반석아파트 현관 중문 마감"
                className="w-full h-full lg:h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 bg-gradient-to-t from-black/85 via-black/40 to-transparent">
                <p className="text-[12px] text-white/65 mb-1">관악구 인헌길 101 · 1층 지오인테리어</p>
                <p className="text-[16px] font-semibold text-white">
                  실제 현장에서 꼼꼼하게 마감된 슬림 3연동 모루유리 중문 &amp; 현관 디테일
                </p>
              </div>
            </div>
          </div>
        </div>

        <div id="estimator" className="pt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.12em] text-white/55 mb-3">
                REASONABLE ESTIMATE SIMULATOR
              </p>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.4rem)] font-bold tracking-[-0.03em] text-balance">
                합리적인 예상 견적을 미리 확인해 보세요
              </h2>
            </div>
            <p className="text-[13px] text-white/60 max-w-[42ch]">
              창호(샷시) 포함 여부와 기존 상태에 따라 달라질 수 있으며, 무료 방문 실측 시 정확한 정찰제 견적서를 드립니다.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-[#141416] border border-white/[0.1] rounded-2xl p-6 md:p-8 space-y-8">
              <div>
                <label className="block text-[13px] font-semibold text-white/85 mb-3">
                  01. 시공 유형 선택
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {SPACE_MODES.map((mode) => {
                    const active = spaceModeId === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setSpaceModeId(mode.id)}
                        className={`px-4 py-3 text-left text-[13px] font-medium rounded-xl border transition-colors cursor-pointer ${
                          active
                            ? 'bg-white text-[#111111] border-white'
                            : 'bg-transparent text-white/75 border-white/[0.12] hover:border-white/35'
                        }`}
                      >
                        {mode.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label htmlFor="area-slider" className="text-[13px] font-semibold text-white/85">
                    02. 공급 면적 (평형)
                  </label>
                  <span className="font-display text-[22px] font-bold text-white tabular-nums">
                    {areaPyeong}평 <span className="text-[13px] font-normal text-white/55">({Math.round(areaPyeong * 3.3058)}㎡)</span>
                  </span>
                </div>
                <input
                  id="area-slider"
                  type="range"
                  min={12}
                  max={60}
                  step={1}
                  value={areaPyeong}
                  onChange={(e) => setAreaPyeong(Number(e.target.value))}
                  className="w-full accent-white h-1.5 bg-white/20 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[12px] text-white/45 mt-2 tabular-nums">
                  <span>12평</span>
                  <span>24평</span>
                  <span>32평 (국민평형)</span>
                  <span>60평</span>
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-semibold text-white/85 mb-3">
                  03. 공사 구성 선택
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {FINISH_TIERS.map((tier) => {
                    const active = selectedTierId === tier.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setSelectedTierId(tier.id)}
                        className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-white text-[#111111] border-white'
                            : 'bg-[#1A1A1D] text-white border-white/[0.1] hover:border-white/35'
                        }`}
                      >
                        <div className="text-[12px] font-semibold opacity-65 mb-1">
                          {tier.name}
                        </div>
                        <div className="text-[15px] font-bold mb-1.5">{tier.koreanName}</div>
                        <div className="text-[12px] opacity-75 tabular-nums">
                          평당 {tier.pricePerPyeongMin}–{tier.pricePerPyeongMax}만
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white text-[#111111] rounded-2xl p-6 md:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-[12px] font-medium text-[#6E6E73] pb-4 border-b border-black/[0.08]">
                  <span>{activeTier.koreanName}</span>
                  <span className="tabular-nums">{areaPyeong}평 기준 참고 범위</span>
                </div>

                <div className="py-6 border-b border-black/[0.08]">
                  <p className="text-[13px] text-[#6E6E73] mb-2">예상 총 공사 금액 범위</p>
                  <div className="font-display text-[26px] md:text-[32px] font-bold tracking-tight text-[#111111] tabular-nums">
                    {formatKoreanCurrency(estimate.minTotal)} – {formatKoreanCurrency(estimate.maxTotal)}
                  </div>
                  <p className="text-[13px] text-[#424245] mt-2 leading-relaxed">
                    {activeTier.summary}
                  </p>
                </div>

                <div className="py-5 space-y-3">
                  <p className="text-[12px] font-semibold text-[#6E6E73]">
                    공종별 예상 배분 내역
                  </p>
                  {estimate.breakdown.map((row) => (
                    <div key={row.label} className="flex items-center justify-between gap-4 text-[13px]">
                      <span className="text-[#424245]">{row.label}</span>
                      <span className="font-semibold text-[#111111] tabular-nums shrink-0">{row.range}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onApplyEstimate({
                    areaPyeong,
                    finishTierName: `${activeTier.koreanName} (${activeTier.name})`,
                    budgetRange: estimate.budgetRange,
                    spaceType: activeSpaceMode.spaceType,
                  })
                }
                className="mt-4 w-full inline-flex items-center justify-center gap-2 px-6 py-4 text-[14px] font-semibold text-white bg-[#111111] rounded-full hover:bg-[#2C2C2E] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>이 조건으로 상담 예약에 적용하기</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
