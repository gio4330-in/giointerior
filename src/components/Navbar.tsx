import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { href: '#portfolio', label: '포트폴리오' },
  { href: '#philosophy', label: '디자인 철학' },
  { href: '#estimator', label: '예상 견적' },
  { href: '#process', label: '진행 프로세스' },
];

export function Navbar({ onBookClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-14 bg-white/85 backdrop-blur-xl border-b border-black/[0.06]">
      <div className="max-w-[1280px] mx-auto h-full px-6 md:px-10 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-lg font-extrabold tracking-[-0.04em] text-[#111111] whitespace-nowrap shrink-0"
        >
          지오인테리어
        </a>

        <nav className="hidden md:flex items-center gap-8 text-[13px] font-medium text-[#6E6E73]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#111111] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#111111]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden md:inline-flex items-center justify-center px-5 py-2 text-[13px] font-semibold text-white bg-[#111111] rounded-full hover:bg-[#2C2C2E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066CC]"
          >
            상담 예약
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#111111] rounded-lg hover:bg-[#F5F5F7] transition-colors"
            aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-black/[0.08] px-6 py-5 space-y-4 shadow-lg">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-[15px] font-medium text-[#1D1D1F] py-2 border-b border-black/[0.05] whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookClick();
            }}
            className="w-full py-3 text-[14px] font-semibold text-white bg-[#111111] rounded-full hover:bg-[#2C2C2E] transition-colors whitespace-nowrap"
          >
            견적 상담 예약
          </button>
        </div>
      )}
    </header>
  );
}
