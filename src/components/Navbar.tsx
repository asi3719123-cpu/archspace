import React, { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenContact: () => void;
}

const NAV_LINKS = [
  { label: 'ABOUT 소개', href: '#about' },
  { label: 'PORTFOLIO 포트폴리오', href: '#portfolio' },
  { label: 'SERVICES 서비스', href: '#services' },
  { label: 'PROCESS 진행절차', href: '#process' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#F4F1EA]/92 backdrop-blur-md border-b border-[#DDD8CE] text-[#1F1E1C]'
          : 'bg-gradient-to-b from-black/45 via-black/20 to-transparent text-[#F9F7F2]'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-12 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className="font-editorial text-xl md:text-2xl tracking-[0.14em] font-medium whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-75"
        >
          ARCHI:VIEW
        </a>

        {/* Zone 2: 4 concise single-line bilingual nav links */}
        <nav className="hidden md:flex items-center gap-7 text-[12px] tracking-[0.12em] font-medium">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="archi-link-underline whitespace-nowrap shrink-0 py-1 opacity-90 hover:opacity-100 transition-opacity duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={onOpenContact}
            className={`group hidden md:inline-flex items-center gap-2.5 px-4 py-2 text-[12px] tracking-[0.14em] font-medium border whitespace-nowrap shrink-0 cursor-pointer archi-btn-sweep ${
              scrolled
                ? 'border-[#1F1E1C]/35 text-[#1F1E1C] hover:text-[#F4F1EA] hover:border-[#1F1E1C] archi-btn-sweep--dark'
                : 'border-white/45 text-white hover:text-[#1F1E1C] hover:border-[#F4F1EA] archi-btn-sweep--light'
            }`}
          >
            <span className="inline-block w-3.5 h-[1px] bg-current transition-all duration-200 group-hover:w-5" />
            <span>CONTACT 문의</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
            className="md:hidden p-2 -mr-2 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#F4F1EA] text-[#1F1E1C] border-b border-[#DDD8CE] px-6 py-6 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-xs tracking-[0.14em] font-medium py-2 border-b border-[#DDD8CE]/70"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenContact();
            }}
            className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 text-xs tracking-[0.14em] font-medium bg-[#1F1E1C] text-[#F4F1EA] cursor-pointer"
          >
            <span>CONTACT US · 문의하기</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </header>
  );
};
