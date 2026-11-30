import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Download,
  FileText,
  LayoutGrid,
  Maximize2,
  Pause,
  Play,
} from 'lucide-react';
import { ASSETS, PORTFOLIO_ITEMS, PortfolioItem } from '../data/studioData';

interface PortfolioSectionProps {
  onSelectProject: (item: PortfolioItem) => void;
}

type ViewTab = 'proposal' | 'gallery' | 'pdf';
type ProposalPage = 1 | 2 | 3 | 4;

const PAGE_LABELS: Record<ProposalPage, string> = {
  1: '01 표지 제안',
  2: '02 입지·디자인 컨셉',
  3: '03 외관·설비·공간',
  4: '04 전경',
};

const PAGE_STAY_MS = 4000;
const PAGE_TRANSITION_SEC = 0.26;

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onSelectProject }) => {
  const [activeTab, setActiveTab] = useState<ViewTab>('proposal');
  const [proposalPage, setProposalPage] = useState<ProposalPage>(1);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [selectedSpaceIdx, setSelectedSpaceIdx] = useState<number>(0);

  const spaceGallery = [
    {
      label: '테라스 & 중정',
      title: '입체적 테라스 & 가든 데크',
      subtitle: '1층 가든 데크 · 2층 호수 전망 스카이 테라스',
      image: ASSETS.heroCaptureTerrace,
      description:
        '1층 우드 데크와 2층 오픈 스카이 테라스가 사계절 합천호의 풍경을 주거 공간 안으로 끌어들입니다.',
    },
    {
      label: '완공 정면',
      title: '징크 지붕과 목재·석재 투톤 외관',
      subtitle: '남향 위주 배치 · 개방형 전창 설계',
      image: ASSETS.heroCaptureCompleted,
      description:
        '징크 지붕과 천연 목재, 석재 투톤 마감이 울창한 산림과 호수 수평선에 자연스럽게 녹아듭니다.',
    },
    {
      label: '실내 파노라마',
      title: '개방형 전창 거실 인테리어',
      subtitle: '고단열 창호 · 파노라마 조망축',
      image: ASSETS.portfolioModernVilla,
      description:
        '고단열 전면 유리창을 통해 거실에서도 사방으로 펼쳐지는 숲과 수변의 빛을 온전히 누릴 수 있습니다.',
    },
  ];

  const activeSpace = spaceGallery[selectedSpaceIdx];

  useEffect(() => {
    if (activeTab !== 'proposal' || !autoPlay || isHovered) return;
    const timer = window.setTimeout(() => {
      setDirection(1);
      setProposalPage((prev) => (prev === 4 ? 1 : ((prev + 1) as ProposalPage)));
    }, PAGE_STAY_MS);
    return () => window.clearTimeout(timer);
  }, [activeTab, autoPlay, isHovered, proposalPage]);

  const goToPage = (target: ProposalPage) => {
    setDirection(target >= proposalPage ? 1 : -1);
    setProposalPage(target);
  };

  const handleNextPage = () => {
    setDirection(1);
    setProposalPage((prev) => (prev === 4 ? 1 : ((prev + 1) as ProposalPage)));
  };

  const handlePrevPage = () => {
    setDirection(-1);
    setProposalPage((prev) => (prev === 1 ? 4 : ((prev - 1) as ProposalPage)));
  };

  return (
    <section
      id="portfolio"
      className="py-16 lg:py-24 bg-[#F4F1EA] text-[#1F1E1C] border-t border-[#E3DDD2]"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-4">
            <span className="text-xs tracking-[0.2em] font-medium text-[#6E6A63] tabular-nums">
              02
            </span>
            <h2 className="text-xs tracking-[0.22em] font-semibold text-[#1F1E1C] whitespace-nowrap">
              PORTFOLIO · 프로젝트 제안
            </h2>
            <div className="hidden sm:block h-[1px] w-40 md:w-56 bg-[#D8D2C6]" />
          </div>

          {/* Interactive View Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('proposal')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs tracking-[0.12em] font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'proposal'
                  ? 'bg-[#18221B] text-[#F4F1EA] border-[#18221B]'
                  : 'border-[#1F1E1C]/25 text-[#1F1E1C] hover:border-[#1F1E1C]'
              }`}
            >
              <span>제안서 슬라이드</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('gallery')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs tracking-[0.12em] font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'gallery'
                  ? 'bg-[#18221B] text-[#F4F1EA] border-[#18221B]'
                  : 'border-[#1F1E1C]/25 text-[#1F1E1C] hover:border-[#1F1E1C]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>전체 아카이브</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('pdf')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs tracking-[0.12em] font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'pdf'
                  ? 'bg-[#18221B] text-[#F4F1EA] border-[#18221B]'
                  : 'border-[#1F1E1C]/25 text-[#1F1E1C] hover:border-[#1F1E1C]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>제안서 PDF</span>
            </button>
          </div>
        </div>

        {/* TAB 1: Single-Viewport 3-Page Sliding Proposal Deck */}
        {activeTab === 'proposal' && (
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="border border-[#D4CDC0] bg-white shadow-[0_20px_50px_rgba(31,30,28,0.08)] overflow-hidden"
          >
            {/* Unified Page Control Header */}
            <div className="px-4 sm:px-6 py-3 bg-[#ECE8DF] border-b border-[#DDD8CE] flex flex-wrap items-center justify-between gap-3">
              {/* Page Tabs */}
              <div className="flex flex-wrap items-center gap-1.5">
                {([1, 2, 3, 4] as ProposalPage[]).map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => goToPage(pageNum)}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      proposalPage === pageNum
                        ? 'bg-[#18221B] text-[#F4F1EA]'
                        : 'text-[#5A564F] hover:text-[#1F1E1C] hover:bg-[#E2DDD2]'
                    }`}
                  >
                    {PAGE_LABELS[pageNum]}
                  </button>
                ))}
              </div>

              {/* Right Auto / Prev / Next / PDF Controls */}
              <div className="flex items-center gap-2 text-[11px] tabular-nums">
                <button
                  type="button"
                  onClick={() => setAutoPlay((prev) => !prev)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#C9C1B2] text-[#4E4B45] hover:bg-[#18221B] hover:text-[#F4F1EA] hover:border-[#18221B] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {autoPlay && !isHovered ? (
                    <>
                      <Pause className="w-3 h-3" />
                      <span>AUTO · 4초</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3 h-3" />
                      <span>{isHovered && autoPlay ? 'PAUSED' : 'MANUAL'}</span>
                    </>
                  )}
                </button>

                <span className="hidden md:inline-block px-1.5 text-[#6E6A63]">
                  총 16초
                </span>

                <button
                  type="button"
                  onClick={handlePrevPage}
                  aria-label="이전 제안서 페이지"
                  className="p-1.5 border border-[#C9C1B2] text-[#1F1E1C] hover:bg-[#18221B] hover:text-[#F4F1EA] hover:border-[#18221B] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>

                <span className="px-1.5 font-medium text-[#1F1E1C]">
                  0{proposalPage} / 04
                </span>

                <button
                  type="button"
                  onClick={handleNextPage}
                  aria-label="다음 제안서 페이지"
                  className="p-1.5 border border-[#C9C1B2] text-[#1F1E1C] hover:bg-[#18221B] hover:text-[#F4F1EA] hover:border-[#18221B] transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <a
                  href={ASSETS.proposalPdf}
                  download="ARCHIVIEW_합천호반로_전원주택_제안서.pdf"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#C9C1B2] text-[#1F1E1C] hover:bg-[#18221B] hover:text-[#F4F1EA] hover:border-[#18221B] transition-colors whitespace-nowrap ml-1"
                >
                  <Download className="w-3 h-3" />
                  <span>PDF</span>
                </a>
              </div>
            </div>

            {/* 4-Segment 16s Cumulative Progress Bar (4s per page) */}
            <div className="grid grid-cols-4 h-[3px] bg-[#E5DFD3] gap-[1px]">
              {([1, 2, 3, 4] as ProposalPage[]).map((p) => (
                <div key={p} className="relative overflow-hidden bg-[#E5DFD3]">
                  {p < proposalPage && (
                    <div className="h-full w-full bg-[#B8864D]/55" />
                  )}
                  {proposalPage === p && (
                    <motion.div
                      key={`prop-prog-${p}-${autoPlay && !isHovered ? 'run' : 'stop'}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: autoPlay && !isHovered ? PAGE_STAY_MS / 1000 : 0.2,
                        ease: 'linear',
                      }}
                      style={{ transformOrigin: 'left center' }}
                      className="h-full w-full bg-[#B8864D]"
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Single-Screen Animated Page Stage */}
            <div className="relative min-h-[500px] lg:min-h-[540px] overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                {/* PAGE 01: Dark Forest Green Cover */}
                {proposalPage === 1 && (
                  <motion.div
                    key="proposal-page-1"
                    custom={direction}
                    initial={{ opacity: 0, x: direction > 0 ? 48 : -48 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction > 0 ? -48 : 48 }}
                    transition={{ duration: PAGE_TRANSITION_SEC, ease: [0.16, 1, 0.3, 1] }}
                    className="relative w-full h-full min-h-[500px] lg:min-h-[540px] bg-[#18221B] text-[#FAF8F4] px-7 py-12 sm:px-12 lg:px-16 flex flex-col justify-between"
                  >
                    <img
                      src={ASSETS.heroCaptureCompleted}
                      alt="합천호 프리미엄 전원주택 전경"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover opacity-22 mix-blend-luminosity pointer-events-none"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#18221B] via-[#18221B]/92 to-[#18221B]/65" />

                    <div className="relative z-10 flex items-center justify-between text-[11px] tracking-[0.18em] text-[#A8B4AA]">
                      <span>RESIDENTIAL PROPOSAL · 01 / 04</span>
                      <span className="tabular-nums">HAPCHEON LAKE</span>
                    </div>

                    <div className="relative z-10 my-auto max-w-3xl space-y-6">
                      <p className="text-xs sm:text-sm tracking-[0.12em] font-medium text-[#C2925A]">
                        경남 합천군 합천호반로
                      </p>

                      <h3 className="font-serif-kr text-3xl sm:text-5xl lg:text-[50px] font-medium leading-[1.26] tracking-[-0.02em] text-[#FAF8F4] text-balance">
                        호수가 보이는 프리미엄 전원주택 제안
                      </h3>

                      <p className="text-sm sm:text-lg text-[#D6DBD4] leading-relaxed font-light max-w-2xl">
                        사방으로 펼쳐지는 합천호 파노라마 전망과 자연 속 하이엔드 주거 공간
                      </p>

                      <div className="pt-1">
                        <span className="block w-14 h-[2px] bg-[#C2925A]" />
                      </div>
                    </div>

                    <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                      <button
                        type="button"
                        onClick={() =>
                          onSelectProject({
                            id: 'hapcheon-proposal',
                            title: '호수가 보이는 프리미엄 전원주택 제안',
                            koreanTitle: '경남 합천군 합천호반로',
                            category: '배산임수 · 2층 모던 럭셔리 단독주택',
                            filterKey: 'exterior',
                            year: '2026',
                            location: '경남 합천군 합천호반로',
                            area: '2층 단독주택',
                            image: ASSETS.heroCapturePanorama,
                            description:
                              '사방으로 펼쳐지는 합천호 파노라마 전망과 친환경 징크·목재·석재 마감이 어우러진 하이엔드 주거 공간 제안입니다.',
                          })
                        }
                        className="group inline-flex items-center gap-2.5 px-5 py-2.5 text-xs tracking-[0.14em] font-medium border border-[#F4F1EA]/50 text-[#FAF8F4] hover:text-[#18221B] hover:border-[#F4F1EA] archi-btn-sweep archi-btn-sweep--light cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>전경 크게보기</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleNextPage}
                        className="group inline-flex items-center gap-2.5 text-xs tracking-[0.14em] text-[#D6DBD4] hover:text-white transition-colors cursor-pointer"
                      >
                        <span>다음: 입지 환경 및 디자인 컨셉</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* PAGE 02: 입지 환경 및 핵심 디자인 컨셉 */}
                {proposalPage === 2 && (
                  <motion.div
                    key="proposal-page-2"
                    custom={direction}
                    initial={{ opacity: 0, x: direction > 0 ? 48 : -48 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction > 0 ? -48 : 48 }}
                    transition={{ duration: PAGE_TRANSITION_SEC, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full min-h-[500px] lg:min-h-[540px] p-6 sm:p-10 lg:p-12 bg-[#FAF8F4] flex flex-col justify-between"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5DFD3] pb-4">
                      <h4 className="font-serif-kr text-xl sm:text-2xl font-semibold text-[#1F1E1C]">
                        입지 환경 및 핵심 디자인 컨셉
                      </h4>
                      <span className="text-[11px] tracking-[0.18em] text-[#6E6A63] tabular-nums">
                        02 / 04 · SITE &amp; CONCEPT
                      </span>
                    </div>

                    <div className="my-auto py-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                      <div className="lg:col-span-6">
                        <div
                          onClick={() =>
                            onSelectProject({
                              id: 'site-panorama',
                              title: '천혜의 배산임수 & 파노라마 조망',
                              koreanTitle: '입지 환경 및 핵심 디자인 컨셉',
                              category: '남향 위주 배치 · 개방형 전창 설계',
                              filterKey: 'exterior',
                              year: '2026',
                              location: '경남 합천군 합천호반로',
                              area: '독립 산림 부지',
                              image: ASSETS.heroCapturePanorama,
                              description:
                                '울창한 산림 속 독립 부지와 넓은 잔디 정원 위로 합천호 수변 조망이 파노라마처럼 펼쳐집니다.',
                            })
                          }
                          className="group relative overflow-hidden rounded-sm bg-[#2A2825] aspect-[16/10] cursor-pointer shadow-md"
                        >
                          <img
                            src={ASSETS.heroCapturePanorama}
                            alt="배산임수 합천호 파노라마 전경"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                          <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white text-xs">
                            <span>합천호 파노라마 입지 전경</span>
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-black/55 border border-white/25 text-[10px] tracking-[0.14em]">
                              <Maximize2 className="w-3 h-3" />
                              <span>EXPAND</span>
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="lg:col-span-6 space-y-5">
                        <div>
                          <p className="text-xs font-medium text-[#B8864D] tracking-[0.06em]">
                            천혜의 배산임수 &amp; 파노라마 조망
                          </p>
                          <h5 className="font-serif-kr text-2xl sm:text-[28px] font-semibold text-[#1F1E1C] mt-1.5 leading-snug">
                            자연을 품은 2층 모던 럭셔리 단독주택
                          </h5>
                        </div>

                        <div className="border-t border-[#E3DDD2] pt-5 space-y-3.5 text-sm text-[#3E3B36] leading-relaxed">
                          <p>
                            <strong className="font-semibold text-[#1F1E1C]">
                              완벽한 수변 조망:
                            </strong>{' '}
                            남향 위주 배치 및 개방형 전창 설계
                          </p>
                          <p>
                            <strong className="font-semibold text-[#1F1E1C]">
                              친환경 외장 조화:
                            </strong>{' '}
                            징크 지붕과 천연 목재·석재 투톤 마감
                          </p>
                          <p>
                            <strong className="font-semibold text-[#1F1E1C]">
                              프라이빗 힐링 공간:
                            </strong>{' '}
                            울창한 산림 속 독립 부지 및 넓은 잔디 정원
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#ECE8DF] text-xs text-[#6E6A63]">
                      <button
                        type="button"
                        onClick={handlePrevPage}
                        className="inline-flex items-center gap-1.5 hover:text-[#1F1E1C] transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>이전: 표지 제안</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleNextPage}
                        className="inline-flex items-center gap-1.5 font-medium text-[#1F1E1C] hover:text-[#B8864D] transition-colors cursor-pointer"
                      >
                        <span>다음: 완성 외관 및 공간 구성</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* PAGE 03: 완성 외관, 특화 설비 및 공간 구성 */}
                {proposalPage === 3 && (
                  <motion.div
                    key="proposal-page-3"
                    custom={direction}
                    initial={{ opacity: 0, x: direction > 0 ? 48 : -48 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction > 0 ? -48 : 48 }}
                    transition={{ duration: PAGE_TRANSITION_SEC, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full min-h-[500px] lg:min-h-[540px] p-6 sm:p-10 lg:p-12 bg-[#FAF8F4] flex flex-col justify-between"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5DFD3] pb-4">
                      <h4 className="font-serif-kr text-xl sm:text-2xl font-semibold text-[#1F1E1C]">
                        완성 외관, 특화 설비 및 공간 구성
                      </h4>
                      <span className="text-[11px] tracking-[0.18em] text-[#6E6A63] tabular-nums">
                        03 / 04 · EXTERIOR &amp; SPACE
                      </span>
                    </div>

                    <div className="my-auto py-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                      <div className="lg:col-span-6 space-y-5 order-2 lg:order-1">
                        <div>
                          <p className="text-xs font-medium text-[#B8864D] tracking-[0.06em]">
                            정밀 시공 &amp; 하이엔드 마감
                          </p>
                          <h5 className="font-serif-kr text-2xl sm:text-[28px] font-semibold text-[#1F1E1C] mt-1.5 leading-snug">
                            사계절 호수 라이프를 누리는 주거 공간
                          </h5>
                        </div>

                        <div className="border-t border-[#E3DDD2] pt-4 space-y-3 text-sm text-[#3E3B36] leading-relaxed">
                          <p>
                            <strong className="font-semibold text-[#1F1E1C]">
                              견고한 정밀 시공:
                            </strong>{' '}
                            내진 철근 콘크리트 골조 및 고단열 창호
                          </p>
                          <p>
                            <strong className="font-semibold text-[#1F1E1C]">
                              입체적 테라스:
                            </strong>{' '}
                            1층 가든 데크와 2층 호수 전망 스카이 테라스
                          </p>
                          <p>
                            <strong className="font-semibold text-[#1F1E1C]">
                              스마트 편의 설비:
                            </strong>{' '}
                            태양광 발전, 홈 오토메이션 및 여유로운 주차
                          </p>
                        </div>

                        <div className="pt-1 flex flex-wrap gap-2">
                          {spaceGallery.map((space, idx) => (
                            <button
                              key={space.label}
                              type="button"
                              onClick={() => setSelectedSpaceIdx(idx)}
                              className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                                selectedSpaceIdx === idx
                                  ? 'bg-[#18221B] text-[#F4F1EA] border-[#18221B]'
                                  : 'bg-[#F4F1EA] text-[#4E4B45] border-[#D4CDC0] hover:border-[#18221B]'
                              }`}
                            >
                              {space.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="lg:col-span-6 order-1 lg:order-2">
                        <div
                          onClick={() =>
                            onSelectProject({
                              id: `space-${selectedSpaceIdx}`,
                              title: activeSpace.title,
                              koreanTitle: '사계절 호수 라이프를 누리는 주거 공간',
                              category: activeSpace.subtitle,
                              filterKey: 'spatial',
                              year: '2026',
                              location: '경남 합천군 합천호반로',
                              area: '1층 가든 데크 · 2층 스카이 테라스',
                              image: activeSpace.image,
                              description: activeSpace.description,
                            })
                          }
                          className="group relative overflow-hidden rounded-sm bg-[#2A2825] aspect-[16/10] cursor-pointer shadow-md"
                        >
                          <img
                            src={activeSpace.image}
                            alt={activeSpace.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                          <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white text-xs">
                            <div>
                              <p className="font-medium">{activeSpace.title}</p>
                              <p className="text-[11px] text-[#DDD8CE] mt-0.5">
                                {activeSpace.subtitle}
                              </p>
                            </div>
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-black/55 border border-white/25 text-[10px] tracking-[0.14em] shrink-0">
                              <Maximize2 className="w-3 h-3" />
                              <span>EXPAND</span>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#ECE8DF] text-xs text-[#6E6A63]">
                      <button
                        type="button"
                        onClick={handlePrevPage}
                        className="inline-flex items-center gap-1.5 hover:text-[#1F1E1C] transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>이전: 입지·컨셉</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleNextPage}
                        className="inline-flex items-center gap-1.5 font-medium text-[#1F1E1C] hover:text-[#B8864D] transition-colors cursor-pointer"
                      >
                        <span>다음: 04 전경 영상</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* PAGE 04: 360° 항공 전경 영상 */}
                {proposalPage === 4 && (
                  <motion.div
                    key="proposal-page-4"
                    custom={direction}
                    initial={{ opacity: 0, x: direction > 0 ? 48 : -48 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction > 0 ? -48 : 48 }}
                    transition={{ duration: PAGE_TRANSITION_SEC, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full min-h-[500px] lg:min-h-[540px] p-6 sm:p-8 lg:p-10 bg-[#FAF8F4] flex flex-col justify-between"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5DFD3] pb-3.5">
                      <h4 className="font-serif-kr text-xl sm:text-2xl font-semibold text-[#1F1E1C]">
                        합천호반로 360° 항공 전경
                      </h4>
                      <span className="text-[11px] tracking-[0.18em] text-[#6E6A63] tabular-nums">
                        04 / 04 · 360° AERIAL VIEW
                      </span>
                    </div>

                    <div className="my-auto py-4 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-center">
                      <div className="lg:col-span-7">
                        <div className="relative overflow-hidden rounded-sm bg-[#141311] aspect-video shadow-md border border-[#D4CDC0]">
                          <video
                            src={ASSETS.proposal360Video}
                            autoPlay
                            muted
                            loop
                            playsInline
                            controls
                            preload="auto"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>

                      <div className="lg:col-span-5 space-y-5">
                        <div>
                          <p className="text-xs font-medium text-[#B8864D] tracking-[0.06em]">
                            360° 입체 전경 &amp; 대지 조화
                          </p>
                          <h5 className="font-serif-kr text-2xl sm:text-[26px] font-semibold text-[#1F1E1C] mt-1.5 leading-snug">
                            합천호와 숲을 아우르는 완공 전경
                          </h5>
                        </div>

                        <div className="border-t border-[#E3DDD2] pt-4 space-y-3 text-sm text-[#3E3B36] leading-relaxed">
                          <p>
                            <strong className="font-semibold text-[#1F1E1C]">
                              360° 입체 조망:
                            </strong>{' '}
                            호수 수변과 배후 산림이 어우러진 항공 회전 뷰
                          </p>
                          <p>
                            <strong className="font-semibold text-[#1F1E1C]">
                              외장·조경 통합:
                            </strong>{' '}
                            징크 지붕, 목재·석재 투톤 외관과 정원·테라스 연계
                          </p>
                          <p>
                            <strong className="font-semibold text-[#1F1E1C]">
                              진입·주차 동선:
                            </strong>{' '}
                            넓은 전면 마당과 여유로운 차량 진입부 확인
                          </p>
                        </div>

                        <p className="text-[11px] text-[#6E6A63]">
                          영역에 마우스를 올리면 페이지 전환이 일시정지되어 영상을 끝까지 감상할 수 있습니다.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#ECE8DF] text-xs text-[#6E6A63]">
                      <button
                        type="button"
                        onClick={handlePrevPage}
                        className="inline-flex items-center gap-1.5 hover:text-[#1F1E1C] transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>이전: 외관·설비·공간</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleNextPage}
                        className="inline-flex items-center gap-1.5 font-medium text-[#1F1E1C] hover:text-[#B8864D] transition-colors cursor-pointer"
                      >
                        <span>처음(01 표지)으로</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* TAB 2: Full Portfolio Archive Bento Grid */}
        {activeTab === 'gallery' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:h-[520px]">
            <article
              onClick={() => onSelectProject(PORTFOLIO_ITEMS[0])}
              className="group relative lg:col-span-6 lg:row-span-2 min-h-[300px] overflow-hidden bg-[#2A2825] cursor-pointer"
            >
              <img
                src={PORTFOLIO_ITEMS[0].image}
                alt={PORTFOLIO_ITEMS[0].koreanTitle}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="font-editorial text-2xl sm:text-3xl tracking-wide font-normal">
                  {PORTFOLIO_ITEMS[0].title}
                </h3>
                <p className="text-xs text-[#E4DFD4] mt-1 tracking-wide">
                  {PORTFOLIO_ITEMS[0].category}
                </p>
              </div>
            </article>

            <div className="lg:col-span-3 flex flex-col gap-3 h-full">
              {PORTFOLIO_ITEMS.slice(1, 3).map((item) => (
                <article
                  key={item.id}
                  onClick={() => onSelectProject(item)}
                  className="group relative flex-1 min-h-[220px] overflow-hidden bg-[#2A2825] cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={item.koreanTitle}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                    <h3 className="font-editorial text-xl tracking-wide font-normal">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-[#E4DFD4] mt-0.5 tracking-wide">
                      {item.category}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <article
              onClick={() => onSelectProject(PORTFOLIO_ITEMS[3])}
              className="group relative lg:col-span-3 min-h-[300px] h-full overflow-hidden bg-[#2A2825] cursor-pointer"
            >
              <img
                src={PORTFOLIO_ITEMS[3].image}
                alt={PORTFOLIO_ITEMS[3].koreanTitle}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <h3 className="font-editorial text-xl tracking-wide font-normal">
                  {PORTFOLIO_ITEMS[3].title}
                </h3>
                <p className="text-[11px] text-[#E4DFD4] mt-0.5 tracking-wide">
                  {PORTFOLIO_ITEMS[3].category}
                </p>
              </div>
            </article>
          </div>
        )}

        {/* TAB 3: Raw Attached Proposal PDF Embed */}
        {activeTab === 'pdf' && (
          <div className="bg-white border border-[#D4CDC0] overflow-hidden">
            <div className="px-5 py-3 bg-[#ECE8DF] border-b border-[#DDD8CE] flex items-center justify-between">
              <span className="text-xs font-medium text-[#1F1E1C]">
                호수가 보이는 프리미엄 전원주택 제안 — PDF 원본
              </span>
              <a
                href={ASSETS.proposalPdf}
                download="ARCHIVIEW_합천호반로_전원주택_제안서.pdf"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1F1E1C] text-[#F4F1EA] text-[11px] tracking-[0.12em] hover:bg-[#383530] transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>다운로드</span>
              </a>
            </div>
            <div className="h-[620px] w-full bg-[#2A2825]">
              <iframe
                src={ASSETS.proposalPdf}
                title="호수가 보이는 프리미엄 전원주택 제안 PDF"
                className="w-full h-full"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
