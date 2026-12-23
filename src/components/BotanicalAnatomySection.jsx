import React from 'react';
import { ArrowRight } from 'lucide-react';
import { RITUAL_STEPS } from '../services/bundlesData';
import { useShop } from '../context/ShopContext';
import { BotanicalLeafIcon, SeigaihaWavesIcon, LotusPillarIcon } from './BrandMotifs';

export default function BotanicalAnatomySection() {
  const { setIsIngredientsOpen } = useShop();

  const getStepIcon = (iconName) => {
    switch (iconName) {
      case 'Leaf': return <BotanicalLeafIcon className="w-5 h-5" color="#43501D" />;
      case 'Waves': return <SeigaihaWavesIcon className="w-5 h-5" color="#43501D" />;
      default: return <LotusPillarIcon className="w-5 h-5" color="#43501D" />;
    }
  };

  return (
    <section id="botanical-anatomy" className="py-12 sm:py-24 bg-[#F6E9DB] relative border-y border-[#E5D8C7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-16">
          <div className="text-[11px] sm:text-[12px] font-semibold tracking-[0.22em] uppercase text-[#5C5544] mb-2.5 sm:mb-3">
            TRADITIONAL BOTANICAL CRAFT
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl text-[#242117] font-normal leading-tight">
            Rooted in Ayurveda.{' '}
            <span className="relative inline-block">
              Designed for Balance.
              <svg
                className="absolute left-0 -bottom-2.5 w-full h-3 text-[#C65A24] overflow-visible"
                viewBox="0 0 260 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2 9C70 2 190 2 258 8"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeOpacity="0.85"
                />
              </svg>
            </span>
          </h2>
        </div>

        {/* 2-Column Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-stretch">

          <div className="lg:col-span-8 rounded-2xl sm:rounded-3xl overflow-hidden relative shadow-sm border border-[#D4C5B0] bg-[#FAF4EC]">
            <img
              src="/assets/mora-mori/anatomy_card.png"
              alt="MODERN FOLK Herbal Tapper Cross Section and Botanical Anatomy"
              className="w-full h-auto lg:h-full object-contain lg:object-cover"
            />
          </div>

          <div className="lg:col-span-4 rounded-2xl sm:rounded-3xl p-5 sm:p-8 bg-[#FAF4EC]/95 backdrop-blur-md border border-[#D4C5B0] shadow-sm flex flex-col justify-between space-y-5 sm:space-y-6">
            <div>
              <div className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#43501D] mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#C65A24]" />
                <span>THE DAILY RITUAL</span>
              </div>

              <div className="space-y-6">
                {RITUAL_STEPS.map((step) => (
                  <div key={step.step} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-2xl bg-[#F6E9DB] border border-[#D4C5B0] flex items-center justify-center shrink-0">
                      {getStepIcon(step.icon)}
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-serif-luxury text-base sm:text-lg font-medium text-[#242117]">
                        {step.title}
                      </h4>
                      <p className="text-xs sm:text-[13px] text-[#4A4335] leading-relaxed font-normal">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#E5D8C7]">
              <button
                onClick={() => setIsIngredientsOpen(true)}
                className="w-full glow-btn-green text-[#F6E9DB] font-medium text-xs sm:text-sm py-3.5 px-6 rounded-full flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <span>EXPLORE THE BOTANICALS</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
