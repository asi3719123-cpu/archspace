import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

const SERVICE_OPTIONS = [
  '브로슈어 제작 (맞춤형 자료)',
  '홍보 프레젠테이션 (PPT)',
  '영상 콘텐츠 (홍보 영상)',
  '3D 웹 뷰어 (GLB 모델)',
];

export const ContactModal: React.FC<ContactModalProps> = ({ open, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([
    '브로슈어 제작 (맞춤형 자료)',
  ]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const toggleService = (label: string) => {
    setSelectedServices((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label],
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="프로젝트 문의"
      onClick={resetAndClose}
      className="fixed inset-0 z-50 bg-black/78 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[580px] bg-[#F4F1EA] text-[#1F1E1C] border border-[#CEC7B8] shadow-2xl p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#DDD8CE]">
          <div>
            <p className="text-[11px] tracking-[0.2em] text-[#6E6A63]">
              PROJECT INQUIRY · ARCHI:VIEW
            </p>
            <h3 className="font-serif-kr text-2xl font-normal mt-1">
              프로젝트 상담 및 견적 문의
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="문의 창 닫기"
            className="p-2 border border-[#CEC7B8] hover:bg-[#1F1E1C] hover:text-[#F4F1EA] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-12 h-12 mx-auto rounded-full bg-[#1F1E1C] text-[#F4F1EA] flex items-center justify-center">
              <Check className="w-5 h-5" />
            </div>
            <h4 className="font-serif-kr text-xl">문의가 정상적으로 접수되었습니다.</h4>
            <p className="text-xs sm:text-sm text-[#5A564F] leading-relaxed max-w-sm mx-auto">
              {name}님, 남겨주신 프로젝트 개요를 검토한 뒤 영업일 기준 24시간 이내에{' '}
              <span className="text-[#1F1E1C] font-medium">{email}</span>로 회신드리겠습니다.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-4 inline-flex items-center gap-2 px-6 py-3 bg-[#1F1E1C] text-[#F4F1EA] text-xs tracking-[0.18em] cursor-pointer hover:bg-[#3A3733] transition-colors"
            >
              <span>확인</span>
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] tracking-[0.14em] text-[#5A564F] mb-1.5">
                  성함 / 스튜디오명 *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="예: 홍길동 / 아키텍츠"
                  className="w-full px-3.5 py-2.5 bg-white/70 border border-[#CEC7B8] text-sm focus:outline-none focus:border-[#1F1E1C]"
                />
              </div>
              <div>
                <label className="block text-[11px] tracking-[0.14em] text-[#5A564F] mb-1.5">
                  이메일 *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@studio.com"
                  className="w-full px-3.5 py-2.5 bg-white/70 border border-[#CEC7B8] text-sm focus:outline-none focus:border-[#1F1E1C]"
                />
              </div>
            </div>

            <div>
              <span className="block text-[11px] tracking-[0.14em] text-[#5A564F] mb-2">
                희망 서비스 선택
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {SERVICE_OPTIONS.map((opt) => {
                  const active = selectedServices.includes(opt);
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => toggleService(opt)}
                      className={`px-3 py-2 text-left text-xs border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1F1E1C] text-[#F4F1EA] border-[#1F1E1C]'
                          : 'bg-white/50 text-[#4E4B45] border-[#CEC7B8] hover:border-[#1F1E1C]/50'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-[11px] tracking-[0.14em] text-[#5A564F] mb-1.5">
                프로젝트 개요 및 희망 일정
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="건축물 규모, 보유 자료(CAD/3D), 희망 납기 일정을 간단히 적어주세요."
                className="w-full px-3.5 py-2.5 bg-white/70 border border-[#CEC7B8] text-sm focus:outline-none focus:border-[#1F1E1C]"
              />
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="group inline-flex items-center gap-3 px-6 py-3 text-xs tracking-[0.18em] font-medium border border-[#1F1E1C] bg-[#1F1E1C] text-[#F4F1EA] hover:bg-[#36332F] transition-all duration-200 cursor-pointer"
              >
                <span>문의 접수하기</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
