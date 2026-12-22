import React from 'react';
import { X, ShieldCheck } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function IngredientsModal() {
  const { isIngredientsOpen, setIsIngredientsOpen } = useShop();

  if (!isIngredientsOpen) return null;

  const ingredientsList = [
    {
      name: '5-Year Aged Wild Artemisia Argyi',
      origin: 'Himalayan & East Asian Foothills (Solstice Harvest)',
      function: 'Aromatic Moxibustion Core',
      desc: 'Naturally solar-dried for five full years. Aging concentrates volatile essential flavonoids that release deep restorative warmth upon gentle meridian tapping.'
    },
    {
      name: 'Organic Unbleached Flax Linen',
      origin: 'Small-Batch Natural Weave',
      function: 'Breathable Protective Cloth',
      desc: 'Woven with zero toxic bleaches or harsh synthetics. Naturally textured and kind to skin, softening gracefully with every daily ritual.'
    },
    {
      name: 'Curved Moso Bamboo Core',
      origin: 'Sustainably Harvested Mountain Groves',
      function: 'Ergonomic Recoil Spine',
      desc: 'Steam-tempered to provide a natural rebound rhythm, eliminating wrist strain and making upper-back acupoints effortless to reach.'
    },
    {
      name: 'Cold-Pressed Botanical Body Oil (Set Exclusive)',
      origin: 'Mugwort Extract, Golden Jojoba & Sweet Almond',
      function: 'Ayurvedic Skin Preparation',
      desc: 'Lightweight botanical infusion that warms connective tissue prior to tapping, releasing an earthy aroma that settles the nervous system.'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#222911]/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#FAF4EC] border border-[#D4C5B0] rounded-3xl shadow-2xl p-6 sm:p-8 overflow-hidden my-auto max-h-[90vh] flex flex-col">

        <button
          onClick={() => setIsIngredientsOpen(false)}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#F6E9DB] hover:bg-[#EFE0CF] text-[#43501D] flex items-center justify-center cursor-pointer transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center space-y-1 mb-6">
          <div className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#C65A24]">
            AYURVEDA &amp; ASIAN BOTANICAL ALCHEMY
          </div>
          <h3 className="font-serif-luxury text-2xl sm:text-3xl text-[#242117] font-normal">
            Rooted in Conscious Craft
          </h3>
          <p className="text-xs text-[#5C5544]">
            100% Natural Materials &bull; Zero Synthetics &bull; Slow Traditional Curing
          </p>
        </div>

        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {ingredientsList.map((ing, i) => (
            <div key={i} className="p-4 rounded-2xl bg-[#F6E9DB] border border-[#E5D8C7] space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="font-serif-luxury text-base sm:text-lg font-medium text-[#242117]">
                    {ing.name}
                  </h4>
                  <p className="text-[11px] text-[#43501D] font-medium tracking-wide">
                    {ing.origin}
                  </p>
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wider bg-[#FAF4EC] text-[#43501D] px-2.5 py-1 rounded-full border border-[#D4C5B0] shrink-0">
                  {ing.function}
                </span>
              </div>
              <p className="text-xs text-[#4A4335] leading-relaxed">
                {ing.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-[#E5D8C7] flex items-center justify-between text-xs text-[#5C5544]">
          <span className="flex items-center gap-1.5 text-[#43501D] font-semibold">
            <ShieldCheck className="w-4 h-4 text-[#C65A24]" /> Cruelty-Free &amp; Responsibly Sourced
          </span>
          <button
            onClick={() => setIsIngredientsOpen(false)}
            className="glow-btn-green text-[#F6E9DB] text-xs font-medium py-2.5 px-5 rounded-full cursor-pointer"
          >
            Close &amp; Return
          </button>
        </div>

      </div>
    </div>
  );
}
