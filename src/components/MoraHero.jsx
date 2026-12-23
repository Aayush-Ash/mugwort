import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import {
  LotusPillarIcon,
  SeigaihaWavesIcon,
  BotanicalLeafIcon,
  MortarPestleIcon,
} from './BrandMotifs';

export default function MoraHero() {
  const { setIsRitualVideoOpen, openVideoModal } = useShop();

  const scrollToRituals = () => {
    const el = document.getElementById('curated-rituals');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-[#FAF4EC] text-[#242117] pt-5 sm:pt-14 pb-0">

      {/* Delicate Seigaiha Texture Wash in Upper Corner */}
      <div className="pointer-events-none absolute top-0 right-0 w-[300px] sm:w-[480px] h-[240px] sm:h-[360px] bg-seigaiha-sand opacity-60 [mask-image:radial-gradient(ellipse_at_top_right,black_30%,transparent_75%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">

        {/* Main Hero Content & Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">

          {/* Left Column: Editorial Typography & CTAs */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-6 lg:space-y-7 z-10 py-2 sm:py-8">

            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#F6E9DB] border border-[#DFCEB9] text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] sm:tracking-[0.2em] uppercase text-[#43501D]">
              <span className="w-2 h-2 rounded-full bg-[#C65A24] shrink-0" />
              <span>AYURVEDA MEETS ASIAN LIVING</span>
            </div>

            {/* Headline with Terracotta brush underline */}
            <h1 className="font-serif-luxury text-[34px] sm:text-5xl md:text-6xl text-[#242117] font-normal leading-[1.13]">
              Wellness tools for{' '}
              <br className="hidden sm:inline" />
              ritual, balance &amp;{' '}
              <span className="relative inline-block">
                everyday life.
                <svg
                  className="absolute left-0 -bottom-2 w-full h-2.5 sm:h-3 text-[#C65A24] overflow-visible"
                  viewBox="0 0 260 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3 9C68 2.5 185 2 257 8"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeOpacity="0.88"
                  />
                </svg>
              </span>
            </h1>

            {/* Brand Essence Subtitle */}
            <p className="text-[13.5px] sm:text-base text-[#4A4335] leading-relaxed max-w-xl font-normal">
              Rooted in Ayurvedic botanical craft and shaped by Japanese &amp; Korean sensibilities of simplicity. Daily meridian tapping with slow-cured wild mugwort eases muscular tension, restores flow, and brings grounded calm to modern routines.
            </p>

            {/* Rest · Digest Tension · Restore rhythm strip */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 text-[10.5px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.22em] font-semibold text-[#6B6350]">
              <span className="text-[#43501D]">Rest</span>
              <span className="w-1 h-1 rounded-full bg-[#C65A24]" />
              <span className="text-[#43501D]">Digest Tension</span>
              <span className="w-1 h-1 rounded-full bg-[#C65A24]" />
              <span className="text-[#43501D]">Restore</span>
            </div>

            {/* CTA Buttons */}
            <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-6">
              <button
                onClick={scrollToRituals}
                className="glow-btn-green text-[#F6E9DB] font-medium text-xs sm:text-sm px-6 sm:px-8 py-3.5 rounded-full flex items-center justify-center gap-2 cursor-pointer transition-all tracking-wide w-full sm:w-auto"
              >
                <span>SHOP HERBAL RITUALS</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  if (openVideoModal) openVideoModal(0);
                  else setIsRitualVideoOpen(true);
                }}
                className="text-xs sm:text-sm font-semibold text-[#2D4A5A] hover:text-[#C65A24] transition-colors flex items-center justify-center sm:justify-start gap-2 underline underline-offset-4 cursor-pointer py-1.5 sm:py-0"
              >
                <span>Watch the 15s Ritual</span>
                <span className="w-6 h-6 rounded-full bg-[#F6E9DB] border border-[#D4C5B0] flex items-center justify-center">
                  <Play className="w-3 h-3 fill-current text-[#C65A24] ml-0.5" />
                </span>
              </button>
            </div>

          </div>

          {/* Right Column: Oil-Free Clean Hero Photo + Responsive Hotspots */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center">

            <div className="relative w-full max-w-lg lg:max-w-none rounded-2xl sm:rounded-3xl overflow-hidden shadow-md border border-[#E5D8C7] bg-[#F6E9DB] group">
              <img
                src="/assets/mora-mori/hero_product_clean.jpg"
                alt="MODERN FOLK Handcrafted Aged Mugwort Herbal Meridian Tappers on Warm Sand Limestone"
                className="w-full h-auto object-cover transform hover:scale-[1.01] transition-transform duration-700"
              />

              {/* Mobile-only clean pulse dots (zero text collisions on small screens) */}
              <div className="sm:hidden absolute top-[35%] left-[31%] -translate-x-1/2 -translate-y-1/2 z-20">
                <span className="block w-3 h-3 rounded-full bg-[#F6E9DB] border-2 border-[#43501D] shadow-sm" />
                <span className="absolute inset-0 -m-1 rounded-full bg-[#43501D]/35 animate-ping" />
              </div>
              <div className="sm:hidden absolute top-[31%] left-[49%] -translate-x-1/2 -translate-y-1/2 z-20">
                <span className="block w-3 h-3 rounded-full bg-[#F6E9DB] border-2 border-[#C65A24] shadow-sm" />
                <span className="absolute inset-0 -m-1 rounded-full bg-[#C65A24]/35 animate-ping" />
              </div>
              <div className="sm:hidden absolute top-[61%] left-[67%] -translate-x-1/2 -translate-y-1/2 z-20">
                <span className="block w-3 h-3 rounded-full bg-[#F6E9DB] border-2 border-[#2D4A5A] shadow-sm" />
              </div>

              {/* Desktop Hotspot 1: AGED MUGWORT (Forest Olive tapper head) */}
              <div className="hidden sm:flex absolute top-[32%] left-[5%] z-20 items-center">
                <div className="bg-[#FAF4EC]/94 backdrop-blur-md border border-[#A7B08A] text-[#242117] px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase shadow-md flex items-center gap-1.5 whitespace-nowrap">
                  <span>AGED MUGWORT</span>
                </div>
                <div className="relative flex items-center justify-center ml-2">
                  <span className="w-3 h-3 rounded-full bg-[#F6E9DB] border-2 border-[#43501D] shadow-sm" />
                  <span className="absolute w-5 h-5 rounded-full bg-[#43501D]/35 animate-ping" />
                </div>
              </div>

              {/* Desktop Hotspot 2: AYURVEDIC INFUSION (Deep Plum tapper head) */}
              <div className="hidden sm:flex absolute top-[26%] right-[12%] z-20 items-center flex-row-reverse">
                <div className="bg-[#FAF4EC]/94 backdrop-blur-md border border-[#D4C5B0] text-[#242117] px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase shadow-md flex items-center gap-1.5 whitespace-nowrap">
                  <span>AYURVEDIC INFUSION</span>
                </div>
                <div className="relative flex items-center justify-center mr-2">
                  <span className="w-3 h-3 rounded-full bg-[#F6E9DB] border-2 border-[#C65A24] shadow-sm" />
                  <span className="absolute w-5 h-5 rounded-full bg-[#C65A24]/35 animate-ping" />
                </div>
              </div>

              {/* Desktop Hotspot 3: FLEXIBLE BAMBOO (Handle shaft) */}
              <div className="hidden sm:flex absolute top-[57%] right-[10%] z-20 items-center flex-row-reverse">
                <div className="bg-[#FAF4EC]/94 backdrop-blur-md border border-[#D4C5B0] text-[#242117] px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase shadow-md flex items-center gap-1.5 whitespace-nowrap">
                  <span>FLEXIBLE BAMBOO</span>
                </div>
                <div className="relative flex items-center justify-center mr-2">
                  <span className="w-3 h-3 rounded-full bg-[#F6E9DB] border-2 border-[#2D4A5A] shadow-sm" />
                </div>
              </div>
            </div>

            {/* Clean Mobile-Only Spec Pills Below Image (Zero overlap on image) */}
            <div className="w-full sm:hidden mt-3 flex flex-wrap items-center justify-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F6E9DB] border border-[#D4C5B0] text-[10px] font-semibold tracking-wider uppercase text-[#242117]">
                <span className="w-2 h-2 rounded-full bg-[#43501D]" />
                Aged Mugwort
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F6E9DB] border border-[#D4C5B0] text-[10px] font-semibold tracking-wider uppercase text-[#242117]">
                <span className="w-2 h-2 rounded-full bg-[#C65A24]" />
                Ayurvedic Infusion
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F6E9DB] border border-[#D4C5B0] text-[10px] font-semibold tracking-wider uppercase text-[#242117]">
                <span className="w-2 h-2 rounded-full bg-[#2D4A5A]" />
                Flexible Bamboo
              </span>
            </div>

          </div>

        </div>

      </div>

      {/* Hero Bottom Feature Strip — Reversed Forest Green (#43501D) Band */}
      <div className="mt-8 sm:mt-12 bg-[#43501D] text-[#F6E9DB] border-t border-[#333D15] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 sm:py-5 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-3 sm:gap-4 text-[11.5px] sm:text-[13px] font-normal">

            <div className="flex items-center gap-2 justify-start border-r border-[#A7B08A]/25 pr-2">
              <LotusPillarIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" color="#A7B08A" />
              <span className="text-[#F6E9DB] leading-tight">Ayurveda &amp; wisdom</span>
            </div>

            <div className="flex items-center gap-2 justify-start md:border-r md:border-[#A7B08A]/25 md:pr-2">
              <SeigaihaWavesIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" color="#A7B08A" />
              <span className="text-[#F6E9DB] leading-tight">Asian balance &amp; calm</span>
            </div>

            <div className="flex items-center gap-2 justify-start border-r border-[#A7B08A]/25 pr-2">
              <BotanicalLeafIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" color="#A7B08A" />
              <span className="text-[#F6E9DB] leading-tight">Cured mugwort core</span>
            </div>

            <div className="flex items-center gap-2 justify-start">
              <MortarPestleIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" color="#A7B08A" />
              <span className="text-[#F6E9DB] leading-tight">Built for daily life</span>
            </div>

          </div>
        </div>
      </div>

    </section>
  );
}
