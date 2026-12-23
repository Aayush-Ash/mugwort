import React, { useState, useRef, useEffect } from 'react';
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
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { RITUAL_VIDEOS } from '../services/bundlesData';
import { useShop } from '../context/ShopContext';

export default function VideoShowcaseSection() {
  const { openCheckoutWithProduct, openVideoModal } = useShop();

  const [activeIndex, setActiveIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('how'); // 'how' | 'why'
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  const videoRef = useRef(null);
  const activeVideo = RITUAL_VIDEOS[activeIndex] || RITUAL_VIDEOS[0];

  // Switch active video cleanly and resume playback
  useEffect(() => {
    setProgress(0);
    const vid = videoRef.current;
    if (!vid) return;

    vid.muted = isMuted;
    vid.currentTime = 0;
    const playPromise = vid.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [activeIndex]);

  const toggleSound = (e) => {
    e.stopPropagation();
    const vid = videoRef.current;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (vid) vid.muted = nextMuted;
  };

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;

    if (vid.paused) {
      vid.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const handleTimeUpdate = () => {
    const vid = videoRef.current;
    if (!vid || !vid.duration) return;
    setProgress((vid.currentTime / vid.duration) * 100);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + RITUAL_VIDEOS.length) % RITUAL_VIDEOS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % RITUAL_VIDEOS.length);
  };

  const shortTabs = [
    { idx: 0, num: '01', label: 'Desk Reset' },
    { idx: 1, num: '02', label: 'Post-Run' },
    { idx: 2, num: '03', label: 'Yoga & Mobility' },
    { idx: 3, num: '04', label: 'Gym Recovery' },
  ];

  return (
    <section
      id="video-showcase"
      className="py-12 sm:py-24 bg-[#FAF4EC] relative overflow-hidden border-t border-[#E5D8C7]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-12">
          <div className="inline-flex items-center gap-2 glass-badge-pill px-3.5 py-1.5 rounded-full text-[10.5px] sm:text-[11px] font-semibold tracking-[0.2em] uppercase text-[#43501D] mb-3.5">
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

          <p className="mt-4 text-sm sm:text-base text-[#4A4335] leading-relaxed font-normal max-w-2xl mx-auto">
            Select a daily routine below to watch how real Modern Folk practitioners release desk tension, soothe tired legs, and deepen mobility.
          </p>
        </div>

        {/* 4 Ritual Switcher Tabs — Clean 2x2 Grid on Mobile, Single Row on Desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5 max-w-4xl mx-auto mb-6 sm:mb-10">
          {shortTabs.map((tab) => {
            const isSelected = activeIndex === tab.idx;
            return (
              <button
                key={tab.idx}
                type="button"
                onClick={() => setActiveIndex(tab.idx)}
                className={`px-3 sm:px-4 py-2.5 sm:py-3 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                  isSelected
                    ? 'bg-[#43501D] border-[#43501D] text-[#F6E9DB] shadow-md'
                    : 'bg-[#FCF8F3] border-[#E5D8C7] text-[#4A4335] hover:border-[#A7B08A] hover:bg-white'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded shrink-0 ${
                      isSelected
                        ? 'bg-[#C65A24] text-[#FAF4EC]'
                        : 'bg-[#F6E9DB] text-[#43501D]'
                    }`}
                  >
                    {tab.num}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold truncate">
                    {tab.label}
                  </span>
                </div>
                <span
                  className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                    isSelected ? 'bg-[#A7B08A]' : 'bg-transparent'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Split Editorial Player Container */}
        <div className="bg-[#F6E9DB] border border-[#D4C5B0] rounded-[28px] sm:rounded-[36px] p-4 sm:p-8 lg:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">

            {/* LEFT COLUMN: Clean Unobstructed 9:16 Video Frame + Minimal Controls Below */}
            <div className="lg:col-span-5 flex flex-col items-center">

              <div className="w-full max-w-[265px] sm:max-w-[300px] mx-auto">
                {/* Video Viewport (True 9:16 aspect, zero bottom text collisions) */}
                <div
                  className="glass-video-wrapper aspect-[9/16] relative rounded-2xl overflow-hidden cursor-pointer bg-[#222911]"
                  onClick={togglePlay}
                >
                  <video
                    key={activeVideo.videoSrc}
                    ref={videoRef}
                    src={`${activeVideo.videoSrc}#t=0.1`}
                    playsInline
                    autoPlay
                    loop
                    muted={isMuted}
                    preload="metadata"
                    onTimeUpdate={handleTimeUpdate}
                    className="w-full h-full object-cover"
                  />

                  {/* Minimal Top-Right Controls ONLY */}
                  <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={toggleSound}
                      aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                      className={`glass-control-btn w-8 h-8 rounded-full flex items-center justify-center cursor-pointer ${
                        !isMuted ? 'ring-2 ring-[#A7B08A] bg-[#43501D]/90' : ''
                      }`}
                    >
                      {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 animate-pulse" />}
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        togglePlay();
                      }}
                      aria-label={isPlaying ? 'Pause video' : 'Play video'}
                      className="glass-control-btn w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
                    >
                      {isPlaying ? (
                        <Pause className="w-3.5 h-3.5" />
                      ) : (
                        <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openVideoModal(activeIndex);
                      }}
                      aria-label="Open full screen video guide"
                      className="glass-control-btn w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Center Pause Overlay */}
                  {!isPlaying && (
                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#242117]/30 backdrop-blur-[2px]">
                      <div className="w-14 h-14 rounded-full bg-[#F6E9DB]/35 backdrop-blur-md border border-[#F6E9DB]/80 flex items-center justify-center text-white shadow-2xl">
                        <Play className="w-6 h-6 fill-current ml-1" />
                      </div>
                    </div>
                  )}

                  {/* Hairline Scrubber Progress Bar at Bottom Edge */}
                  <div className="absolute bottom-0 inset-x-0 h-1 bg-white/25 z-30">
                    <div
                      className="h-full bg-[#C65A24] transition-all duration-150"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                {/* Prev / Sound Hint / Next Bar BELOW Video Frame */}
                <div className="mt-3 flex items-center justify-between gap-2 px-1">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="w-9 h-9 rounded-full bg-[#FAF4EC] border border-[#D4C5B0] hover:border-[#43501D] text-[#43501D] flex items-center justify-center cursor-pointer transition-colors"
                    aria-label="Previous video"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <div className="text-center">
                    <span className="text-[11px] font-mono font-bold text-[#43501D] block">
                      {activeVideo.number} / 0{RITUAL_VIDEOS.length}
                    </span>
                    <button
                      type="button"
                      onClick={toggleSound}
                      className="text-[10.5px] font-medium text-[#5C5544] hover:text-[#C65A24] cursor-pointer underline underline-offset-2"
                    >
                      {isMuted ? 'Tap to unmute audio' : 'Audio on — tap to mute'}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="w-9 h-9 rounded-full bg-[#FAF4EC] border border-[#D4C5B0] hover:border-[#43501D] text-[#43501D] flex items-center justify-center cursor-pointer transition-colors"
                    aria-label="Next video"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>

            {/* RIGHT COLUMN: Editorial Instructions, Acupoint & Product Pairing */}
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">

              {/* Category + Acupoint Pills */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-[#43501D] text-[#F6E9DB] px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-bold tracking-[0.16em] uppercase">
                  {activeVideo.number} / {activeVideo.category}
                </span>
                <span className="inline-flex items-center gap-1.5 bg-[#FAF4EC] border border-[#D4C5B0] text-[#2D4A5A] px-3 py-1 rounded-full text-[10.5px] sm:text-xs font-semibold">
                  <Target className="w-3.5 h-3.5 text-[#C65A24]" />
                  <span>{activeVideo.acupoint}</span>
                </span>
              </div>

              {/* Active Ritual Headline */}
              <div>
                <h3 className="font-serif-luxury text-2xl sm:text-4xl text-[#242117] font-normal leading-tight">
                  {activeVideo.title}
                </h3>
              </div>

              {/* HOW TO USE vs WHY THIS WORKS Switcher */}
              <div className="p-1.5 rounded-full bg-[#FAF4EC] border border-[#D4C5B0] inline-flex w-full sm:w-auto items-center gap-1">
                <button
                  type="button"
                  onClick={() => setActiveTab('how')}
                  className={`flex-1 sm:flex-initial px-4 sm:px-6 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    activeTab === 'how'
                      ? 'bg-[#43501D] text-[#F6E9DB] shadow-sm'
                      : 'text-[#5C5544] hover:text-[#242117]'
                  }`}
                >
                  <Activity className="w-3.5 h-3.5" />
                  <span>HOW TO PRACTICE</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('why')}
                  className={`flex-1 sm:flex-initial px-4 sm:px-6 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    activeTab === 'why'
                      ? 'bg-[#43501D] text-[#F6E9DB] shadow-sm'
                      : 'text-[#5C5544] hover:text-[#242117]'
                  }`}
                >
                  <Leaf className="w-3.5 h-3.5" />
                  <span>WHY THIS WORKS</span>
                </button>
              </div>

              {/* Content Panel */}
              <div className="bg-[#FAF4EC] border border-[#E5D8C7] rounded-2xl sm:rounded-3xl p-4 sm:p-6 space-y-4">
                {activeTab === 'how' ? (
                  <>
                    <div className="flex items-center justify-between text-[11px] font-bold tracking-wider uppercase text-[#5C5544] pb-2.5 border-b border-[#E5D8C7]">
                      <span>{activeVideo.howHeadline}</span>
                      <span className="inline-flex items-center gap-1 text-[#43501D]">
                        <Clock className="w-3.5 h-3.5 text-[#C65A24]" />
                        {activeVideo.runtime} Guided
                      </span>
                    </div>

                    <div className="space-y-3">
                      {activeVideo.howSteps.map((step) => (
                        <div
                          key={step.step}
                          className="flex items-start gap-3 p-3 rounded-2xl bg-white/85 border border-[#E5D8C7]"
                        >
                          <span className="w-6 h-6 rounded-full bg-[#43501D] text-[#F6E9DB] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                            {step.step}
                          </span>
                          <div className="text-xs sm:text-sm text-[#4A4335] leading-relaxed">
                            <strong className="text-[#242117] mr-1">{step.title}:</strong>
                            <span>{step.desc}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center justify-between text-[11px] font-bold tracking-wider uppercase text-[#5C5544] pb-2.5 border-b border-[#E5D8C7]">
                      <span>{activeVideo.whyHeadline}</span>
                      <span className="inline-flex items-center gap-1 text-[#C65A24]">
                        <Flame className="w-3.5 h-3.5" />
                        Aged Mugwort
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#4A4335] leading-relaxed">
                      {activeVideo.whyText}
                    </p>

                    <div className="space-y-2 pt-1">
                      {activeVideo.whyHighlights.map((hl, hIdx) => (
                        <div key={hIdx} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#242117]">
                          <CheckCircle2 className="w-4 h-4 text-[#43501D] shrink-0" />
                          <span className="font-medium text-[#4A4335]">{hl}</span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Action CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openCheckoutWithProduct(activeVideo.targetProductId)}
                  className="glow-btn-green text-[#F6E9DB] text-xs sm:text-sm font-medium py-3.5 px-6 rounded-full flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <span>Claim {activeVideo.targetProduct}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => openVideoModal(activeIndex)}
                  className="bg-[#FAF4EC] hover:bg-white text-[#2D4A5A] border border-[#D4C5B0] text-xs sm:text-sm font-semibold py-3.5 px-5 rounded-full flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-[#C65A24]" />
                  <span>Fullscreen Guided Modal</span>
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
