import React from 'react';
import { Laptop, Bike, Dumbbell, Activity } from 'lucide-react';
import { DAILY_PRACTICES } from '../services/bundlesData';

export default function DailyPracticeSection() {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Laptop': return <Laptop className="w-5 h-5 stroke-[1.8] text-[#F6E9DB]" />;
      case 'Bike': return <Bike className="w-5 h-5 stroke-[1.8] text-[#F6E9DB]" />;
      case 'Dumbbell': return <Dumbbell className="w-5 h-5 stroke-[1.8] text-[#F6E9DB]" />;
      default: return <Activity className="w-5 h-5 stroke-[1.8] text-[#F6E9DB]" />;
    }
  };

  return (
    <section id="daily-practice" className="py-12 sm:py-24 bg-[#FAF4EC] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-16">
          <div className="text-[11px] sm:text-[12px] font-semibold tracking-[0.22em] uppercase text-[#5C5544] mb-2.5 sm:mb-3">
            MODERN LIVING IN PRACTICE
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl text-[#242117] font-normal leading-tight">
            One Ritual.{' '}
            <span className="relative inline-block">
              Many Ways to Use.
              <svg
                className="absolute left-0 -bottom-2.5 w-full h-3 text-[#C65A24] overflow-visible"
                viewBox="0 0 240 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2 9C60 2 170 2 238 8"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeOpacity="0.85"
                />
              </svg>
            </span>
          </h2>
        </div>

        {/* 2x2 Grid on Mobile, 4-Column Row on Desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {DAILY_PRACTICES.map((item) => (
            <div
              key={item.id}
              className="group relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 bg-[#43501D] aspect-[3/4] flex flex-col justify-end border border-[#D4C5B0]"
            >
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#222911]/95 via-[#222911]/35 to-transparent pointer-events-none" />

              <div className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 z-10">
                <span className="bg-[#2D4A5A]/85 backdrop-blur-sm px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-[9px] sm:text-[10px] font-semibold tracking-wider uppercase text-[#F6E9DB]">
                  {item.tag}
                </span>
              </div>

              <div className="relative z-10 p-3 sm:p-5 space-y-1 sm:space-y-2 text-[#F6E9DB]">
                <div className="flex items-center gap-1.5 sm:gap-2.5">
                  <div className="hidden sm:block p-1.5 rounded-lg bg-[#43501D]/70 backdrop-blur-md border border-[#A7B08A]/40">
                    {getIcon(item.icon)}
                  </div>
                  <h3 className="font-serif-luxury text-base sm:text-2xl font-normal text-[#F6E9DB] leading-tight">
                    {item.title}
                  </h3>
                </div>

                <p className="text-[11px] sm:text-[13px] text-[#F6E9DB]/85 leading-snug sm:leading-relaxed font-normal line-clamp-2 sm:line-clamp-none">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
