import React, { useState } from 'react';
import { ArrowRight, BookOpen, Box, Film, Presentation } from 'lucide-react';
import { SERVICES, ServiceItem, ServiceModalKind } from '../data/studioData';

interface ServicesSectionProps {
  onOpenServiceModal: (kind: ServiceModalKind) => void;
}

const SERVICE_ICONS: Record<ServiceModalKind, React.ReactNode> = {
  brochure: <BookOpen className="w-5 h-5 stroke-[1.4]" />,
  presentation: <Presentation className="w-5 h-5 stroke-[1.4]" />,
  video: <Film className="w-5 h-5 stroke-[1.4]" />,
  '3d-viewer': <Box className="w-5 h-5 stroke-[1.4]" />,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenServiceModal }) => {
  const [activeId, setActiveId] = useState<ServiceModalKind>('brochure');

  const activeService: ServiceItem =
    SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];

  return (
    <section
      id="services"
      className="py-20 lg:py-28 bg-[#F4F1EA] text-[#1F1E1C] border-t border-[#E3DDD2]"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
        {/* Section Header matching Image 1 */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
          <div className="flex items-center gap-4">
            <span className="text-xs tracking-[0.2em] font-medium text-[#6E6A63] tabular-nums">
              03
            </span>
            <h2 className="text-xs tracking-[0.22em] font-semibold text-[#1F1E1C] whitespace-nowrap">
              SERVICES
            </h2>
            <div className="hidden sm:block h-[1px] w-48 md:w-64 bg-[#D8D2C6]" />
          </div>

          <p className="text-xs sm:text-sm text-[#5A564F]">
            다양한 형식으로 건축의 가치를 전달합니다.
          </p>
        </div>

        {/* 4 Service Photo Card Slots (Brochure, Lecture Hall PPT, Video, 3D GLB Web Viewer) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((service) => {
            const isSelected = service.id === activeId;
            return (
              <article
                key={service.id}
                onMouseEnter={() => setActiveId(service.id)}
                className={`group flex flex-col bg-[#ECE8DF]/70 border transition-all duration-300 ${
                  isSelected
                    ? 'border-[#1F1E1C]/50 shadow-[0_14px_34px_rgba(31,30,28,0.08)]'
                    : 'border-[#DDD8CE] hover:border-[#1F1E1C]/35'
                }`}
              >
                {/* Dedicated Photo Slot Thumbnail */}
                <div
                  onClick={() => onOpenServiceModal(service.id)}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#2A2825] cursor-pointer"
                >
                  <img
                    src={service.thumbnail}
                    alt={service.thumbnailAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent opacity-80 group-hover:opacity-65 transition-opacity duration-300" />

                  {/* Top Left Index */}
                  <span className="absolute top-3 left-3 text-[11px] tracking-[0.18em] font-medium text-white/90 tabular-nums">
                    {service.number}
                  </span>

                  {/* Top Right Format Label (Clean Unboxed Text) */}
                  <span className="absolute top-3 right-3 text-[10px] tracking-[0.14em] text-[#EDE8DD]/90">
                    {service.formatLabel}
                  </span>

                  {/* Subtle Center Preview Affordance on Hover */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <span className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#F4F1EA]/95 text-[#1F1E1C] text-[11px] tracking-[0.16em] font-medium shadow-md">
                      {SERVICE_ICONS[service.id]}
                      <span>{service.ctaLabel}</span>
                    </span>
                  </div>
                </div>

                {/* Card Copy & Interactive CTA */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[#5A564F]">
                      <div className="flex items-center gap-2.5">
                        <span className="text-[#1F1E1C]">{SERVICE_ICONS[service.id]}</span>
                        <span className="text-[11px] tracking-[0.16em] text-[#6E6A63] tabular-nums">
                          {service.number} · {service.subtitle}
                        </span>
                      </div>
                    </div>

                    <h3 className="font-serif-kr text-lg font-medium text-[#1F1E1C]">
                      {service.title}
                    </h3>

                    <p className="text-xs text-[#5A564F] leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#DDD8CE] flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onOpenServiceModal(service.id)}
                      className="group/btn w-full inline-flex items-center justify-between px-4 py-2.5 text-xs tracking-[0.16em] font-medium border border-[#1F1E1C]/25 text-[#1F1E1C] hover:text-[#F4F1EA] hover:border-[#1F1E1C] archi-btn-sweep archi-btn-sweep--dark cursor-pointer whitespace-nowrap"
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Active Service Detail Strip (Matches editorial horizontal proof rhythm) */}
        <div className="mt-8 pt-6 border-t border-[#DDD8CE] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#5A564F]">
            <span className="font-medium text-[#1F1E1C] tracking-[0.12em]">
              {activeService.number}. {activeService.title}
            </span>
            <span aria-hidden="true" className="text-[#B8B0A2]">
              —
            </span>
            {activeService.deliverables.map((item, idx) => (
              <React.Fragment key={item}>
                <span>{item}</span>
                {idx < activeService.deliverables.length - 1 && (
                  <span aria-hidden="true" className="text-[#B8B0A2]">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onOpenServiceModal(activeService.id)}
            className="group inline-flex items-center gap-2.5 text-xs tracking-[0.18em] font-medium text-[#1F1E1C] hover:text-[#6E6A63] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <span className="archi-link-underline">
              {activeService.id === '3d-viewer'
                ? 'INTERACTIVE 3D GLB VIEWER 열기'
                : `${activeService.title} 자세히 보기`}
            </span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
