import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export interface LightboxData {
  title: string;
  subtitle: string;
  image: string;
  description?: string;
}

interface LightboxModalProps {
  data: LightboxData | null;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ data, onClose }) => {
  useEffect(() => {
    if (!data) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [data, onClose]);

  if (!data) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/88 flex items-center justify-center p-4 sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[1040px] bg-[#1C1B19] text-[#F4F1EA] border border-white/15 overflow-hidden shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="이미지 닫기"
          className="absolute top-4 right-4 z-10 p-2.5 bg-black/60 border border-white/25 text-white hover:bg-[#F4F1EA] hover:text-[#1F1E1C] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="max-h-[72vh] overflow-hidden bg-black">
          <img
            src={data.image}
            alt={data.title}
            referrerPolicy="no-referrer"
            className="w-full h-full max-h-[72vh] object-contain mx-auto"
          />
        </div>

        <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
          <div>
            <p className="text-[11px] tracking-[0.18em] text-[#B8B2A6]">{data.subtitle}</p>
            <h3 className="font-editorial text-2xl text-white mt-1">{data.title}</h3>
          </div>
          {data.description && (
            <p className="text-xs sm:text-sm text-[#D8D2C6] max-w-md leading-relaxed">
              {data.description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
