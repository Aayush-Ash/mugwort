import React, { useState } from 'react';
import { ShoppingBag, ArrowRight, Check, Sparkles, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const HAMMER_COLORS = [
  {
    id: 'forest-olive',
    name: 'Forest Olive',
    code: '#43501D',
    borderCode: '#333D15',
    bgLight: '#EDF0E6',
    tag: 'SIGNATURE FOREST',
    tagColor: '#43501D',
    resonance: 'Mountain Artemisia • Everyday Vitality',
    desc: 'Crafted in MODERN FOLK’s signature Forest hue with wild Artemisia Argyi slow-cured for 5 years. Cleanses stagnation, supports flow, and eases daily shoulder stiffness.',
    hotspot: { x: '28%', y: '32%' }
  },
  {
    id: 'indigo-plum',
    name: 'Deep Indigo Plum',
    code: '#4d2657',
    borderCode: '#2D4A5A',
    bgLight: '#F2EEF5',
    tag: 'EVENING RESTORATION',
    tagColor: '#2D4A5A',
    resonance: 'Botanical Night Weave • Deep Calming',
    desc: 'Dyed in meditative dusk tones and blended with soothing mountain botanicals. Ideal for evening unwinding, lower-back comfort, and settling quiet mental rest.',
    hotspot: { x: '48%', y: '24%' }
  },
  {
    id: 'terracotta-ochre',
    name: 'Terracotta Ochre',
    code: '#7b573e',
    borderCode: '#C65A24',
    bgLight: '#FBF1E8',
    tag: 'GROUNDING EARTH',
    tagColor: '#C65A24',
    resonance: 'Unbleached Linen & Bamboo • Fascia Reset',
    desc: 'Inspired by warm terracotta and hand-spun sand textiles. Provides calibrated acoustic and kinetic recoil for mindful posture work and active recovery.',
    hotspot: { x: '68%', y: '23%' }
  }
];

export default function ThreeColorsShowcaseSection() {
  const {
    selectedColor,
    setSelectedColor,
    openCheckoutWithProduct,
    addToCart,
    currency
  } = useShop();

  const [activeColorName, setActiveColorName] = useState(
    HAMMER_COLORS.some(c => c.name === selectedColor) ? selectedColor : 'Forest Olive'
  );
  const [addedAnimation, setAddedAnimation] = useState(false);
  const [hoveredColor, setHoveredColor] = useState(null);

  const activeColorObj = HAMMER_COLORS.find(c => c.name === activeColorName) || HAMMER_COLORS[0];

  const handleSelectColor = (colorName) => {
    setActiveColorName(colorName);
    setSelectedColor(colorName);
  };

  const handleAddToCart = () => {
    addToCart(1, activeColorName);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 2200);
  };

  const handleBuyNow = () => {
    openCheckoutWithProduct(1, activeColorName);
  };

  const priceDisplay = currency === '$' ? '$48' : '₹3,999';
  const mrpDisplay = currency === '$' ? '$60' : '₹4,999';

  return (
    <section id="colors-showcase" className="py-12 sm:py-24 bg-[#F6E9DB] relative overflow-hidden border-t border-[#E5D8C7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FAF4EC] border border-[#D4C5B0] text-[11px] font-semibold tracking-[0.22em] uppercase text-[#43501D] mb-4 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#C65A24] animate-pulse" />
            <span>03 / EARTHEN PALETTE EDITIONS</span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl text-[#242117] font-normal leading-tight">
            Available in{' '}
            <span className="relative inline-block">
              3 Natural Tones.
              <svg
                className="absolute left-0 -bottom-2.5 w-full h-3 text-[#C65A24] overflow-visible"
                viewBox="0 0 220 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2 9C55 2 155 2 218 8"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeOpacity="0.85"
                />
              </svg>
            </span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#4A4335] leading-relaxed max-w-2xl mx-auto font-normal">
            Wrapped in organic unbleached linen dyed in palette shades inspired by forests, indigo dye vats, and baked clay earth. Select an edition directly below.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

          {/* Left Column: Image & Hotspots */}
          <div className="lg:col-span-7 relative">
            <div
              className="absolute -inset-2 rounded-[36px] opacity-20 blur-xl transition-all duration-700 pointer-events-none"
              style={{ backgroundColor: activeColorObj.code }}
            />

            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-[#D4C5B0] bg-[#EFE0CF] group">
              <img
                src="/assets/mora-mori/hammer_three_colors.jpg"
                alt="MODERN FOLK Herbal Meridian Tapper in Forest Olive, Deep Indigo Plum, and Terracotta Ochre"
                className="w-full h-auto object-cover transform transition-transform duration-700 select-none"
              />

              <div className="hidden sm:block absolute top-4 left-4 z-20">
                <div className="px-3 py-1.5 rounded-full bg-[#43501D]/85 backdrop-blur-md border border-[#F6E9DB]/25 text-[#F6E9DB] text-[11px] font-medium tracking-wide flex items-center gap-1.5 shadow-md">
                  <Sparkles className="w-3.5 h-3.5 text-[#C65A24]" />
                  <span>Touch any edition to select</span>
                </div>
              </div>

              {HAMMER_COLORS.map((colorItem) => {
                const isActive = activeColorName === colorItem.name;
                return (
                  <div
                    key={colorItem.id}
                    className="absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                    style={{ left: colorItem.hotspot.x, top: colorItem.hotspot.y }}
                    onClick={() => handleSelectColor(colorItem.name)}
                    onMouseEnter={() => setHoveredColor(colorItem.name)}
                    onMouseLeave={() => setHoveredColor(null)}
                  >
                    <div className="relative flex items-center justify-center">
                      <div
                        className={`w-7 h-7 sm:w-11 sm:h-11 rounded-full border-2 border-[#F6E9DB] flex items-center justify-center transition-all duration-300 shadow-xl ${
                          isActive ? 'scale-110 ring-2 sm:ring-4 ring-white/60' : 'hover:scale-105 opacity-95'
                        }`}
                        style={{ backgroundColor: colorItem.code }}
                      >
                        {isActive ? (
                          <Check className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-white stroke-[2.5]" />
                        ) : (
                          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#F6E9DB]" />
                        )}
                      </div>
                      {isActive && (
                        <span className="absolute -inset-1.5 rounded-full border border-[#F6E9DB]/80 animate-ping pointer-events-none" />
                      )}
                    </div>

                    <div
                      className={`hidden sm:block absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1 rounded-full bg-[#43501D]/92 backdrop-blur-md border border-[#F6E9DB]/25 text-[#F6E9DB] text-[11px] font-semibold whitespace-nowrap shadow-lg transition-all ${
                        isActive || hoveredColor === colorItem.name
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 -translate-y-1 pointer-events-none'
                      }`}
                    >
                      {colorItem.name}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px] sm:text-xs text-[#5C5544] px-1">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#43501D] shrink-0" />
                100% Organic Linen Weave &amp; Wild Bamboo Spine
              </span>
              <span className="font-medium text-[#43501D]">
                Signature Woven Drawstring Pouch Included
              </span>
            </div>
          </div>

          {/* Right Column: Color Specs & Actions */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FAF4EC] border border-[#DFCEB9] rounded-3xl p-4 sm:p-8 shadow-sm space-y-5 sm:space-y-6">

              <div className="flex items-start justify-between border-b border-[#E5D8C7] pb-5">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-widest uppercase bg-[#F6E9DB] text-[#43501D] border border-[#D4C5B0] mb-1.5">
                    MODERN FOLK OBJECTS
                  </span>
                  <h3 className="font-serif-luxury text-2xl sm:text-3xl text-[#242117] font-normal">
                    The Herbal Tapper
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs font-semibold text-[#5C5544]">Edition:</span>
                    <span className="text-xs font-bold text-[#242117] flex items-center gap-1.5">
                      <span
                        className="w-3 h-3 rounded-full border border-black/20"
                        style={{ backgroundColor: activeColorObj.code }}
                      />
                      {activeColorObj.name}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="flex items-baseline gap-1.5 justify-end">
                    <span className="text-2xl sm:text-3xl font-serif-luxury font-medium text-[#242117]">
                      {priceDisplay}
                    </span>
                    <span className="text-xs sm:text-sm text-[#8D836D] line-through font-mono">
                      {mrpDisplay}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#F6E9DB] bg-[#C65A24] px-2.5 py-0.5 rounded-full inline-block mt-1">
                    SAVE 20%
                  </span>
                </div>
              </div>

              {/* 3 Touch Tiles */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#5C5544] mb-2.5">
                  Choose Your Edition:
                </label>

                <div className="grid grid-cols-1 gap-2.5">
                  {HAMMER_COLORS.map((c) => {
                    const isSelected = activeColorName === c.name;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => handleSelectColor(c.name)}
                        className={`w-full text-left p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center justify-between ${
                          isSelected
                            ? 'bg-white border-[#43501D] shadow-md ring-1 ring-[#43501D]'
                            : 'bg-[#FCF8F3]/75 border-[#E5D8C7] hover:bg-white hover:border-[#A7B08A]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="w-7 h-7 rounded-full border-2 border-[#F6E9DB] shadow-sm flex items-center justify-center shrink-0"
                            style={{ backgroundColor: c.code }}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5 text-white stroke-[3]" />}
                          </div>

                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-sm text-[#242117]">
                                {c.name}
                              </span>
                              <span
                                className="text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full border"
                                style={{
                                  color: c.tagColor,
                                  borderColor: `${c.tagColor}35`,
                                  backgroundColor: `${c.tagColor}12`,
                                }}
                              >
                                {c.tag}
                              </span>
                            </div>
                            <span className="text-[11px] text-[#5C5544] block leading-tight mt-0.5">
                              {c.resonance}
                            </span>
                          </div>
                        </div>

                        <div
                          className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                            isSelected ? 'border-[#43501D] bg-[#43501D]' : 'border-[#D4C5B0]'
                          }`}
                        >
                          {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#F6E9DB] border border-[#E5D8C7] text-xs text-[#4A4335] leading-relaxed">
                <span className="font-semibold text-[#43501D] block mb-1">
                  Ritual Notes &bull; {activeColorObj.name}:
                </span>
                {activeColorObj.desc}
              </div>

              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`w-full py-3.5 px-6 rounded-full font-medium text-xs sm:text-sm flex items-center justify-center gap-2.5 transition-all duration-300 cursor-pointer shadow-sm border ${
                    addedAnimation
                      ? 'bg-[#43501D] text-[#F6E9DB] border-[#43501D]'
                      : 'bg-white hover:bg-[#F6E9DB] text-[#242117] border-[#D4C5B0] hover:border-[#43501D]'
                  }`}
                >
                  {addedAnimation ? (
                    <>
                      <Check className="w-4 h-4 stroke-[2.5]" />
                      <span className="font-bold">Added {activeColorObj.name} to Bag!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4 stroke-[1.8] text-[#43501D]" />
                      <span>Add to Bag &bull; {priceDisplay}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="w-full glow-btn-green text-[#F6E9DB] font-semibold text-xs sm:text-sm py-4 px-8 rounded-full flex items-center justify-center gap-2 cursor-pointer transition-all shadow-md group"
                >
                  <span>BUY NOW &bull; 1-CLICK CHECKOUT</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 text-[11px] text-[#5C5544] border-t border-[#E5D8C7]">
                <div className="flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-[#43501D] shrink-0" />
                  <span>Ships in 24h &bull; Free Delivery</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <RefreshCw className="w-3.5 h-3.5 text-[#43501D] shrink-0" />
                  <span>30-Day Ritual Guarantee</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
