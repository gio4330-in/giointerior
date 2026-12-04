import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { NAVER_BLOG_URL, STUDIO_INFO, STUDIO_METRICS } from '../data/studioData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  return (
    <section id="top" className="bg-white pt-10 pb-16 md:pt-14 md:pb-24 border-b border-black/[0.06]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.08em] text-[#6E6E73] mb-5">
                관악구 · 낙성대 · 인헌동 인테리어 전문 스튜디오
              </p>

              <h1 className="font-display text-[clamp(2.2rem,3.9vw,3.5rem)] font-bold leading-[1.15] tracking-[-0.035em] text-[#111111] text-balance mb-6">
                관악구 인테리어의 기준,
                <br />
                단정하고 정직한 공간.
              </h1>

              <p className="text-[16px] leading-[1.7] text-[#424245] max-w-[44ch] mb-9">
                서울 관악구 인헌동·낙성대 현장을 가장 잘 아는 1층 로드샵, <strong className="font-semibold text-[#111111]">지오인테리어</strong>입니다. 과한 거품을 뺀 합리적인 견적과 꼼꼼한 직영 시공으로 아파트·빌라·상업 공간을 가장 세련되게 완성합니다.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 text-[14px] font-semibold text-white bg-[#111111] rounded-full hover:bg-[#2C2C2E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066CC]"
                >
                  <span>무료 방문 실측 · 견적 상담</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="#portfolio"
                  className="inline-flex items-center gap-1.5 px-5 py-3.5 text-[14px] font-medium text-[#111111] rounded-full border border-black/[0.12] hover:border-[#111111] hover:bg-[#F5F5F7] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>시공 사례 보기</span>
                </a>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-4 text-[13px] text-[#6E6E73]">
              <span>{STUDIO_INFO.address}</span>
              <a
                href={NAVER_BLOG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#111111] hover:text-[#0066CC] transition-colors whitespace-nowrap shrink-0"
              >
                <span>공식 네이버 블로그</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 flex">
            <div className="relative w-full min-h-[340px] sm:min-h-[420px] lg:min-h-[520px] rounded-2xl overflow-hidden bg-[#F5F5F7] border border-black/[0.06]">
              <ResilientImage
                src="/src/assets/images/blog/blog_cover.jpg"
                alt="지오인테리어 관악구 인헌동 실제 시공 주방 및 다이닝 아일랜드"
                title="지오인테리어 대표 시공 사례"
                className="w-full h-full lg:h-full object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 bg-gradient-to-t from-black/80 via-black/35 to-transparent text-white">
                <div className="flex flex-wrap items-center gap-2 text-[12px] text-white/85 mb-1">
                  <span>Gio Interior Archive</span>
                  <span aria-hidden="true">·</span>
                  <span>서울 관악구 · 낙성대 · 인헌동</span>
                  <span aria-hidden="true">·</span>
                  <span>실제 시공 사진</span>
                </div>
                <p className="text-[18px] font-semibold tracking-tight">
                  불필요한 장식을 덜어낸 미니멀 라인 조명 &amp; 맞춤 아일랜드 키친
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 md:mt-16 pt-8 border-t border-black/[0.08] grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STUDIO_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1.5">
              <div className="font-display text-[24px] md:text-[30px] font-bold tracking-tight text-[#111111] tabular-nums">
                {metric.value}
              </div>
              <p className="text-[13px] text-[#6E6E73] leading-snug">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
