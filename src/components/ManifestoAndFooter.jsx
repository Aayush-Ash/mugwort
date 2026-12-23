import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import ModernFolkLogo from './ModernFolkLogo';
import { TerracottaHorizonSunTile } from './BrandMotifs';

export default function ManifestoAndFooter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { applyCouponCode } = useShop();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubscribed(true);
      applyCouponCode('RITUAL15');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      {/* 1. Upper Philosophy & Newsletter Section */}
      <section id="brand-manifesto" className="py-14 sm:py-28 bg-[#FAF4EC] relative text-center overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 relative z-10">

          <div className="flex justify-center mb-3">
            <TerracottaHorizonSunTile className="w-20 h-14" />
          </div>

          <div className="text-[11px] sm:text-[12px] font-semibold tracking-[0.22em] uppercase text-[#5C5544] mb-3">
            AYURVEDA &middot; ASIAN BALANCE &middot; MODERN LIVING
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl text-[#242117] font-normal leading-tight mb-4">
            Wellness for Everyday Life.{' '}
            <span className="relative inline-block">
              Slow Down.
              <svg
                className="absolute left-0 -bottom-2.5 w-full h-3 text-[#C65A24] overflow-visible"
                viewBox="0 0 180 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2 9C45 2 135 2 178 8"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeOpacity="0.85"
                />
              </svg>
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[#4A4335] font-normal max-w-xl mx-auto mb-8 sm:mb-10">
            Ayurveda, Asian balance and modern living, thoughtfully brought together.
          </p>

          {/* Newsletter Input Form (Full-width stacked on Mobile, Pill Row on Desktop) */}
          <form
            onSubmit={handleSubscribe}
            className="max-w-xl mx-auto bg-white border border-[#D4C5B0] rounded-2xl sm:rounded-full p-2 sm:p-2 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 focus-within:border-[#43501D] transition-colors"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email for 15% off your first ritual"
              className="flex-1 bg-transparent px-3.5 sm:px-6 py-2.5 sm:py-2 text-sm text-[#242117] placeholder:text-[#8D836D] focus:outline-none text-center sm:text-left"
              required
            />
            <button
              type="submit"
              className="glow-btn-green text-[#F6E9DB] font-medium text-xs sm:text-sm px-6 py-3 rounded-xl sm:rounded-full flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 w-full sm:w-auto"
            >
              <span>{subscribed ? 'CODE: RITUAL15' : 'JOIN THE FOLK'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>

          {subscribed && (
            <p className="text-xs text-[#43501D] font-semibold mt-3 flex items-center justify-center gap-1.5 animate-fade-in">
              <CheckCircle2 className="w-4 h-4 text-[#C65A24]" /> Welcome to MODERN FOLK! 15% discount coupon RITUAL15 applied.
            </p>
          )}

        </div>
      </section>

      {/* 2. Footer Section — Reversed Forest Green (#43501D) with Seigaiha Base */}
      <footer className="bg-[#43501D] text-[#F6E9DB] pt-14 sm:pt-20 pb-24 sm:pb-24 border-t border-[#333D15] relative overflow-hidden">
        {/* Subtle Seigaiha border wave accent along lower footer edge (matches packaging) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-seigaiha-light opacity-65" />

        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-14 relative z-10">

          {/* Centered Reversed Brand Emblem & Wordmark */}
          <div className="text-center">
            <button
              onClick={scrollToTop}
              className="hover:opacity-90 transition-opacity cursor-pointer inline-flex"
              aria-label="Scroll to top"
            >
              <ModernFolkLogo variant="reversed" />
            </button>
          </div>

          {/* 4 Columns Links */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 text-xs sm:text-[13px] border-b border-[#A7B08A]/25 pb-14">

            <div className="space-y-3.5">
              <h4 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#A7B08A]">
                SHOP
              </h4>
              <ul className="space-y-2.5 text-[#F6E9DB]/85">
                <li><a href="#curated-rituals" className="hover:text-white transition-colors">Herbal Meridian Tapper</a></li>
                <li><a href="#curated-rituals" className="hover:text-white transition-colors">Complete Ritual Sets</a></li>
                <li><a href="#curated-rituals" className="hover:text-white transition-colors">Mugwort Body Oil</a></li>
                <li><a href="#curated-rituals" className="hover:text-white transition-colors">Thoughtful Gifting</a></li>
              </ul>
            </div>

            <div className="space-y-3.5">
              <h4 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#A7B08A]">
                THE PRACTICE
              </h4>
              <ul className="space-y-2.5 text-[#F6E9DB]/85">
                <li><a href="#video-showcase" className="hover:text-white transition-colors">How &amp; Why</a></li>
                <li><a href="#daily-practice" className="hover:text-white transition-colors">Daily Rituals</a></li>
                <li><a href="#botanical-anatomy" className="hover:text-white transition-colors">Botanical Anatomy</a></li>
                <li><a href="#brand-essence" className="hover:text-white transition-colors">Meridian Balance</a></li>
              </ul>
            </div>

            <div className="space-y-3.5">
              <h4 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#A7B08A]">
                OUR CRAFT
              </h4>
              <ul className="space-y-2.5 text-[#F6E9DB]/85">
                <li><a href="#brand-essence" className="hover:text-white transition-colors">Brand Philosophy</a></li>
                <li><a href="#botanical-anatomy" className="hover:text-white transition-colors">Ayurveda &amp; Asian Living</a></li>
                <li><a href="#brand-manifesto" className="hover:text-white transition-colors">Natural Materials</a></li>
                <li><a href="#brand-manifesto" className="hover:text-white transition-colors">Living Journal</a></li>
              </ul>
            </div>

            <div className="space-y-3.5">
              <h4 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#A7B08A]">
                SUPPORT
              </h4>
              <ul className="space-y-2.5 text-[#F6E9DB]/85">
                <li><a href="#voices-of-the-ritual" className="hover:text-white transition-colors">Practitioner Voices</a></li>
                <li><a href="#curated-rituals" className="hover:text-white transition-colors">Shipping &amp; Returns</a></li>
                <li><a href="#brand-manifesto" className="hover:text-white transition-colors">Contact Studio</a></li>
                <li><a href="#brand-manifesto" className="hover:text-white transition-colors">Accessibility</a></li>
              </ul>
            </div>

          </div>

          {/* Sub-footer bottom bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F6E9DB]/75 pt-2">
            <p>&copy; 2026 MODERN FOLK. All rights reserved.</p>
            <p className="font-serif-luxury text-[13px] text-[#F6E9DB] italic">
              The Intersection of Ayurveda &amp; Asian Living.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
              <span className="text-[#C65A24]">&bull;</span>
              <a href="#" className="hover:text-white transition-colors">Pinterest</a>
              <span className="text-[#C65A24]">&bull;</span>
              <a href="#" className="hover:text-white transition-colors">Journal</a>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}
