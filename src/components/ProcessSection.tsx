import React, { useState } from 'react';
import { ASSETS, PROCESS_STEPS } from '../data/studioData';

export const ProcessSection: React.FC = () => {
  const [selectedStep, setSelectedStep] = useState<number>(1);
  const currentStep =
    PROCESS_STEPS.find((s) => s.step === selectedStep) ?? PROCESS_STEPS[0];

  return (
    <section
      id="process"
      className="py-20 lg:py-24 bg-[#F4F1EA] text-[#1F1E1C] border-t border-[#E3DDD2]"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
          <div className="flex items-center gap-4">
            <span className="text-xs tracking-[0.2em] font-medium text-[#6E6A63] tabular-nums">
              04
            </span>
            <h2 className="text-xs tracking-[0.22em] font-semibold text-[#1F1E1C] whitespace-nowrap">
              PROCESS
            </h2>
            <div className="hidden sm:block h-[1px] w-48 md:w-64 bg-[#D8D2C6]" />
          </div>

          <p className="text-xs sm:text-sm text-[#5A564F]">
            체계적인 5단계로 진행됩니다.
          </p>
        </div>

        {/* Left Architectural Crop + Right 5-Step Connected Timeline matching Image 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Architectural Detail Image */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden bg-[#E6E1D6] aspect-[16/7]">
              <img
                src={ASSETS.cantileverAbout}
                alt="노출 콘크리트 캔틸레버 디테일"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top scale-110 transition-transform duration-700 hover:scale-115"
              />
            </div>
          </div>

          {/* 5-Step Interactive Process Diagram */}
          <div className="lg:col-span-7">
            <div className="relative">
              {/* Connecting Horizontal Hairline */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute top-5 left-[8%] right-[8%] h-[1px] bg-[#CEC7B8]"
              />

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 relative z-10">
                {PROCESS_STEPS.map((item) => {
                  const active = item.step === selectedStep;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => setSelectedStep(item.step)}
                      onMouseEnter={() => setSelectedStep(item.step)}
                      className="group flex flex-col items-center text-center gap-3 cursor-pointer focus-visible:outline-none"
                    >
                      <span
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-medium tabular-nums border transition-all duration-200 ${
                          active
                            ? 'bg-[#1F1E1C] text-[#F4F1EA] border-[#1F1E1C] scale-105 shadow-md'
                            : 'bg-[#F4F1EA] text-[#4E4B45] border-[#BEB6A6] group-hover:border-[#1F1E1C] group-hover:text-[#1F1E1C]'
                        }`}
                      >
                        {item.step}
                      </span>
                      <span
                        className={`text-xs sm:text-[13px] transition-colors duration-200 whitespace-nowrap ${
                          active ? 'font-semibold text-[#1F1E1C]' : 'text-[#5A564F]'
                        }`}
                      >
                        {item.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Step Detail Readout */}
            <div className="mt-8 pt-5 border-t border-[#DDD8CE] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#4E4B45]">
              <div className="flex items-center gap-2.5">
                <span className="font-medium text-[#1F1E1C] tabular-nums">
                  STEP 0{currentStep.step} · {currentStep.title}
                </span>
                <span aria-hidden="true" className="text-[#B8B0A2]">
                  /
                </span>
                <span className="text-[#6E6A63] tabular-nums">{currentStep.duration}</span>
              </div>
              <p className="text-[#5A564F] leading-relaxed">{currentStep.summary}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
