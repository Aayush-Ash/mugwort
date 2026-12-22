import React, { useState, useRef } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Leaf,
  Activity,
  Flame,
  Clock,
  Target,
  ChevronRight,
} from 'lucide-react';
import { RITUAL_VIDEOS } from '../services/bundlesData';
import { useShop } from '../context/ShopContext';

export default function VideoShowcaseSection() {
  const { openCheckoutWithProduct, openVideoModal } = useShop();

  const [activeTabs, setActiveTabs] = useState({ 0: 'how', 1: 'how', 2: 'how', 3: 'how' });
  const [mutedStates, setMutedStates] = useState([true, true, true, true]);
  const [playingStates, setPlayingStates] = useState([true, true, true, true]);
  const [progresses, setProgresses] = useState([0, 0, 0, 0]);
  const videoRefs = useRef([]);
  const [activeFilter, setActiveFilter] = useState('all');

  const setTabForCard = (cardIdx, tab) => {
    setActiveTabs((prev) => ({ ...prev, [cardIdx]: tab }));
  };

  const toggleSound = (idx, e) => {
    e.stopPropagation();
    setMutedStates((prev) => {
      const next = [...prev];
      const willBeUnmuted = prev[idx];
      if (willBeUnmuted) {
        const updated = next.map((_, i) => i !== idx);
        videoRefs.current.forEach((vid, i) => {
          if (vid) vid.muted = i !== idx;
        });
        return updated;
      } else {
        next[idx] = true;
        if (videoRefs.current[idx]) videoRefs.current[idx].muted = true;
        return next;
      }
    });
  };

  const togglePlay = (idx, e) => {
    if (e) e.stopPropagation();
    const vid = videoRefs.current[idx];
    if (!vid) return;

    if (vid.paused) {
      vid.play();
      setPlayingStates((prev) => {
        const next = [...prev];
        next[idx] = true;
        return next;
      });
    } else {
      vid.pause();
      setPlayingStates((prev) => {
        const next = [...prev];
        next[idx] = false;
        return next;
      });
    }
  };

  const handleTimeUpdate = (idx) => {
    const vid = videoRefs.current[idx];
    if (!vid || !vid.duration) return;
    const pct = (vid.currentTime / vid.duration) * 100;
    setProgresses((prev) => {
      const next = [...prev];
      next[idx] = pct;
      return next;
    });
  };

  return (
    <section id="video-showcase" className="py-16 sm:py-24 bg-[#FAF4EC] relative overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-b from-[#F6E9DB]/60 via-[#A7B08A]/10 to-transparent blur-3xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 glass-badge-pill px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.24em] uppercase text-[#43501D] mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#C65A24]" />
            <span>HOW &amp; WHY WE PRACTICE THIS</span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl text-[#242117] font-normal leading-[1.15]">
            The Daily Ritual{' '}
            <span className="relative inline-block">
              in Motion.
              <svg
                className="absolute left-0 -bottom-2.5 w-full h-3 text-[#C65A24] overflow-visible"
                viewBox="0 0 240 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2 9.5C65 2 175 1.5 238 8"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeOpacity="0.85"
                />
              </svg>
            </span>
          </h2>

          <p className="mt-5 text-sm sm:text-base text-[#4A4335] leading-relaxed font-normal max-w-2xl mx-auto">
            See how Modern Folk practitioners dissolve desk stiffness, support post-run leg recovery, deepen yoga mobility, and release muscle tension with cured Artemisia Argyi.
          </p>

          {/* Filter Pills */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {[
              { id: 'all', label: 'All 4 Rituals' },
              { id: 'desk', label: '01 / Desk Reset' },
              { id: 'runner', label: '02 / Post-Run' },
              { id: 'yoga', label: '03 / Yoga & Mobility' },
              { id: 'gym', label: '04 / Strength Recovery' },
            ].map((pill) => (
              <button
                key={pill.id}
                onClick={() => setActiveFilter(pill.id)}
                className={`text-xs px-4 py-1.5 rounded-full cursor-pointer transition-all ${
                  activeFilter === pill.id
                    ? 'bg-[#43501D] text-[#F6E9DB] shadow-md font-medium'
                    : 'glass-badge-pill text-[#5C5544] hover:text-[#43501D]'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4-Column Video Showcase Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-stretch">
          {RITUAL_VIDEOS.map((item, idx) => {
            const isDimmed =
              activeFilter !== 'all' &&
              ((activeFilter === 'desk' && idx !== 0) ||
                (activeFilter === 'runner' && idx !== 1) ||
                (activeFilter === 'yoga' && idx !== 2) ||
                (activeFilter === 'gym' && idx !== 3));

            const isHowActive = activeTabs[idx] === 'how';

            return (
              <div
                key={item.id}
                className={`glass-card-border rounded-[32px] p-4 sm:p-5 flex flex-col justify-between transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl relative overflow-hidden group ${
                  isDimmed ? 'opacity-40 scale-[0.98]' : 'opacity-100'
                }`}
              >
                <div>
                  <div
                    className="glass-video-wrapper aspect-[9/16] relative overflow-hidden rounded-2xl cursor-pointer group/video"
                    onClick={() => togglePlay(idx)}
                  >
                    <video
                      ref={(el) => (videoRefs.current[idx] = el)}
                      src={item.videoSrc}
                      poster={item.poster}
                      playsInline
                      autoPlay
                      loop
                      muted={mutedStates[idx]}
                      onTimeUpdate={() => handleTimeUpdate(idx)}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover/video:scale-[1.02]"
                    />

                    <div className="absolute top-3 inset-x-3 z-20 flex items-center justify-between pointer-events-none">
                      <div className="glass-badge-dark text-[11px] font-semibold tracking-wider uppercase text-[#F6E9DB] px-3 py-1.5 rounded-full flex items-center gap-2 pointer-events-auto shadow-md">
                        <span className="w-2 h-2 rounded-full bg-[#C65A24] animate-pulse" />
                        <span>{item.number} / {item.category.split('&')[0].trim()}</span>
                      </div>

                      <div className="flex items-center gap-1.5 pointer-events-auto">
                        <button
                          onClick={(e) => toggleSound(idx, e)}
                          title={mutedStates[idx] ? 'Click to Unmute' : 'Click to Mute'}
                          className={`glass-control-btn w-8 h-8 rounded-full flex items-center justify-center cursor-pointer ${
                            !mutedStates[idx] ? 'ring-2 ring-[#A7B08A] bg-[#43501D]/90' : ''
                          }`}
                        >
                          {mutedStates[idx] ? (
                            <VolumeX className="w-3.5 h-3.5" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5 animate-pulse" />
                          )}
                        </button>

                        <button
                          onClick={(e) => togglePlay(idx, e)}
                          title={playingStates[idx] ? 'Pause' : 'Play'}
                          className="glass-control-btn w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
                        >
                          {playingStates[idx] ? (
                            <Pause className="w-3.5 h-3.5" />
                          ) : (
                            <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                          )}
                        </button>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            openVideoModal(idx);
                          }}
                          title="Open in HD Ritual Guide"
                          className="glass-control-btn w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {!playingStates[idx] && (
                      <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#242117]/35 backdrop-blur-[2px]">
                        <div className="w-14 h-14 rounded-full bg-[#F6E9DB]/30 backdrop-blur-md border border-[#F6E9DB]/70 flex items-center justify-center text-white shadow-2xl scale-110">
                          <Play className="w-6 h-6 fill-current ml-1" />
                        </div>
                      </div>
                    )}

                    <div className="absolute bottom-0 inset-x-0 z-20 bg-gradient-to-t from-[#222911]/95 via-[#222911]/45 to-transparent p-4 pt-10 pointer-events-none">
                      <div className="inline-flex items-center gap-1.5 glass-badge-dark px-2.5 py-0.5 rounded-full text-[10px] font-medium tracking-wide text-[#F6E9DB] mb-1.5 border border-white/20">
                        <Target className="w-3 h-3 text-[#C65A24]" />
                        <span>{item.acupoint}</span>
                      </div>

                      <h3 className="font-serif-luxury text-xl sm:text-2xl text-[#F6E9DB] font-normal leading-snug drop-shadow-sm">
                        {item.title}
                      </h3>
                    </div>

                    <div className="absolute bottom-0 inset-x-0 h-1 bg-white/20 z-30">
                      <div
                        className="h-full bg-[#C65A24] transition-all duration-150 rounded-r-full"
                        style={{ width: `${progresses[idx]}%` }}
                      />
                    </div>
                  </div>

                  {/* HOW vs WHY Toggle */}
                  <div className="mt-4 p-1 rounded-2xl bg-[#F6E9DB] border border-[#E5D8C7] flex items-center gap-1">
                    <button
                      onClick={() => setTabForCard(idx, 'how')}
                      className={`flex-1 text-xs py-2 px-3 rounded-xl cursor-pointer transition-all flex items-center justify-center gap-1.5 ${
                        isHowActive
                          ? 'glass-tab-active text-[#242117] font-semibold'
                          : 'text-[#6B6350] hover:text-[#43501D] font-medium'
                      }`}
                    >
                      <Activity className={`w-3.5 h-3.5 ${isHowActive ? 'text-[#43501D]' : 'text-[#8D836D]'}`} />
                      <span>HOW TO USE</span>
                    </button>

                    <button
                      onClick={() => setTabForCard(idx, 'why')}
                      className={`flex-1 text-xs py-2 px-3 rounded-xl cursor-pointer transition-all flex items-center justify-center gap-1.5 ${
                        !isHowActive
                          ? 'glass-tab-active text-[#242117] font-semibold'
                          : 'text-[#6B6350] hover:text-[#43501D] font-medium'
                      }`}
                    >
                      <Leaf className={`w-3.5 h-3.5 ${!isHowActive ? 'text-[#43501D]' : 'text-[#8D836D]'}`} />
                      <span>WHY THIS WORKS</span>
                    </button>
                  </div>

                  {/* Tab Drawer */}
                  <div className="mt-3.5 min-h-[175px]">
                    {isHowActive ? (
                      <div className="space-y-2.5 animate-fadeIn">
                        <div className="flex items-center justify-between text-[11px] text-[#5C5544] font-semibold tracking-wider uppercase pb-1 border-b border-[#E5D8C7]">
                          <span>{item.howHeadline}</span>
                          <span className="flex items-center gap-1 text-[#43501D]">
                            <Clock className="w-3 h-3" />
                            {item.runtime}
                          </span>
                        </div>

                        <div className="space-y-2 pt-1">
                          {item.howSteps.map((step, sIdx) => (
                            <div key={sIdx} className="flex items-start gap-2.5 text-xs text-[#4A4335]">
                              <span className="w-5 h-5 rounded-full bg-[#F6E9DB] border border-[#D4C5B0] font-semibold text-[10px] text-[#43501D] flex items-center justify-center shrink-0 mt-0.5">
                                {step.step}
                              </span>
                              <div>
                                <span className="font-semibold text-[#242117] mr-1">{step.title}:</span>
                                <span className="text-[#4A4335] leading-relaxed">{step.desc}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2.5 animate-fadeIn">
                        <div className="flex items-center justify-between text-[11px] text-[#5C5544] font-semibold tracking-wider uppercase pb-1 border-b border-[#E5D8C7]">
                          <span>{item.whyHeadline}</span>
                          <span className="flex items-center gap-1 text-[#C65A24]">
                            <Flame className="w-3 h-3" />
                            Aged Mugwort
                          </span>
                        </div>

                        <p className="text-xs text-[#4A4335] leading-relaxed pt-1">
                          {item.whyText}
                        </p>

                        <div className="space-y-1.5 pt-1">
                          {item.whyHighlights.map((hl, hIdx) => (
                            <div key={hIdx} className="flex items-center gap-2 text-xs text-[#242117]">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#43501D] shrink-0" />
                              <span className="font-medium text-[#4A4335]">{hl}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Footer */}
                <div className="mt-5 pt-4 border-t border-[#E5D8C7] space-y-2.5">
                  <button
                    onClick={() => openCheckoutWithProduct(item.targetProductId)}
                    className="glow-btn-green w-full text-[#F6E9DB] text-xs sm:text-[13px] font-medium py-3 px-4 rounded-full flex items-center justify-center gap-2 cursor-pointer shadow-md"
                  >
                    <span>Claim {item.targetProduct}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => openVideoModal(idx)}
                    className="w-full text-center text-[11px] text-[#5C5544] hover:text-[#43501D] flex items-center justify-center gap-1 cursor-pointer transition-colors"
                  >
                    <span>Watch Full 15s Guided Ritual</span>
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Practice Callout Banner */}
        <div className="mt-12 glass-card-border rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 bg-[#F6E9DB]/70">
          <div className="space-y-1.5 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-xs font-semibold tracking-wider uppercase text-[#43501D]">
              <Leaf className="w-4 h-4 text-[#C65A24]" />
              <span>AYURVEDIC CRAFTSMANSHIP MEETS ASIAN STILLNESS</span>
            </div>
            <h4 className="font-serif-luxury text-xl sm:text-2xl text-[#242117] font-normal">
              Why 5-Year Slow-Cured Herbal Percussion Beats Harsh Electric Massage Guns
            </h4>
            <p className="text-xs sm:text-sm text-[#4A4335] max-w-2xl leading-relaxed">
              Mechanical motors shock surface nerves and trigger involuntary guarding. Rhythmic bamboo spring recoil paired with warmed mugwort cushions relaxes deep fascia without discomfort.
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <button
              onClick={() => openVideoModal(0)}
              className="w-full sm:w-auto glass-badge-pill text-[#242117] hover:bg-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-full border border-[#D4C5B0] cursor-pointer shadow-sm flex items-center justify-center gap-2"
            >
              <Play className="w-3.5 h-3.5 fill-current text-[#C65A24]" />
              <span>Watch Interactive Guide</span>
            </button>

            <button
              onClick={() => {
                const el = document.getElementById('curated-rituals');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full sm:w-auto glow-btn-green text-[#F6E9DB] text-xs sm:text-sm font-medium px-6 py-3 rounded-full cursor-pointer shadow-md flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span>Explore The Sets</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
