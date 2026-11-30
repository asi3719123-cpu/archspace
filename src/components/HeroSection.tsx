import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Maximize2, Pause, Play } from 'lucide-react';
import { ASSETS, HERO_SLIDES, HeroSlide } from '../data/studioData';

interface HeroSectionProps {
  onSelectSlide: (slide: HeroSlide) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectSlide }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const bgVideoRef = useRef<HTMLVideoElement | null>(null);

  const total = HERO_SLIDES.length;
  const currentSlide = HERO_SLIDES[activeIndex];

  useEffect(() => {
    const video = bgVideoRef.current;
    if (!video) return;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Ignore autoplay restriction if triggered in restricted environments
      });
    }
  }, []);

  useEffect(() => {
    if (!autoPlay || isPaused) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4400);
    return () => window.clearInterval(timer);
  }, [autoPlay, isPaused, total]);

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goToIndex = (index: number) => {
    setDirection(index >= activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  // Compute stacked preview cards behind the active card
  const nextOne = HERO_SLIDES[(activeIndex + 1) % total];
  const nextTwo = HERO_SLIDES[(activeIndex + 2) % total];

  return (
    <section
      id="top"
      className="relative min-h-[780px] lg:h-[92vh] lg:max-h-[940px] w-full overflow-hidden bg-[#1D1C1A] text-[#F9F7F2]"
    >
      {/* Continuous Looping Full-Bleed Architectural Video Backdrop */}
      <div className="absolute inset-0">
        <video
          ref={bgVideoRef}
          src={ASSETS.videoFile}
          poster={ASSETS.heroCaptureCompleted}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-label="합천호반로 주택 건축 과정 및 완공 드론 영상"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Measured Atmospheric Contrast Scrims */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#171614]/88 via-[#171614]/56 to-[#171614]/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#171614]/80 via-transparent to-[#171614]/50" />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1360px] mx-auto h-full px-6 lg:px-12 pt-28 pb-20 flex flex-col justify-between">
        <div className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Headline & Primary CTA */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[11px] sm:text-xs tracking-[0.2em] text-[#E6E0D4] font-medium">
              ARCHITECTURE · VISUALIZATION · DIGITAL · 건축 시각화
            </p>

            <h1 className="font-serif-kr text-4xl sm:text-5xl lg:text-[54px] font-normal leading-[1.22] tracking-[-0.02em] text-[#FAF8F4] text-balance">
              공간을 만들고,
              <br />
              경험을 디자인하다.
            </h1>

            <p className="text-sm sm:text-base text-[#E2DDD2] leading-relaxed max-w-md font-light">
              건축의 가치를 다양한 시각적 경험으로 전달합니다.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#portfolio"
                className="group inline-flex items-center gap-3 px-6 py-3.5 text-xs tracking-[0.14em] font-medium border border-[#F4F1EA]/70 text-[#FAF8F4] hover:text-[#1F1E1C] hover:border-[#F4F1EA] archi-btn-sweep archi-btn-sweep--light whitespace-nowrap shrink-0"
              >
                <span>VIEW PROJECTS · 프로젝트 보기</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5" />
              </a>

              <a
                href="#services"
                className="group inline-flex items-center gap-2 px-5 py-3.5 text-xs tracking-[0.14em] font-medium text-[#E5DFD3] hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <span className="archi-link-underline">SERVICES · 서비스 안내</span>
                <ArrowRight className="w-3.5 h-3.5 opacity-75 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Right Column: Rotating Photo Card Slot Deck */}
          <div
            className="lg:col-span-6 flex flex-col items-center lg:items-end justify-center"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="w-full max-w-[490px]">
              {/* Deck Header Metadata */}
              <div className="flex items-center justify-between mb-3 text-[11px] tracking-[0.14em] text-[#E6E0D4]/90">
                <span>VIDEO KEYFRAME · 합천호반로 주요 장면</span>
                <button
                  type="button"
                  onClick={() => setAutoPlay((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-white/25 hover:border-white/70 hover:bg-white/10 transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {autoPlay && !isPaused ? (
                    <>
                      <Pause className="w-3 h-3" />
                      <span>AUTO 자동</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3 h-3" />
                      <span>{isPaused ? 'PAUSED 일시정지' : 'MANUAL 수동'}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Stacked Card Rotation Stage */}
              <div className="relative h-[290px] sm:h-[330px] w-full">
                {/* Backmost Card (Index + 2) */}
                <motion.div
                  key={`back2-${nextTwo.id}`}
                  aria-hidden="true"
                  animate={{
                    x: 24,
                    y: 20,
                    scale: 0.91,
                    rotate: 2.2,
                    opacity: 0.42,
                  }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 rounded-sm overflow-hidden border border-white/20 bg-[#252320] shadow-xl pointer-events-none"
                >
                  <img
                    src={nextTwo.image}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover brightness-75"
                  />
                </motion.div>

                {/* Middle Card (Index + 1) */}
                <motion.div
                  key={`back1-${nextOne.id}`}
                  onClick={handleNext}
                  animate={{
                    x: 12,
                    y: 10,
                    scale: 0.955,
                    rotate: 1.1,
                    opacity: 0.72,
                  }}
                  whileHover={{ x: 16, y: 6, opacity: 0.88 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 rounded-sm overflow-hidden border border-white/25 bg-[#252320] shadow-2xl cursor-pointer"
                >
                  <img
                    src={nextOne.image}
                    alt={nextOne.koreanTitle}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover brightness-90"
                  />
                  <div className="absolute inset-0 bg-black/20" />
                </motion.div>

                {/* Active Front Rotating Card */}
                <AnimatePresence mode="popLayout" custom={direction}>
                  <motion.div
                    key={currentSlide.id}
                    custom={direction}
                    initial={{
                      opacity: 0,
                      x: direction > 0 ? 48 : -48,
                      y: 14,
                      scale: 0.94,
                      rotate: direction > 0 ? 2.5 : -2.5,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                      y: 0,
                      scale: 1,
                      rotate: 0,
                    }}
                    exit={{
                      opacity: 0,
                      x: direction > 0 ? -56 : 56,
                      y: -12,
                      scale: 0.93,
                      rotate: direction > 0 ? -3 : 3,
                    }}
                    transition={{
                      duration: 0.6,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    onClick={() => onSelectSlide(currentSlide)}
                    className="group absolute inset-0 rounded-sm overflow-hidden border border-white/35 bg-[#1F1E1C] shadow-[0_24px_60px_rgba(0,0,0,0.55)] cursor-pointer"
                  >
                    <img
                      src={currentSlide.image}
                      alt={currentSlide.koreanTitle}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                    {/* Top Card Corner Index & Expand Trigger */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[11px] tracking-[0.16em] text-white/95">
                      <span className="tabular-nums font-medium">
                        {currentSlide.index} / 0{total} · {currentSlide.captureTime}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-black/45 border border-white/25 text-[10px] tracking-[0.12em] opacity-85 group-hover:opacity-100 group-hover:bg-[#F4F1EA] group-hover:text-[#1F1E1C] transition-all duration-200">
                        <Maximize2 className="w-3 h-3" />
                        <span>PREVIEW 크게보기</span>
                      </span>
                    </div>

                    {/* Bottom Card Caption (Zero Pill Metadata) */}
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <div className="flex items-center gap-2 text-[11px] tracking-[0.1em] text-[#DDD8CE] mb-1">
                        <span>{currentSlide.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{currentSlide.location}</span>
                      </div>
                      <div className="flex items-end justify-between gap-4">
                        <div>
                          <h2 className="font-editorial text-2xl tracking-wide text-white leading-tight">
                            {currentSlide.title}
                          </h2>
                          <p className="text-xs text-[#E5DFD3] mt-0.5">{currentSlide.koreanTitle}</p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[11px] tracking-[0.12em] text-white/90 group-hover:translate-x-1 transition-transform duration-200 whitespace-nowrap shrink-0">
                          <span>VIEW 보기</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Card Slot Progress Bars */}
              <div className="mt-7 grid grid-cols-4 gap-2">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => goToIndex(idx)}
                      aria-label={`슬라이드 ${idx + 1}: ${slide.koreanTitle}`}
                      className="group py-2 text-left cursor-pointer"
                    >
                      <div className="h-[2px] w-full bg-white/20 overflow-hidden">
                        <div
                          className={`h-full transition-all duration-500 ${
                            isActive
                              ? 'w-full bg-[#F4F1EA]'
                              : 'w-0 bg-white/60 group-hover:w-full'
                          }`}
                        />
                      </div>
                      <span
                        className={`block mt-1.5 text-[10px] tracking-[0.06em] tabular-nums truncate transition-colors duration-200 ${
                          isActive ? 'text-white' : 'text-white/55 group-hover:text-white/90'
                        }`}
                      >
                        {slide.index} · {slide.shortKo}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Hero Anchor Bar: Left SCROLL + Right 01 / 04 < — > */}
        <div className="pt-8 flex items-center justify-between text-[11px] tracking-[0.18em] text-[#E6E0D4]">
          <a
            href="#about"
            className="group inline-flex items-center gap-3 hover:text-white transition-colors duration-200"
          >
            <span className="block w-[1px] h-6 bg-[#E6E0D4]/70 group-hover:h-8 group-hover:bg-white transition-all duration-200" />
            <span>SCROLL · 아래로</span>
          </a>

          <div className="flex items-center gap-4 tabular-nums">
            <span className="font-medium">
              {currentSlide.index} / 0{total}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="이전 사진 카드"
                className="p-2 border border-white/25 hover:border-white hover:bg-[#F4F1EA] hover:text-[#1F1E1C] transition-all duration-200 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
              <span className="w-5 h-[1px] bg-white/40" aria-hidden="true" />
              <button
                type="button"
                onClick={handleNext}
                aria-label="다음 사진 카드"
                className="p-2 border border-white/25 hover:border-white hover:bg-[#F4F1EA] hover:text-[#1F1E1C] transition-all duration-200 cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
