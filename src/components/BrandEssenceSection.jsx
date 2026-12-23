import React from 'react';
import {
  LotusPillarIcon,
  SeigaihaWavesIcon,
  BotanicalLeafIcon,
  TerracottaHorizonSunTile,
  AsianCloudTile,
} from './BrandMotifs';

/**
 * 01 / BRAND ESSENCE & 07 / PATTERN LANGUAGE SECTION
 * Directly brings MODERN FOLK Brand Guidelines V1.0 into the interactive storefront.
 */
export default function BrandEssenceSection() {
  const pillars = [
    {
      title: 'ANCIENT WISDOM',
      desc: 'Ayurveda, natural health and daily rituals rooted in time-honoured botanical apothecaries.',
      Icon: LotusPillarIcon,
      accent: '#C65A24',
    },
    {
      title: 'ASIAN AESTHETIC',
      desc: 'Japanese & Korean sensibilities of simplicity, quiet restraint, and meridian harmony.',
      Icon: SeigaihaWavesIcon,
      accent: '#2D4A5A',
    },
    {
      title: 'MODERN LIVING',
      desc: 'Functional, sculptural tools thoughtfully designed for everyday stillness and movement.',
      Icon: BotanicalLeafIcon,
      accent: '#43501D',
    },
  ];

  return (
    <section
      id="brand-essence"
      className="py-12 sm:py-20 bg-[#F6E9DB] border-y border-[#E5D8C7] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8 sm:space-y-12">

        {/* Top Row: Brand Guidelines 01 Layout (Statement Left + 3 Pillars Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">

          {/* Left: Brand Essence Editorial Quote */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-5 lg:border-r lg:border-[#D4C5B0] lg:pr-10">
            <div className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#6B6350]">
              01 &nbsp; BRAND ESSENCE
            </div>

            <h2 className="font-serif-luxury text-2xl sm:text-4xl text-[#242117] font-normal leading-[1.2]">
              A contemporary wellness and lifestyle brand at the intersection of Ayurveda &amp; Asian living.
            </h2>

            {/* Signature Colour Spectrum Gradient Bar from Guidelines Panel 05 */}
            <div className="pt-2 space-y-2">
              <div className="h-2.5 w-full max-w-xs rounded-full bg-brand-gradient shadow-inner border border-[#D4C5B0]/60" />
              <div className="flex items-center gap-2 text-[10px] tracking-[0.16em] uppercase text-[#6B6350]">
                <span className="inline-block w-2 h-2 rounded-full bg-[#43501D]" title="Forest #43501D" />
                <span className="inline-block w-2 h-2 rounded-full bg-[#C65A24]" title="Terracotta #C65A24" />
                <span className="inline-block w-2 h-2 rounded-full bg-[#F6E9DB] border border-[#C6B7A2]" title="Sand #F6E9DB" />
                <span className="inline-block w-2 h-2 rounded-full bg-[#A7B08A]" title="Sage #A7B08A" />
                <span className="inline-block w-2 h-2 rounded-full bg-[#2D4A5A]" title="Indigo #2D4A5A" />
                <span className="ml-1">Earth, Herbs &amp; Traditional Craft</span>
              </div>
            </div>
          </div>

          {/* Right: 3 Core Brand Pillars */}
          <div className="lg:col-span-7 space-y-6">
            {pillars.map(({ title, desc, Icon }) => (
              <div
                key={title}
                className="flex items-start gap-4 sm:gap-5 p-4 rounded-2xl bg-[#FAF4EC]/75 border border-[#E5D8C7] hover:border-[#A7B08A] transition-colors"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#F6E9DB] border border-[#D4C5B0] flex items-center justify-center shrink-0">
                  <Icon className="w-7 h-7" color="#43501D" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xs font-bold tracking-[0.18em] uppercase text-[#43501D] font-sans">
                    {title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A4335] leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Bottom Motif Language Bar (Guidelines Panel 07) */}
        <div className="pt-8 border-t border-[#E5D8C7] grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="rounded-2xl bg-[#FAF4EC] border border-[#E5D8C7] p-4 flex flex-col items-center justify-center text-center gap-2 overflow-hidden relative min-h-[104px]">
            <div className="w-full h-14 bg-seigaiha-sand rounded-xl border border-[#E5D8C7]/70" />
            <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#6B6350]">
              Seigaiha Flow
            </span>
          </div>

          <div className="rounded-2xl bg-[#FAF4EC] border border-[#E5D8C7] p-4 flex flex-col items-center justify-center text-center gap-2 min-h-[104px]">
            <BotanicalLeafIcon className="w-10 h-10" color="#43501D" />
            <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#6B6350]">
              Wild Botanicals
            </span>
          </div>

          <div className="rounded-2xl bg-[#FAF4EC] border border-[#E5D8C7] p-4 flex flex-col items-center justify-center text-center gap-2 min-h-[104px]">
            <AsianCloudTile className="h-12 w-24" />
            <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#6B6350]">
              Mindful Stillness
            </span>
          </div>

          <div className="rounded-2xl bg-[#FAF4EC] border border-[#E5D8C7] p-4 flex flex-col items-center justify-center text-center gap-2 min-h-[104px]">
            <TerracottaHorizonSunTile className="h-12 w-24" />
            <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#6B6350]">
              Solar Cured Warmth
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
