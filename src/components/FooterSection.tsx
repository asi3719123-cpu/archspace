import React from 'react';
import { ArrowRight, ArrowUp } from 'lucide-react';
import { ASSETS } from '../data/studioData';

interface FooterSectionProps {
  onOpenContact: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ onOpenContact }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1C1B19] text-[#F4F1EA]">
      {/* CTA Banner matching Image 1 */}
      <div className="relative overflow-hidden min-h-[320px] flex items-center">
        <img
          src={ASSETS.ctaConcreteWall}
          alt="빛과 나무 그림자가 담긴 노출 콘크리트 건축 벽면"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#171614]/85 via-[#171614]/55 to-[#171614]/75" />

        <div className="relative z-10 max-w-[1360px] mx-auto w-full px-6 lg:px-12 py-16 lg:py-24 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-[11px] tracking-[0.22em] text-[#DDD8CE]">
              <span>LET&apos;S WORK TOGETHER</span>
              <span className="w-8 h-[1px] bg-[#DDD8CE]/50" />
            </div>

            <h2 className="font-serif-kr text-3xl sm:text-4xl lg:text-[42px] font-normal leading-[1.3] text-[#FAF8F4] text-balance">
              지금, 당신의 프로젝트를
              <br />
              시작해보세요.
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenContact}
            className="group self-start md:self-center inline-flex items-center gap-3 px-7 py-4 text-xs tracking-[0.2em] font-medium border border-[#F4F1EA]/70 text-[#FAF8F4] hover:text-[#1F1E1C] hover:border-[#F4F1EA] archi-btn-sweep archi-btn-sweep--light cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>CONTACT US</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5" />
          </button>
        </div>
      </div>

      {/* Minimalist Architectural Footer Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] tracking-[0.18em] text-[#B8B2A6]">
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-editorial text-sm tracking-[0.14em] text-[#F4F1EA]">
              ARCHI:VIEW
            </span>
            <span className="hidden sm:inline-block w-8 h-[1px] bg-white/20" />
            <span>ARCHITECTURE · VISUALIZATION · DIGITAL</span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="archi-link-underline hover:text-white transition-colors duration-200"
            >
              INSTAGRAM
            </a>
            <span aria-hidden="true" className="text-white/25">
              |
            </span>
            <button
              type="button"
              onClick={onOpenContact}
              className="archi-link-underline hover:text-white transition-colors duration-200 cursor-pointer"
            >
              EMAIL
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="맨 위로 이동"
              className="ml-2 p-2.5 border border-white/20 text-[#F4F1EA] hover:bg-[#F4F1EA] hover:text-[#1F1E1C] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
