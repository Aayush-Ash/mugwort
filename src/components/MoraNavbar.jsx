import React from 'react';
import { Search, ShoppingBag, Check } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import ModernFolkLogo from './ModernFolkLogo';

export default function MoraNavbar() {
  const {
    openCheckoutWithProduct,
    selectedProductId,
    currency,
    setCurrency,
    cartItems,
    cartToast,
  } = useShop();

  const totalCartCount = cartItems?.reduce((acc, item) => acc + item.quantity, 0) || 1;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Subtle Top Heritage Strip */}
      <div className="bg-[#43501D] text-[#F6E9DB] py-1.5 px-4 text-center text-[10px] sm:text-[11px] tracking-[0.2em] uppercase font-medium border-b border-[#333D15]">
        <span>Ayurveda Meets Asian Living &bull; Free Priority Shipping on Ritual Sets</span>
      </div>

      <header className="sticky top-0 z-40 bg-[#FAF4EC]/92 backdrop-blur-md border-b border-[#E5D8C7] px-4 sm:px-8 py-3 sm:py-3.5 transition-colors">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">

          {/* Left: Official Horizontal Brand Logo */}
          <div className="flex items-center shrink-0">
            <a href="#" className="hover:opacity-90 transition-opacity" aria-label="MODERN FOLK Home">
              <ModernFolkLogo variant="horizontal" />
            </a>
          </div>

          {/* Center: Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#4A4335]">
            <button
              onClick={() => scrollToSection('brand-essence')}
              className="hover:text-[#43501D] transition-colors cursor-pointer"
            >
              Essence
            </button>
            <button
              onClick={() => scrollToSection('video-showcase')}
              className="hover:text-[#43501D] transition-colors cursor-pointer text-[#43501D] font-bold"
            >
              How &amp; Why
            </button>
            <button
              onClick={() => scrollToSection('colors-showcase')}
              className="hover:text-[#43501D] transition-colors cursor-pointer"
            >
              3 Editions
            </button>
            <button
              onClick={() => scrollToSection('curated-rituals')}
              className="hover:text-[#43501D] transition-colors cursor-pointer"
            >
              Rituals
            </button>
            <button
              onClick={() => scrollToSection('botanical-anatomy')}
              className="hover:text-[#43501D] transition-colors cursor-pointer"
            >
              Anatomy
            </button>
            <button
              onClick={() => scrollToSection('brand-manifesto')}
              className="hover:text-[#43501D] transition-colors cursor-pointer"
            >
              Story
            </button>
          </nav>

          {/* Right: Currency, Search & Bag */}
          <div className="flex items-center gap-3.5 sm:gap-5 text-[#242117]">

            {/* Currency Toggle ($ / ₹) */}
            <button
              onClick={() => setCurrency(currency === '$' ? '₹' : '$')}
              className="text-[11px] font-bold font-mono px-2.5 py-1 rounded-full border border-[#D4C5B0] bg-[#F6E9DB] hover:bg-[#EDE0CE] text-[#43501D] transition-colors cursor-pointer"
              title="Toggle Currency"
            >
              {currency}
            </button>

            <button
              onClick={() => scrollToSection('colors-showcase')}
              className="p-1.5 text-[#43501D] hover:text-[#C65A24] transition-colors cursor-pointer"
              aria-label="Explore Editions"
            >
              <Search className="w-5 h-5 stroke-[1.8]" />
            </button>

            <button
              onClick={() => openCheckoutWithProduct(selectedProductId)}
              className="relative p-1.5 text-[#43501D] hover:text-[#C65A24] transition-colors cursor-pointer flex items-center"
              aria-label="Shopping Bag"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.8]" />
              <span className="absolute -top-0.5 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#C65A24] text-[#FAF4EC] text-[10px] font-bold flex items-center justify-center shadow-xs">
                {totalCartCount}
              </span>
            </button>
          </div>

        </div>
      </header>

      {/* Cart Toast Notification */}
      {cartToast && (
        <div className="fixed top-20 right-4 sm:right-8 z-50 bg-[#43501D]/95 text-[#F6E9DB] px-4 py-3 rounded-2xl shadow-2xl border border-[#A7B08A]/40 flex items-center gap-3 backdrop-blur-md animate-fade-in">
          <div className="w-7 h-7 rounded-full bg-[#C65A24] flex items-center justify-center shrink-0">
            <Check className="w-4 h-4 text-[#FAF4EC] stroke-[2.5]" />
          </div>
          <div className="text-xs">
            <span className="font-semibold block text-[#F6E9DB]">{cartToast.message}</span>
            <span className="text-[#F6E9DB]/80 text-[11px]">Complimentary Express Dispatch</span>
          </div>
          <button
            onClick={() => openCheckoutWithProduct(1, cartToast.color)}
            className="ml-2 text-xs font-bold text-[#F6E9DB] bg-[#C65A24] hover:bg-[#AD4B1B] px-3 py-1.5 rounded-full cursor-pointer transition-colors"
          >
            Checkout &rarr;
          </button>
        </div>
      )}
    </>
  );
}
