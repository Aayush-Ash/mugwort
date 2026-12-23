import React, { useState } from 'react';
import { Search, ShoppingBag, Check, Menu, X } from 'lucide-react';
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

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const totalCartCount = cartItems?.reduce((acc, item) => acc + item.quantity, 0) || 1;

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const navLinks = [
    { id: 'brand-essence', label: 'Essence' },
    { id: 'video-showcase', label: 'How & Why', highlight: true },
    { id: 'colors-showcase', label: '3 Editions' },
    { id: 'curated-rituals', label: 'Rituals' },
    { id: 'botanical-anatomy', label: 'Anatomy' },
    { id: 'brand-manifesto', label: 'Story' },
  ];

  return (
    <>
      {/* Subtle Top Heritage Strip */}
      <div className="bg-[#43501D] text-[#F6E9DB] py-1.5 px-3 text-center text-[9.5px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.2em] uppercase font-medium border-b border-[#333D15]">
        <span className="truncate block">Ayurveda &amp; Asian Living &bull; Free Express Shipping</span>
      </div>

      <header className="sticky top-0 z-40 bg-[#FAF4EC]/95 backdrop-blur-md border-b border-[#E5D8C7] px-3.5 sm:px-8 py-2.5 sm:py-3.5 transition-colors">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">

          {/* Left: Mobile Menu Button + Horizontal Logo */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-1.5 -ml-1 rounded-lg text-[#43501D] hover:bg-[#F6E9DB] transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <a href="#" className="hover:opacity-90 transition-opacity truncate" aria-label="MODERN FOLK Home">
              <ModernFolkLogo variant="horizontal" />
            </a>
          </div>

          {/* Center: Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#4A4335]">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`hover:text-[#43501D] transition-colors cursor-pointer ${
                  link.highlight ? 'text-[#43501D] font-bold' : ''
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right: Currency, Search & Bag */}
          <div className="flex items-center gap-2 sm:gap-5 text-[#242117] shrink-0">
            <button
              onClick={() => setCurrency(currency === '$' ? '₹' : '$')}
              className="text-[11px] font-bold font-mono px-2.5 py-1 rounded-full border border-[#D4C5B0] bg-[#F6E9DB] hover:bg-[#EDE0CE] text-[#43501D] transition-colors cursor-pointer"
              title="Toggle Currency"
            >
              {currency}
            </button>

            <button
              onClick={() => scrollToSection('colors-showcase')}
              className="hidden sm:inline-flex p-1.5 text-[#43501D] hover:text-[#C65A24] transition-colors cursor-pointer"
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

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden mt-3 pt-3 border-t border-[#E5D8C7] grid grid-cols-2 gap-2 pb-1 animate-fade-in">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-left px-3 py-2.5 rounded-xl bg-[#F6E9DB] text-[#242117] hover:bg-[#EFE0CF] text-xs font-semibold uppercase tracking-[0.12em] cursor-pointer flex items-center justify-between"
              >
                <span>{link.label}</span>
                <span className="text-[#C65A24]">&rarr;</span>
              </button>
            ))}
          </nav>
        )}
      </header>

      {/* Cart Toast Notification */}
      {cartToast && (
        <div className="fixed top-20 left-3.5 right-3.5 sm:left-auto sm:right-8 z-50 bg-[#43501D]/95 text-[#F6E9DB] px-4 py-3 rounded-2xl shadow-2xl border border-[#A7B08A]/40 flex items-center justify-between sm:justify-start gap-3 backdrop-blur-md animate-fade-in">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-7 h-7 rounded-full bg-[#C65A24] flex items-center justify-center shrink-0">
              <Check className="w-4 h-4 text-[#FAF4EC] stroke-[2.5]" />
            </div>
            <div className="text-xs min-w-0">
              <span className="font-semibold block text-[#F6E9DB] truncate">{cartToast.message}</span>
              <span className="text-[#F6E9DB]/80 text-[11px] block truncate">Complimentary Express Dispatch</span>
            </div>
          </div>
          <button
            onClick={() => openCheckoutWithProduct(1, cartToast.color)}
            className="ml-2 text-xs font-bold text-[#F6E9DB] bg-[#C65A24] hover:bg-[#AD4B1B] px-3 py-1.5 rounded-full cursor-pointer transition-colors shrink-0"
          >
            Checkout &rarr;
          </button>
        </div>
      )}
    </>
  );
}
