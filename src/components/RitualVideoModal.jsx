import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Sparkles,
  CheckCircle2,
  Leaf,
  ArrowRight,
  Activity,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { RITUAL_VIDEOS } from '../services/bundlesData';

export default function RitualVideoModal() {
  const {
    isRitualVideoOpen,
    setIsRitualVideoOpen,
    openCheckoutWithProduct,
    activeVideoIndex = 0,
    setActiveVideoIndex,
  } = useShop();

  const [currentIdx, setCurrentIdx] = useState(activeVideoIndex);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(10);
  const videoRef = useRef(null);

  useEffect(() => {
    if (isRitualVideoOpen) {
      setCurrentIdx(activeVideoIndex || 0);
      setIsPlaying(true);
      setIsMuted(false);
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
        videoRef.current.play().catch(() => {
          setIsMuted(true);
          if (videoRef.current) videoRef.current.muted = true;
          videoRef.current.play().catch(() => {});
        });
      }
    }
  }, [isRitualVideoOpen, activeVideoIndex]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  }, [currentIdx]);

  if (!isRitualVideoOpen) return null;

  const currentVideo = RITUAL_VIDEOS[currentIdx] || RITUAL_VIDEOS[0];

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const cur = videoRef.current.currentTime;
    const dur = videoRef.current.duration || 10;
    setCurrentTime(cur);
    setDuration(dur);
    setProgress((cur / dur) * 100);
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const next = !isMuted;
    videoRef.current.muted = next;
    setIsMuted(next);
  };

  const restartVideo = () => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = 0;
    videoRef.current.play();
    setIsPlaying(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#222911]/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl glass-card-border bg-[#FAF4EC]/95 rounded-[32px] shadow-2xl p-5 sm:p-7 overflow-hidden my-auto border-2 border-[#D4C5B0]">

        <button
          onClick={() => {
            setIsRitualVideoOpen(false);
            if (videoRef.current) videoRef.current.pause();
          }}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F6E9DB] hover:bg-[#EFE0CF] text-[#43501D] flex items-center justify-center cursor-pointer transition-colors z-30 shadow-sm"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center space-y-1 mb-5">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.24em] uppercase text-[#43501D]">
            <Sparkles className="w-3 h-3 text-[#C65A24]" />
            <span>MODERN FOLK GUIDED MERIDIAN PRACTICE</span>
          </div>
          <h3 className="font-serif-luxury text-2xl sm:text-3xl text-[#242117] font-normal">
            {currentVideo.title}
          </h3>
          <p className="text-xs text-[#5C5544]">
            {currentVideo.category} &bull; Acupoint: <span className="font-semibold text-[#43501D]">{currentVideo.acupoint}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          {RITUAL_VIDEOS.map((vid, i) => (
            <button
              key={vid.id}
              onClick={() => {
                setCurrentIdx(i);
                if (setActiveVideoIndex) setActiveVideoIndex(i);
              }}
              className={`text-xs px-3.5 py-1.5 rounded-full cursor-pointer transition-all ${
                currentIdx === i
                  ? 'bg-[#43501D] text-[#F6E9DB] font-medium shadow-md'
                  : 'glass-badge-pill text-[#5C5544] hover:text-[#43501D]'
              }`}
            >
              {vid.number}. {vid.category.split('&')[0].trim()}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-5 flex justify-center">
            <div className="glass-video-wrapper w-full max-w-[280px] aspect-[9/16] relative rounded-2xl overflow-hidden shadow-2xl">
              <video
                ref={videoRef}
                src={currentVideo.videoSrc}
                poster={currentVideo.poster}
                playsInline
                autoPlay
                loop
                muted={isMuted}
                onTimeUpdate={handleTimeUpdate}
                onClick={togglePlay}
                className="w-full h-full object-cover cursor-pointer"
              />

              <div className="absolute top-3 right-3 z-20">
                <button
                  onClick={toggleMute}
                  title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
                  className={`glass-control-btn w-9 h-9 rounded-full flex items-center justify-center cursor-pointer ${
                    !isMuted ? 'ring-2 ring-[#A7B08A] bg-[#43501D]/90' : ''
                  }`}
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 animate-pulse" />}
                </button>
              </div>

              {!isPlaying && (
                <div
                  onClick={togglePlay}
                  className="absolute inset-0 z-10 flex items-center justify-center bg-black/40 backdrop-blur-[2px] cursor-pointer"
                >
                  <div className="w-14 h-14 rounded-full bg-white/30 backdrop-blur-md border border-white/60 flex items-center justify-center text-white shadow-2xl">
                    <Play className="w-6 h-6 fill-current ml-1" />
                  </div>
                </div>
              )}

              <div className="absolute bottom-0 inset-x-0 z-20 bg-gradient-to-t from-[#222911]/95 via-[#222911]/40 to-transparent p-3 pt-6">
                <div className="flex items-center justify-between text-[11px] text-[#F6E9DB] font-mono mb-1.5">
                  <span>00:{Math.floor(currentTime) < 10 ? `0${Math.floor(currentTime)}` : Math.floor(currentTime)}</span>
                  <span>00:{Math.floor(duration) < 10 ? `0${Math.floor(duration)}` : Math.floor(duration)}</span>
                </div>
                <div className="w-full h-1.5 bg-white/25 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#C65A24] transition-all duration-100 rounded-full"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 space-y-4">
            <div className="glass-badge-pill p-2.5 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  onClick={togglePlay}
                  className="flex items-center gap-1.5 text-xs font-medium text-[#242117] hover:text-[#43501D] bg-white px-3 py-1.5 rounded-xl shadow-xs border border-[#D4C5B0] cursor-pointer transition-colors"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>

                <button
                  onClick={restartVideo}
                  className="flex items-center gap-1 text-xs text-[#5C5544] hover:text-[#242117] px-2.5 py-1.5 rounded-xl cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Restart</span>
                </button>
              </div>

              <button
                onClick={toggleMute}
                className="flex items-center gap-1 text-xs text-[#43501D] font-medium bg-[#EDF0E6] px-2.5 py-1.5 rounded-xl cursor-pointer"
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5 text-[#5C5544]" /> : <Volume2 className="w-3.5 h-3.5 animate-pulse" />}
                <span>{isMuted ? 'Muted' : 'Audio On'}</span>
              </button>
            </div>

            <div className="bg-white/80 border border-[#E5D8C7] rounded-2xl p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold tracking-wider uppercase text-[#43501D] flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5" />
                  {currentVideo.howHeadline}
                </span>
                <span className="text-[11px] text-[#6B6350] font-medium">{currentVideo.runtime} Daily Loop</span>
              </div>

              <div className="space-y-2 pt-1">
                {currentVideo.howSteps.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-[#4A4335]">
                    <span className="w-5 h-5 rounded-full bg-[#F6E9DB] border border-[#D4C5B0] font-semibold text-[10px] text-[#43501D] flex items-center justify-center shrink-0 mt-0.5">
                      {step.step}
                    </span>
                    <div>
                      <strong className="text-[#242117] mr-1">{step.title}:</strong>
                      <span className="text-[#4A4335] leading-relaxed">{step.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/80 border border-[#E5D8C7] rounded-2xl p-4 space-y-2">
              <span className="text-[11px] font-semibold tracking-wider uppercase text-[#C65A24] flex items-center gap-1.5">
                <Leaf className="w-3.5 h-3.5" />
                {currentVideo.whyHeadline}
              </span>
              <p className="text-xs text-[#4A4335] leading-relaxed">
                {currentVideo.whyText}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                {currentVideo.whyHighlights.map((hl, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 text-[11px] text-[#242117]">
                    <CheckCircle2 className="w-3 h-3 text-[#43501D] shrink-0" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="text-xs text-[#5C5544] text-center sm:text-left">
                Paired with <strong className="text-[#242117]">{currentVideo.targetProduct}</strong>
              </div>

              <button
                onClick={() => {
                  setIsRitualVideoOpen(false);
                  if (videoRef.current) videoRef.current.pause();
                  openCheckoutWithProduct(currentVideo.targetProductId);
                }}
                className="glow-btn-green w-full sm:w-auto text-[#F6E9DB] font-medium text-xs sm:text-sm py-3 px-6 rounded-full cursor-pointer flex items-center justify-center gap-2 shadow-md"
              >
                <span>Claim {currentVideo.targetProduct}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
