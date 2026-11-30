import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Download,
  FileText,
  Maximize2,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { ASSETS } from '../data/studioData';

interface AboutSectionProps {
  onOpenImage: (title: string, subtitle: string, image: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenImage }) => {
  const [expanded, setExpanded] = useState(false);
  const [brochurePage, setBrochurePage] = useState<1 | 2 | 3>(1);
  const [viewMode, setViewMode] = useState<'pages' | 'pdf'>('pages');
  const [autoFlip, setAutoFlip] = useState(true);
  const [isFullPagePlayback, setIsFullPagePlayback] = useState(false);

  useEffect(() => {
    if (!expanded || viewMode !== 'pages' || !autoFlip) return;
    const timer = window.setTimeout(() => {
      setAutoFlip(false);
      setIsFullPagePlayback(false);
    }, 3800);
    return () => window.clearTimeout(timer);
  }, [expanded, viewMode, autoFlip]);

  const handleToggle = () => {
    setExpanded((prev) => {
      const next = !prev;
      if (next) {
        setBrochurePage(1);
        setViewMode('pages');
        setAutoFlip(true);
        setIsFullPagePlayback(true);
      }
      return next;
    });
  };

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#F4F1EA] text-[#1F1E1C]">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
        {/* Section Index Header */}
        <div className="flex items-center gap-4 mb-12">
          <span className="text-xs tracking-[0.2em] font-medium text-[#6E6A63] tabular-nums">
            01
          </span>
          <h2 className="text-xs tracking-[0.22em] font-semibold text-[#1F1E1C] whitespace-nowrap">
            ABOUT ME
          </h2>
          <div className="h-[1px] w-48 sm:w-64 bg-[#D8D2C6]" />
        </div>

        {/* 3-Column Editorial Grid matching Image 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-4 space-y-6">
            <h3 className="font-serif-kr text-3xl sm:text-[36px] font-normal leading-[1.35] tracking-[-0.02em] text-[#1F1E1C] text-balance">
              건축을 바라보는
              <br />
              새로운 시선.
            </h3>

            <p className="text-sm sm:text-[15px] text-[#4E4B45] leading-[1.75]">
              저는 건축을 단순한 공간이 아닌,
              <br />
              사람의 삶과 경험이 담긴 이야기로 바라봅니다.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleToggle}
                className={`group inline-flex items-center gap-3 px-5 py-2.5 text-xs tracking-[0.16em] font-medium border cursor-pointer whitespace-nowrap shrink-0 transition-all duration-200 ${
                  expanded
                    ? 'bg-[#1F1E1C] text-[#F4F1EA] border-[#1F1E1C] hover:bg-[#383530]'
                    : 'border-[#1F1E1C]/35 text-[#1F1E1C] hover:text-[#F4F1EA] hover:border-[#1F1E1C] archi-btn-sweep archi-btn-sweep--dark'
                }`}
              >
                <span className="relative z-10">
                  {expanded ? 'CLOSE BROCHURE · 사진 보기' : 'ABOUT MORE · 브로슈어 보기'}
                </span>
                {expanded ? (
                  <X className="relative z-10 w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-90" />
                ) : (
                  <ArrowRight className="relative z-10 w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1.5" />
                )}
              </button>
            </div>
          </div>

          {/* Middle Column with subtle 1px hairline divider */}
          <div className="lg:col-span-3 lg:border-l lg:border-[#DDD8CE] lg:pl-8 py-2 space-y-6">
            <p className="text-[13px] sm:text-sm text-[#5A564F] leading-[1.8]">
              ARCHI:VIEW는 건축과 시각화의 경계를 넘나들며, 공간의 가치를 더 깊이 전달하고자 합니다.
            </p>

            <div className="pt-4 border-t border-[#DDD8CE] grid grid-cols-2 gap-4">
              <div>
                <p className="font-editorial text-2xl text-[#1F1E1C] tabular-nums">48+</p>
                <p className="text-[11px] text-[#6E6A63] mt-0.5">시각화 프로젝트</p>
              </div>
              <div>
                <p className="font-editorial text-2xl text-[#1F1E1C] tabular-nums">04</p>
                <p className="text-[11px] text-[#6E6A63] mt-0.5">전달 미디어 포맷</p>
              </div>
            </div>

            {expanded && (
              <div className="pt-4 border-t border-[#DDD8CE] text-xs text-[#4E4B45] leading-relaxed space-y-2.5">
                <p className="font-medium text-[#1F1E1C] tracking-[0.06em]">
                  호숫가에 머무는 집 — 건축 브로슈어
                </p>
                <p>
                  도면과 현장 영상의 시각 정보를 바탕으로 대지 분석, 디자인 콘셉트, 시공 과정을 3페이지 포트폴리오 브로슈어로 정리했습니다.
                </p>
                <a
                  href={ASSETS.aboutBrochurePdf}
                  download="ARCHIVIEW_호숫가에_머무는_집_브로슈어.pdf"
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#1F1E1C] archi-link-underline pt-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>PDF 브로슈어 다운로드</span>
                </a>
              </div>
            )}
          </div>

          {/* Right Column: Switches between Cantilever Photo and Attached Brochure Content */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              {!expanded ? (
                <motion.div
                  key="about-photo"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() =>
                    onOpenImage(
                      'Cantilever Residence',
                      'Architecture · Natural Light & Concrete Texture',
                      ASSETS.cantileverAbout,
                    )
                  }
                  className="group relative overflow-hidden bg-[#E6E1D6] aspect-[16/10] cursor-pointer"
                >
                  <img
                    src={ASSETS.cantileverAbout}
                    alt="나무 그림자가 비친 캔틸레버 노출 콘크리트 건축물"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                  <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F4F1EA]/95 text-[#1F1E1C] text-[11px] tracking-[0.15em]">
                    <Maximize2 className="w-3 h-3" />
                    <span>EXPAND 크게보기</span>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="about-brochure"
                  role={isFullPagePlayback ? 'dialog' : undefined}
                  aria-modal={isFullPagePlayback ? true : undefined}
                  aria-label={isFullPagePlayback ? '브로슈어 전체 페이지 자동 재생' : undefined}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className={`bg-white border border-[#D4CDC0] shadow-[0_18px_45px_rgba(31,30,28,0.1)] overflow-hidden ${
                    isFullPagePlayback
                      ? 'fixed inset-0 z-[100] flex flex-col border-0 shadow-none'
                      : ''
                  }`}
                >
                  {/* Brochure Viewer Toolbar */}
                  <div className="px-4 py-2.5 bg-[#ECE8DF] border-b border-[#DDD8CE] flex flex-wrap items-center justify-between gap-2 shrink-0">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setViewMode('pages')}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium cursor-pointer transition-colors ${
                          viewMode === 'pages'
                            ? 'bg-[#1F1E1C] text-[#F4F1EA]'
                            : 'text-[#5A564F] hover:text-[#1F1E1C]'
                        }`}
                      >
                        <BookOpen className="w-3 h-3" />
                        <span>브로슈어 페이지</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setViewMode('pdf');
                          setAutoFlip(false);
                          setIsFullPagePlayback(false);
                        }}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium cursor-pointer transition-colors ${
                          viewMode === 'pdf'
                            ? 'bg-[#1F1E1C] text-[#F4F1EA]'
                            : 'text-[#5A564F] hover:text-[#1F1E1C]'
                        }`}
                      >
                        <FileText className="w-3 h-3" />
                        <span>PDF 원본</span>
                      </button>
                    </div>

                    {viewMode === 'pages' && (
                      <div className="flex items-center gap-1.5 text-[11px] tabular-nums">
                        <button
                          type="button"
                          aria-pressed={autoFlip}
                          onClick={() => {
                            const shouldPlay = !autoFlip;
                            setAutoFlip(shouldPlay);
                            setIsFullPagePlayback(shouldPlay);
                          }}
                          className="inline-flex items-center gap-1 px-2 py-1 border border-[#C9C1B2] text-[#4E4B45] hover:bg-[#1F1E1C] hover:text-[#F4F1EA] hover:border-[#1F1E1C] transition-colors cursor-pointer mr-1"
                        >
                          {autoFlip ? (
                            <>
                              <Pause className="w-3 h-3" />
                              <span>재생 종료</span>
                            </>
                          ) : (
                            <>
                              <Play className="w-3 h-3" />
                              <span>재생 시작</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setBrochurePage((p) => (p === 1 ? 3 : ((p - 1) as 1 | 2 | 3)))
                          }
                          aria-label="이전 브로슈어 페이지"
                          className="p-1 border border-[#C9C1B2] hover:bg-[#1F1E1C] hover:text-[#F4F1EA] transition-colors cursor-pointer"
                        >
                          <ArrowLeft className="w-3 h-3" />
                        </button>
                        <span className="px-1.5 font-medium text-[#1F1E1C]">
                          0{brochurePage} / 03
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setBrochurePage((p) => (p === 3 ? 1 : ((p + 1) as 1 | 2 | 3)))
                          }
                          aria-label="다음 브로슈어 페이지"
                          className="p-1 border border-[#C9C1B2] hover:bg-[#1F1E1C] hover:text-[#F4F1EA] transition-colors cursor-pointer"
                        >
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Auto-Flip Progress Bar */}
                  {viewMode === 'pages' && (
                    <div className="grid grid-cols-3 h-[2px] bg-[#ECE8DF]">
                      {([1, 2, 3] as const).map((p) => (
                        <div key={p} className="relative overflow-hidden bg-[#E5DFD3]">
                          {brochurePage === p && (
                            <motion.div
                              key={`prog-${p}-${autoFlip ? 'run' : 'stop'}`}
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: autoFlip ? 1 : 0 }}
                              transition={{
                                duration: autoFlip ? 3.8 : 0.25,
                                ease: 'linear',
                              }}
                              style={{ transformOrigin: 'left center' }}
                              className="h-full w-full bg-[#1F1E1C]"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Brochure Content Body */}
                  {viewMode === 'pdf' ? (
                    <div className="h-[460px] w-full bg-[#2A2825]">
                      <iframe
                        src={ASSETS.aboutBrochurePdf}
                        title="호숫가에 머무는 집 브로슈어 PDF"
                        className="w-full h-full"
                      />
                    </div>
                  ) : (
                    <div
                      className={`flex flex-col justify-between bg-white text-[#1F1E1C] ${
                        isFullPagePlayback
                          ? 'flex-1 min-h-0 overflow-y-auto p-6 sm:p-8 lg:p-10'
                          : 'p-5 sm:p-6 min-h-[430px]'
                      }`}
                    >
                      <AnimatePresence mode="wait">
                        {brochurePage === 1 && (
                          <motion.div
                            key="page-1"
                            initial={{ opacity: 0, x: 14 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -14 }}
                            transition={{ duration: 0.25 }}
                            className="space-y-4"
                          >
                            <div className="flex items-center justify-between text-[10px] tracking-[0.14em] text-[#6E6A63]">
                              <span>RESIDENTIAL / ARCHITECTURE PORTFOLIO</span>
                              <span className="tabular-nums">01</span>
                            </div>

                            <div className="overflow-hidden aspect-[16/10] bg-[#EAE5DA]">
                              <img
                                src={ASSETS.heroCaptureCompleted}
                                alt="호숫가에 머무는 집 전경"
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                            </div>

                            <div className="space-y-1.5">
                              <h4 className="font-serif-kr text-2xl font-semibold text-[#1F1E1C]">
                                호숫가에 머무는 집
                              </h4>
                              <p className="text-[11px] tracking-[0.12em] text-[#6E6A63]">
                                A HOUSE BESIDE THE LAKE
                              </p>
                              <p className="text-xs text-[#4E4B45] leading-relaxed pt-1">
                                숲의 능선과 호수의 수평선 사이, 자연의 풍경을 일상 가까이 끌어들이는 주거 공간
                              </p>
                            </div>

                            <div className="pt-3 border-t border-[#E3DDD2] grid grid-cols-3 gap-3 text-[11px]">
                              <div>
                                <p className="text-[9px] tracking-[0.12em] text-[#6E6A63] font-semibold">
                                  PROJECT TYPE
                                </p>
                                <p className="mt-1 text-[#1F1E1C]">단독주택 · 2층 규모</p>
                              </div>
                              <div>
                                <p className="text-[9px] tracking-[0.12em] text-[#6E6A63] font-semibold">
                                  SITE CHARACTER
                                </p>
                                <p className="mt-1 text-[#1F1E1C]">숲과 호수가 인접한 경사지</p>
                              </div>
                              <div>
                                <p className="text-[9px] tracking-[0.12em] text-[#6E6A63] font-semibold">
                                  VISUAL KEYWORD
                                </p>
                                <p className="mt-1 text-[#1F1E1C]">자연 · 조망 · 테라스</p>
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {brochurePage === 2 && (
                          <motion.div
                            key="page-2"
                            initial={{ opacity: 0, x: 14 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -14 }}
                            transition={{ duration: 0.25 }}
                            className="space-y-4"
                          >
                            <div className="flex items-center justify-between text-[10px] tracking-[0.14em] text-[#6E6A63]">
                              <span>01 / DESIGN CONCEPT</span>
                              <span className="tabular-nums">02</span>
                            </div>

                            <div>
                              <h4 className="font-serif-kr text-xl font-semibold text-[#1F1E1C]">
                                풍경을 향해 열린 주거
                              </h4>
                              <p className="text-xs text-[#4E4B45] leading-relaxed mt-1.5">
                                이 주택은 숲으로 둘러싸인 대지와 넓게 펼쳐진 수면을 배경으로 한다. 건축은 주변 풍경을 압도하기보다, 거주자가 자연을 바라보고 머무를 수 있는 틀로 작동한다.
                              </p>
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                              <div className="aspect-[16/10] overflow-hidden bg-[#EAE5DA]">
                                <img
                                  src={ASSETS.heroCaptureTerrace}
                                  alt="외부 테라스와 정원"
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="aspect-[16/10] overflow-hidden bg-[#EAE5DA]">
                                <img
                                  src={ASSETS.heroCaptureCompleted}
                                  alt="호수 방향 매스 구성"
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            </div>

                            <div className="space-y-2.5 text-xs pt-1">
                              <div>
                                <p className="text-[10px] tracking-[0.12em] font-semibold text-[#1F1E1C]">
                                  01 SITE &amp; LANDSCAPE
                                </p>
                                <p className="text-[#4E4B45] mt-0.5 leading-relaxed">
                                  대지의 숲과 수변 풍경을 조망의 배경으로 삼고, 건물 주변의 외부 공간을 통해 자연과의 접점을 확장한다.
                                </p>
                              </div>
                              <div>
                                <p className="text-[10px] tracking-[0.12em] font-semibold text-[#1F1E1C]">
                                  02 MASS &amp; MATERIAL
                                </p>
                                <p className="text-[#4E4B45] mt-0.5 leading-relaxed">
                                  분절된 지붕선과 매스의 조합이 주택의 스케일을 나누며, 목재 마감과 석재·콘크리트 질감의 대비가 차분한 인상을 만든다.
                                </p>
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {brochurePage === 3 && (
                          <motion.div
                            key="page-3"
                            initial={{ opacity: 0, x: 14 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -14 }}
                            transition={{ duration: 0.25 }}
                            className="space-y-4"
                          >
                            <div className="flex items-center justify-between text-[10px] tracking-[0.14em] text-[#6E6A63]">
                              <span>02 / BUILDING &amp; EXPERIENCE</span>
                              <span className="tabular-nums">03</span>
                            </div>

                            <div>
                              <h4 className="font-serif-kr text-xl font-semibold text-[#1F1E1C]">
                                완성으로 이어지는 과정
                              </h4>
                              <p className="text-xs text-[#4E4B45] leading-relaxed mt-1">
                                대지 정리와 기초 공사에서 구조체 형성, 외장 마감과 조경 정비로 이어지는 시공의 흐름을 주요 장면으로 기록했다.
                              </p>
                            </div>

                            <div className="grid grid-cols-3 gap-2 text-[10px] text-[#1F1E1C]">
                              <div>
                                <div className="aspect-[16/10] overflow-hidden bg-[#EAE5DA]">
                                  <img
                                    src={ASSETS.heroCaptureSite}
                                    alt="01 대지 조성"
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <p className="mt-1 font-medium">01 대지 조성</p>
                              </div>
                              <div>
                                <div className="aspect-[16/10] overflow-hidden bg-[#EAE5DA]">
                                  <img
                                    src={ASSETS.heroCaptureStructure}
                                    alt="02 구조체 형성"
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <p className="mt-1 font-medium">02 구조체 형성</p>
                              </div>
                              <div>
                                <div className="aspect-[16/10] overflow-hidden bg-[#EAE5DA]">
                                  <img
                                    src={ASSETS.heroCapturePanorama}
                                    alt="03 외장 및 마감"
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <p className="mt-1 font-medium">03 외장 및 마감</p>
                              </div>
                            </div>

                            <div className="border-t border-[#E3DDD2] pt-3">
                              <p className="text-[10px] tracking-[0.12em] font-semibold text-[#6E6A63] mb-2">
                                PROJECT INFORMATION
                              </p>
                              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[11px] border-t border-[#ECE8DF] pt-2">
                                <div className="flex justify-between gap-2">
                                  <span className="text-[#6E6A63]">프로젝트명</span>
                                  <span className="font-medium text-right">호숫가에 머무는 집 (가제)</span>
                                </div>
                                <div className="flex justify-between gap-2">
                                  <span className="text-[#6E6A63]">용도 / 규모</span>
                                  <span className="font-medium text-right">단독주택 / 2층 규모</span>
                                </div>
                                <div className="flex justify-between gap-2">
                                  <span className="text-[#6E6A63]">위치 · 설계</span>
                                  <span className="text-[#5A564F] text-right">추가 확인 필요</span>
                                </div>
                                <div className="flex justify-between gap-2">
                                  <span className="text-[#6E6A63]">대지 · 준공</span>
                                  <span className="text-[#5A564F] text-right">자료 미제공</span>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Bottom Page Selector Dots */}
                      <div className="pt-4 mt-4 border-t border-[#ECE8DF] flex items-center justify-between text-[10px] tracking-[0.12em] text-[#6E6A63]">
                        <span>ARCHITECTURE PORTFOLIO / RESIDENTIAL</span>
                        <div className="flex items-center gap-1.5">
                          {([1, 2, 3] as const).map((p) => (
                            <button
                              key={p}
                              type="button"
                              onClick={() => setBrochurePage(p)}
                              className={`px-2 py-0.5 tabular-nums cursor-pointer transition-colors ${
                                brochurePage === p
                                  ? 'bg-[#1F1E1C] text-[#F4F1EA]'
                                  : 'hover:bg-[#ECE8DF] text-[#5A564F]'
                              }`}
                            >
                              0{p}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
