import React from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import MoraNavbar from './components/MoraNavbar';
import MoraHero from './components/MoraHero';
import BrandEssenceSection from './components/BrandEssenceSection';
import VideoShowcaseSection from './components/VideoShowcaseSection';
import ThreeColorsShowcaseSection from './components/ThreeColorsShowcaseSection';
import DailyPracticeSection from './components/DailyPracticeSection';
import BotanicalAnatomySection from './components/BotanicalAnatomySection';
import CuratedRitualsSection from './components/CuratedRitualsSection';
import VoicesAndPressSection from './components/VoicesAndPressSection';
import ManifestoAndFooter from './components/ManifestoAndFooter';
import StickyBuyBar from './components/StickyBuyBar';
import CheckoutModal from './components/CheckoutModal';
import OrderSuccessModal from './components/OrderSuccessModal';
import RitualVideoModal from './components/RitualVideoModal';
import IngredientsModal from './components/IngredientsModal';
import WhatsAppRecoverySimulator from './components/WhatsAppRecoverySimulator';
import ShiprocketLogisticsModal from './components/ShiprocketLogisticsModal';
import EodTestConsole from './components/EodTestConsole';

function StoreLayout() {
  const { viewportMode, setViewportMode } = useShop();

  const isMobileSim = viewportMode === 'mobile-iphone' || viewportMode === 'mobile-galaxy';
  const frameWidth = viewportMode === 'mobile-iphone' ? 'max-w-[410px]' : viewportMode === 'mobile-galaxy' ? 'max-w-[430px]' : 'w-full';

  return (
    <div className={`min-h-screen overflow-x-hidden bg-[#FAF4EC] text-[#242117] ${isMobileSim ? 'py-8 px-2 flex flex-col items-center justify-center bg-[#2A3312]' : ''}`}>
      
      {/* Device Viewport Bar if Mobile Simulator is Active */}
      {isMobileSim && (
        <div className="mb-4 bg-[#43501D] border border-[#A7B08A]/40 rounded-full px-5 py-2 flex items-center gap-3 text-xs shadow-2xl text-[#F6E9DB]">
          <span className="text-[#F6E9DB] font-semibold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#C65A24] animate-ping" />
            Emulating {viewportMode === 'mobile-iphone' ? 'iPhone 15 Pro' : 'Galaxy S24'}
          </span>
          <button
            onClick={() => setViewportMode('desktop')}
            className="text-[#A7B08A] hover:text-white underline cursor-pointer text-[11px]"
          >
            Switch to Full Desktop
          </button>
        </div>
      )}

      {/* Main Container / Mobile Device Bezel Frame */}
      <div className={`w-full ${frameWidth} transition-all duration-300 relative ${
        isMobileSim ? 'border-4 border-[#43501D] rounded-[44px] overflow-hidden shadow-2xl bg-[#FAF4EC] ring-8 ring-[#2C3513]' : ''
      }`}>
        
        {/* Section 01: Navbar & Hero Section */}
        <MoraNavbar />
        <MoraHero />

        {/* Brand Guidelines Essence & Pattern Architecture */}
        <BrandEssenceSection />

        {/* Interactive Video Showcase (How & Why We Use This) */}
        <VideoShowcaseSection />

        {/* Available in 3 Colors Showcase */}
        <ThreeColorsShowcaseSection />

        {/* The Daily Practice (4 Ways to Use) */}
        <DailyPracticeSection />

        {/* The Botanical Anatomy & The Ritual */}
        <BotanicalAnatomySection />

        {/* Curated Rituals & Best Sellers */}
        <CuratedRitualsSection />

        {/* Voices of the Ritual & Press */}
        <VoicesAndPressSection />

        {/* Brand Manifesto & Reversed Forest Footer */}
        <ManifestoAndFooter />

        {/* Sticky Buy & Action Bar */}
        <StickyBuyBar />

        {/* Modals & Tool Drawers */}
        <CheckoutModal />
        <OrderSuccessModal />
        <RitualVideoModal />
        <IngredientsModal />
        <WhatsAppRecoverySimulator />
        <ShiprocketLogisticsModal />
        <EodTestConsole />

      </div>
    </div>
  );
}

export default function App() {
  return (
    <ShopProvider>
      <StoreLayout />
    </ShopProvider>
  );
}
