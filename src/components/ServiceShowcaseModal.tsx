import React, { useEffect, useState } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import { ASSETS, ServiceModalKind } from '../data/studioData';

interface ServiceShowcaseModalProps {
  kind: Exclude<ServiceModalKind, '3d-viewer'> | null;
  onClose: () => void;
}

const VIDEO_SCENES = [
  {
    id: 'completed',
    title: '01 · 완공 정면 및 호수 조망',
    duration: '00:44 — 01:03',
    startSec: 44,
    caption: '숲의 능선과 합천호의 수평선이 만나는 완성된 단독주택 정면 드론 시퀀스.',
  },
  {
    id: 'structure',
    title: '02 · 구조체 형성 및 외장 공정',
    duration: '00:18 — 00:34',
    startSec: 18,
    caption: '경사 대지 위 2층 콘크리트 골조와 목재·석재 외장 마감이 완성되는 과정.',
  },
  {
    id: 'site',
    title: '03 · 대지 조성 및 기초 착공',
    duration: '00:03 — 00:17',
    startSec: 3,
    caption: '합천호반로 부지 선정 및 대지 정리, 기초 토목 공사 기록.',
  },
];

export const ServiceShowcaseModal: React.FC<ServiceShowcaseModalProps> = ({ kind, onClose }) => {
  const [brochureView, setBrochureView] = useState<'mockup' | 'pdf'>('mockup');
  const [pptView, setPptView] = useState<'hall' | 'slide'>('hall');
  const [videoSceneIndex, setVideoSceneIndex] = useState(0);
  const [videoPlaying, setVideoPlaying] = useState(true);

  useEffect(() => {
    if (!kind) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [kind, onClose]);

  if (!kind) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-black/82 flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[1060px] bg-[#F4F1EA] text-[#1F1E1C] border border-[#CEC7B8] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-[#DDD8CE] flex items-center justify-between gap-4">
          <div>
            <p className="text-[10px] tracking-[0.2em] text-[#6E6A63]">
              {kind === 'brochure' && '01 · PRINT & PDF MONOGRAPH'}
              {kind === 'presentation' && '02 · AUDITORIUM PRESENTATION DECK'}
              {kind === 'video' && '03 · ARCHITECTURAL FILM SHOWREEL'}
            </p>
            <h3 className="font-serif-kr text-lg font-medium mt-0.5">
              {kind === 'brochure' && '브로슈어 제작 — 호숫가에 머무는 집'}
              {kind === 'presentation' && '홍보 프레젠테이션 — 대강의실 빔프로젝터 쇼케이스'}
              {kind === 'video' && '영상 콘텐츠 — 건축 공간 시퀀스 프리뷰'}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="p-2 border border-[#CEC7B8] hover:bg-[#1F1E1C] hover:text-[#F4F1EA] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Brochure Content */}
        {kind === 'brochure' && (
          <div className="p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setBrochureView('mockup')}
                  className={`px-4 py-2 text-xs tracking-[0.15em] cursor-pointer transition-colors ${
                    brochureView === 'mockup'
                      ? 'bg-[#1F1E1C] text-[#F4F1EA]'
                      : 'bg-[#E7E2D7] text-[#4E4B45] hover:text-[#1F1E1C]'
                  }`}
                >
                  인쇄 스프레드 목업
                </button>
                <button
                  type="button"
                  onClick={() => setBrochureView('pdf')}
                  className={`px-4 py-2 text-xs tracking-[0.15em] cursor-pointer transition-colors ${
                    brochureView === 'pdf'
                      ? 'bg-[#1F1E1C] text-[#F4F1EA]'
                      : 'bg-[#E7E2D7] text-[#4E4B45] hover:text-[#1F1E1C]'
                  }`}
                >
                  포트폴리오 PDF 원본 (3P)
                </button>
              </div>

              <a
                href={ASSETS.portfolioPdf}
                download="ARCHIVIEW_Brochure_Portfolio.pdf"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs tracking-[0.15em] border border-[#1F1E1C]/30 hover:bg-[#1F1E1C] hover:text-[#F4F1EA] transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>PDF 다운로드</span>
              </a>
            </div>

            {brochureView === 'mockup' ? (
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#E6E1D6]">
                <img
                  src={ASSETS.brochureSpread}
                  alt="호숫가에 머무는 집 인쇄 브로슈어 스프레드"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="aspect-[16/9] w-full bg-[#2A2825] border border-[#CEC7B8]">
                <iframe
                  src={ASSETS.portfolioPdf}
                  title="호숫가에 머무는 집 포트폴리오 PDF"
                  className="w-full h-full"
                />
              </div>
            )}
          </div>
        )}

        {/* Presentation Content */}
        {kind === 'presentation' && (
          <div className="p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPptView('hall')}
                  className={`px-4 py-2 text-xs tracking-[0.15em] cursor-pointer transition-colors ${
                    pptView === 'hall'
                      ? 'bg-[#1F1E1C] text-[#F4F1EA]'
                      : 'bg-[#E7E2D7] text-[#4E4B45] hover:text-[#1F1E1C]'
                  }`}
                >
                  대강의실 빔프로젝터 시뮬레이션
                </button>
                <button
                  type="button"
                  onClick={() => setPptView('slide')}
                  className={`px-4 py-2 text-xs tracking-[0.15em] cursor-pointer transition-colors ${
                    pptView === 'slide'
                      ? 'bg-[#1F1E1C] text-[#F4F1EA]'
                      : 'bg-[#E7E2D7] text-[#4E4B45] hover:text-[#1F1E1C]'
                  }`}
                >
                  PPT 메인 슬라이드 원본
                </button>
              </div>

              <a
                href={ASSETS.pptMainSlide}
                download="ARCHIVIEW_Presentation_Cover.png"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs tracking-[0.15em] border border-[#1F1E1C]/30 hover:bg-[#1F1E1C] hover:text-[#F4F1EA] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>슬라이드 이미지 저장</span>
              </a>
            </div>

            <div className="aspect-[16/9] w-full overflow-hidden bg-[#1D1C1A]">
              <img
                src={pptView === 'hall' ? ASSETS.servicePptLecture : ASSETS.pptMainSlide}
                alt="홍보 프레젠테이션 대강의실 및 PPT 메인 슬라이드"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        )}

        {/* Video Reel Player Content */}
        {kind === 'video' && (
          <div className="p-6 space-y-5">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#151412]">
              <video
                key={VIDEO_SCENES[videoSceneIndex].id}
                src={`${ASSETS.videoFile}#t=${VIDEO_SCENES[videoSceneIndex].startSec}`}
                controls
                autoPlay={videoPlaying}
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {VIDEO_SCENES.map((scene, idx) => (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => {
                    setVideoSceneIndex(idx);
                    setVideoPlaying(true);
                  }}
                  className={`p-3 text-left border transition-colors cursor-pointer ${
                    videoSceneIndex === idx
                      ? 'border-[#1F1E1C] bg-[#EAE5DA]'
                      : 'border-[#DDD8CE] hover:border-[#1F1E1C]/40'
                  }`}
                >
                  <p className="text-[10px] tracking-[0.15em] text-[#6E6A63] tabular-nums">
                    {scene.duration}
                  </p>
                  <p className="text-xs font-medium text-[#1F1E1C] mt-1">{scene.title}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
