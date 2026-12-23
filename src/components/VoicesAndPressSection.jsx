import React from 'react';
import { Star, Check, Sparkles } from 'lucide-react';

export default function VoicesAndPressSection() {
  return (
    <section id="voices-of-the-ritual" className="py-12 sm:py-24 bg-[#F6E9DB] relative border-t border-[#E5D8C7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">

        {/* Top Press Logos Bar */}
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 sm:gap-12 pb-8 sm:pb-16 mb-8 sm:mb-16 border-b border-[#D4C5B0] text-[#242117]">
          <span className="font-serif-luxury text-base sm:text-xl font-bold tracking-widest">
            VOGUE
          </span>
          <span className="text-[#A7B08A] hidden sm:inline">|</span>
          <span className="font-serif-luxury text-lg sm:text-2xl font-bold lowercase tracking-tight">
            goop
          </span>
          <span className="text-[#A7B08A] hidden sm:inline">|</span>
          <span className="font-serif-luxury text-[11px] sm:text-sm font-semibold tracking-[0.18em] uppercase">
            ARCHITECTURAL DIGEST
          </span>
          <span className="text-[#A7B08A] hidden sm:inline">|</span>
          <span className="font-serif-luxury text-[11px] sm:text-sm font-semibold tracking-[0.18em] uppercase">
            WELL+GOOD
          </span>
        </div>

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-16">
          <div className="text-[11px] sm:text-[12px] font-semibold tracking-[0.22em] uppercase text-[#5C5544] mb-2.5 sm:mb-3">
            VOICES OF THE RITUAL
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl text-[#242117] font-normal leading-tight">
            Trusted by Bodyworkers &amp;{' '}
            <span className="relative inline-block">
              Everyday Movers.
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

        {/* 3 Review / Practitioner Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-8 items-stretch">

          {/* Card 1 */}
          <div className="rounded-3xl overflow-hidden relative shadow-sm border border-[#D4C5B0] aspect-[4/3] sm:aspect-[4/5] md:aspect-auto flex flex-col justify-end min-h-[250px]">
            <img
              src="/assets/mora-mori/practitioner.png"
              alt="Elena Vass - Verified Bodywork Practitioner holding MODERN FOLK Meridian Tapper"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="relative z-10 p-5 text-center">
              <span className="bg-[#FAF4EC]/92 backdrop-blur-md border border-[#D4C5B0] text-[#43501D] px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-wider uppercase shadow-md inline-block">
                VERIFIED PRACTITIONER
              </span>
            </div>
          </div>

          {/* Card 2: Featured Review with Terracotta Glow */}
          <div className="rounded-3xl p-6 sm:p-8 flex flex-col justify-between glow-terracotta-box bg-[#FAF4EC] border border-[#C65A24] shadow-lg">
            <div className="space-y-5 text-center">
              <div className="flex items-center justify-center gap-1 text-[#C65A24]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current stroke-none" />
                ))}
              </div>

              <p className="font-serif-luxury text-lg sm:text-xl text-[#242117] leading-relaxed italic font-normal">
                “Five minutes at my desk melts away shoulder tension better than any percussion gun — and the warm mugwort scent resets my focus.”
              </p>

              <p className="text-xs sm:text-[13px] text-[#5C5544] font-normal">
                — Maya R., Creative Director
              </p>
            </div>

            <div className="text-center pt-6">
              <span className="bg-[#F6E9DB] border border-[#D4C5B0] text-[#43501D] px-3.5 py-1 rounded-full text-[11px] font-semibold inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#43501D]" /> Verified Daily User
              </span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="rounded-3xl p-6 sm:p-8 flex flex-col justify-between bg-[#FAF4EC] border border-[#DFCEB9] shadow-sm relative overflow-hidden">
            <div className="space-y-5 text-center">
              <div className="flex items-center justify-center gap-1 text-[#C65A24]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current stroke-none" />
                ))}
              </div>

              <p className="font-serif-luxury text-lg sm:text-xl text-[#242117] leading-relaxed italic font-normal">
                “A timeless meridian tool reimagined with remarkable ergonomic balance. My clients reach for it daily.”
              </p>

              <p className="text-xs sm:text-[13px] text-[#5C5544] font-normal">
                — Dr. Kenji Sato, Acupuncturist
              </p>
            </div>

            <div className="text-center pt-6">
              <span className="bg-[#F6E9DB] border border-[#D4C5B0] text-[#2D4A5A] px-3.5 py-1 rounded-full text-[11px] font-semibold inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#43501D]" /> Verified Health Partner
              </span>
            </div>

            <div className="absolute -bottom-2 -right-2 text-[#A7B08A]/25 pointer-events-none">
              <Sparkles className="w-16 h-16" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
