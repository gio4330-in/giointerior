import { ArrowUpRight } from 'lucide-react';
import { NAVER_BLOG_URL, STUDIO_INFO } from '../data/studioData';

export function Footer() {
  return (
    <footer className="bg-[#F5F5F7] border-t border-black/[0.06] py-14">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-black/[0.08]">
          <div className="space-y-2">
            <span className="font-display text-lg font-extrabold tracking-[-0.04em] text-[#111111] block">
              {STUDIO_INFO.name}
            </span>
            <p className="text-[13px] text-[#6E6E73]">
              {STUDIO_INFO.address} · 상담 문의 {STUDIO_INFO.phone} / {STUDIO_INFO.tel}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[13px] font-medium text-[#424245]">
            <a href="#portfolio" className="hover:text-[#111111] transition-colors whitespace-nowrap">
              포트폴리오
            </a>
            <a href="#philosophy" className="hover:text-[#111111] transition-colors whitespace-nowrap">
              디자인 철학
            </a>
            <a href="#estimator" className="hover:text-[#111111] transition-colors whitespace-nowrap">
              예상 견적
            </a>
            <a href="#consultation" className="hover:text-[#111111] transition-colors whitespace-nowrap">
              견적 상담 예약
            </a>
            <a
              href={NAVER_BLOG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#111111] hover:text-[#0066CC] transition-colors whitespace-nowrap"
            >
              <span>네이버 블로그</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#6E6E73]">
          <p>© 2026 {STUDIO_INFO.name} ({STUDIO_INFO.englishName}). All rights reserved.</p>
          <p>관악구 · 낙성대 · 인헌동 및 서울·경기 전 지역 아파트·빌라·상업공간 인테리어</p>
        </div>
      </div>
    </footer>
  );
}
