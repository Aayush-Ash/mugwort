import React from 'react';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function StickyBuyBar() {
  const {
    products,
    selectedProductId,
    setSelectedProductId,
    selectedProduct,
    openCheckoutWithProduct,
    pricing,
    currency,
    selectedColor,
  } = useShop();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 bg-[#FAF4EC]/95 backdrop-blur-md border-t border-[#D4C5B0] py-2 sm:py-3 px-3.5 sm:px-8 shadow-xl">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-3">

        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <div className="hidden sm:block w-10 h-10 rounded-xl overflow-hidden bg-[#F6E9DB] border border-[#D4C5B0] shrink-0">
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="min-w-0">
            <div className="flex items-baseline gap-1.5 sm:gap-2">
              <span className="font-serif-luxury text-lg sm:text-xl font-medium text-[#242117]">
                {currency}{pricing.finalAmount}
              </span>
              <span className="text-[11px] sm:text-xs text-[#8D836D] line-through">
                {currency}{pricing.mrp}
              </span>
              <span className="text-[9px] sm:text-[10px] text-[#FAF4EC] font-semibold bg-[#C65A24] px-1.5 sm:px-2 py-0.5 rounded-full whitespace-nowrap">
                Save {selectedProduct.savingsPercent}%
              </span>
            </div>
            <p className="text-[10.5px] sm:text-[11px] text-[#5C5544] font-normal truncate max-w-[165px] sm:max-w-none">
              {selectedProduct.name} &bull; {selectedColor}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden md:flex items-center gap-1 bg-[#F6E9DB] p-1 rounded-full border border-[#D4C5B0]">
            {products.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedProductId(p.id)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  selectedProductId === p.id
                    ? 'bg-[#43501D] text-[#F6E9DB] shadow-sm'
                    : 'text-[#5C5544] hover:text-[#242117]'
                }`}
              >
                {p.name.split(' ')[1] || 'Set'}
              </button>
            ))}
          </div>

          <button
            onClick={() => openCheckoutWithProduct(selectedProductId)}
            className="glow-btn-green text-[#F6E9DB] font-medium text-xs sm:text-sm py-2.5 sm:py-3 px-4 sm:px-7 rounded-full flex items-center gap-1.5 sm:gap-2 cursor-pointer transition-all shadow-md whitespace-nowrap"
          >
            <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Begin Ritual</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
}
