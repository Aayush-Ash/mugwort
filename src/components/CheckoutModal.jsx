import React, { useState } from 'react';
import {
  X,
  Lock,
  MapPin,
  Zap,
  Tag,
  Truck,
  ArrowRight,
  CreditCard,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import ModernFolkLogo from './ModernFolkLogo';
import UpiPaymentSection from './UpiPaymentSection';
import CodOtpSection from './CodOtpSection';
import RazorpayPaymentSection from './RazorpayPaymentSection';

export default function CheckoutModal() {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    checkoutStep,
    setCheckoutStep,
    customer,
    setCustomer,
    pincodeInfo,
    isPincodeLoading,
    selectedProduct,
    products,
    setSelectedProductId,
    selectedColor,
    setSelectedColor,
    pricing,
    currency,
    couponCode,
    setCouponCode,
    appliedCoupon,
    couponError,
    applyCouponCode,
    removeCoupon,
    paymentMethod,
    setPaymentMethod,
    placeOrder,
    isTestMode,
  } = useShop();

  const [formErrors, setFormErrors] = useState({});

  if (!isCheckoutOpen) return null;

  const validateAndProceed = () => {
    const errors = {};
    if (!customer.name?.trim()) errors.name = 'Please enter your full name';
    if (!customer.phone || customer.phone.length < 10) errors.phone = 'Valid 10-digit mobile number required for dispatch';
    if (!customer.address?.trim()) errors.address = 'Please enter your delivery street address';
    if (!customer.pincode || customer.pincode.length !== 6) errors.pincode = 'Valid 6-digit Indian PIN code required';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setCheckoutStep('payment');
  };

  const handleSuccessfulPayment = async (method, paymentDetails = {}) => {
    await placeOrder(method, paymentDetails);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#222911]/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#FAF4EC] border border-[#D4C5B0] rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden my-0 sm:my-auto max-h-[94dvh] sm:max-h-[92vh] flex flex-col text-[#242117]">

        {/* Modal Header */}
        <div className="bg-[#F6E9DB] px-6 py-4 border-b border-[#E5D8C7] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ModernFolkLogo variant="horizontal" showTagline={false} />
            <div className="hidden sm:block h-4 w-px bg-[#D4C5B0]" />
            <p className="hidden sm:block text-xs text-[#5C5544]">
              Ayurveda &amp; Asian Living &bull; Dispatched via Shiprocket
            </p>
          </div>

          <button
            onClick={() => setIsCheckoutOpen(false)}
            className="w-8 h-8 rounded-full bg-[#EFE0CF] hover:bg-[#E2CEB9] text-[#43501D] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Left Column */}
          <div className="lg:col-span-7 space-y-5">

            {checkoutStep === 'details' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-[#E5D8C7]">
                  <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#43501D] flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#C65A24]" /> 1. Delivery &amp; Contact Details
                  </h4>
                  <span className="text-xs text-[#6B6350]">Step 1 of 2</span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A4335] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={customer.name}
                    onChange={(e) => setCustomer((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g. Maya Rodriguez"
                    className="w-full px-4 py-2.5 bg-white border border-[#D4C5B0] rounded-xl text-sm text-[#242117] focus:outline-none focus:border-[#43501D]"
                  />
                  {formErrors.name && <p className="text-[11px] text-[#C65A24] font-medium mt-1">{formErrors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A4335] mb-1">
                    Mobile Phone (for Courier SMS &amp; WhatsApp Live Tracking) *
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-[#5C5544] text-sm font-semibold">+91</span>
                    <input
                      type="tel"
                      maxLength={10}
                      value={customer.phone}
                      onChange={(e) => setCustomer((prev) => ({ ...prev, phone: e.target.value.replace(/\D/g, '') }))}
                      placeholder="9876543210"
                      className="w-full pl-12 pr-4 py-2.5 bg-white border border-[#D4C5B0] rounded-xl text-sm text-[#242117] focus:outline-none focus:border-[#43501D] font-mono"
                    />
                  </div>
                  {formErrors.phone && <p className="text-[11px] text-[#C65A24] font-medium mt-1">{formErrors.phone}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A4335] mb-1">
                    Delivery Address (Apartment, House No, Street) *
                  </label>
                  <input
                    type="text"
                    value={customer.address}
                    onChange={(e) => setCustomer((prev) => ({ ...prev, address: e.target.value }))}
                    placeholder="e.g. 104, Jasmine Court, Sector 15"
                    className="w-full px-4 py-2.5 bg-white border border-[#D4C5B0] rounded-xl text-sm text-[#242117] focus:outline-none focus:border-[#43501D]"
                  />
                  {formErrors.address && <p className="text-[11px] text-[#C65A24] font-medium mt-1">{formErrors.address}</p>}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#4A4335] mb-1">
                      6-Digit PIN Code *
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      value={customer.pincode}
                      onChange={(e) => setCustomer((prev) => ({ ...prev, pincode: e.target.value.replace(/\D/g, '') }))}
                      placeholder="110001"
                      className="w-full px-4 py-2.5 bg-white border border-[#D4C5B0] rounded-xl text-sm text-[#242117] focus:outline-none focus:border-[#43501D] font-mono font-bold"
                    />
                    {formErrors.pincode && <p className="text-[11px] text-[#C65A24] font-medium mt-1">{formErrors.pincode}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#4A4335] mb-1">
                      City &amp; State (Auto)
                    </label>
                    <div className="px-3.5 py-2.5 bg-[#F6E9DB] border border-[#E5D8C7] rounded-xl text-xs text-[#4A4335] truncate">
                      {isPincodeLoading ? (
                        <span className="text-[#C65A24] animate-pulse">Detecting...</span>
                      ) : (
                        <span>{customer.city}, {customer.state}</span>
                      )}
                    </div>
                  </div>
                </div>

                {pincodeInfo.serviceable && (
                  <div className="bg-[#F6E9DB] border border-[#D4C5B0] rounded-xl p-3 flex items-center justify-between text-xs text-[#242117]">
                    <span className="flex items-center gap-1.5 text-[#43501D] font-semibold">
                      <Truck className="w-4 h-4" /> Shiprocket Priority ({pincodeInfo.days})
                    </span>
                    <span className="text-[#5C5544] text-[11px]">
                      Carrier: {pincodeInfo.courier}
                    </span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={validateAndProceed}
                  className="w-full glow-btn-green text-[#F6E9DB] font-medium text-sm py-3.5 px-6 rounded-full flex items-center justify-center gap-2 cursor-pointer mt-4"
                >
                  <span>Continue to Payment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {checkoutStep === 'payment' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-[#E5D8C7]">
                  <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#43501D] flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-[#C65A24]" /> 2. Complete Payment
                  </h4>
                  <button
                    onClick={() => setCheckoutStep('details')}
                    className="text-xs text-[#5C5544] hover:text-[#242117] underline cursor-pointer"
                  >
                    &larr; Edit Address
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-1.5 bg-[#F6E9DB] rounded-2xl border border-[#E5D8C7]">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('razorpay')}
                    className={`py-3 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex flex-col items-center justify-center gap-1 ${
                      paymentMethod === 'razorpay'
                        ? 'bg-[#43501D] text-[#F6E9DB] shadow-md ring-1 ring-[#43501D]'
                        : 'text-[#5C5544] hover:text-[#242117] hover:bg-white/60'
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      <CreditCard className="w-3.5 h-3.5" />
                      Razorpay Secure
                    </span>
                    <span className={`text-[10px] font-normal ${paymentMethod === 'razorpay' ? 'text-[#F6E9DB]/85' : 'text-[#6B6350]'}`}>
                      UPI, Cards, NetBanking
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={`py-3 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex flex-col items-center justify-center gap-1 ${
                      paymentMethod === 'upi'
                        ? 'bg-[#43501D] text-[#F6E9DB] shadow-md ring-1 ring-[#43501D]'
                        : 'text-[#5C5544] hover:text-[#242117] hover:bg-white/60'
                    }`}
                  >
                    <span className="flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 fill-current text-[#C65A24]" />
                      Direct UPI / QR
                    </span>
                    <span className={`text-[10px] font-normal ${paymentMethod === 'upi' ? 'text-[#F6E9DB]/85' : 'text-[#6B6350]'}`}>
                      Instant 1-Tap Pay
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`py-3 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex flex-col items-center justify-center gap-1 ${
                      paymentMethod === 'cod'
                        ? 'bg-[#43501D] text-[#F6E9DB] shadow-md ring-1 ring-[#43501D]'
                        : 'text-[#5C5544] hover:text-[#242117] hover:bg-white/60'
                    }`}
                  >
                    <span>Cash on Delivery</span>
                    <span className={`text-[10px] font-normal ${paymentMethod === 'cod' ? 'text-[#F6E9DB]/85' : 'text-[#6B6350]'}`}>
                      OTP Verified &bull; Pan-India
                    </span>
                  </button>
                </div>

                {paymentMethod === 'razorpay' && (
                  <RazorpayPaymentSection onPaymentSuccess={handleSuccessfulPayment} />
                )}
                {paymentMethod === 'upi' && (
                  <UpiPaymentSection onPaymentSuccess={handleSuccessfulPayment} />
                )}
                {paymentMethod === 'cod' && (
                  <CodOtpSection onOtpVerified={handleSuccessfulPayment} />
                )}
              </div>
            )}

          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-5 bg-[#F6E9DB] p-5 rounded-2xl border border-[#D4C5B0] flex flex-col justify-between space-y-4">
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5C5544] mb-3">
                Ritual Selection
              </h4>

              <div className="space-y-2 mb-4">
                {products.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => setSelectedProductId(p.id)}
                    className={`p-3 rounded-xl border text-xs flex items-center justify-between cursor-pointer transition-colors ${
                      selectedProduct.id === p.id
                        ? 'bg-white border-[#43501D] shadow-sm'
                        : 'bg-[#FAF4EC]/70 border-[#E5D8C7] text-[#5C5544] hover:border-[#A7B08A]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <img src={p.image} alt={p.name} className="w-9 h-9 rounded-lg object-cover" />
                      <div>
                        <span className="font-serif-luxury font-medium block text-sm text-[#242117]">{p.name}</span>
                        <span className="text-[10px] text-[#43501D]">{p.subtitle}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="font-medium text-[#242117] block">{currency}{p.price}</span>
                      <span className="text-[10px] text-[#8D836D] line-through">{currency}{p.mrp}</span>
                    </div>
                  </div>
                ))}
              </div>

              {selectedProduct.colors && (
                <div className="pt-2 pb-3 border-t border-[#E5D8C7] text-xs">
                  <span className="text-[11px] font-semibold text-[#5C5544] block mb-1.5">
                    Selected Edition: <strong className="text-[#242117]">{selectedColor}</strong>
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {selectedProduct.colors.map((c) => (
                      <button
                        key={c.name}
                        onClick={() => setSelectedColor(c.name)}
                        className={`text-xs px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
                          selectedColor === c.name
                            ? 'bg-[#43501D] text-[#F6E9DB] border-[#43501D]'
                            : 'bg-white border-[#D4C5B0] text-[#5C5544]'
                        }`}
                      >
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-2 pb-3 border-t border-[#E5D8C7]">
                <label className="block text-xs font-semibold text-[#4A4335] mb-1.5 flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-[#C65A24]" /> Ritual Promo Code
                </label>

                {appliedCoupon ? (
                  <div className="bg-[#FAF4EC] border border-[#43501D]/40 rounded-xl p-2.5 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-mono font-bold text-[#43501D] block">
                        {appliedCoupon.code} APPLIED
                      </span>
                      <span className="text-[10px] text-[#5C5544]">
                        {appliedCoupon.desc}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="text-xs text-[#C65A24] hover:underline cursor-pointer font-semibold"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                        placeholder="e.g. RITUAL15"
                        className="flex-1 px-3 py-2 bg-white border border-[#D4C5B0] rounded-xl text-xs font-mono uppercase focus:outline-none focus:border-[#43501D]"
                      />
                      <button
                        type="button"
                        onClick={() => applyCouponCode(couponCode)}
                        className="bg-[#43501D] text-[#F6E9DB] text-xs font-medium px-4 py-2 rounded-xl cursor-pointer hover:bg-[#333D15]"
                      >
                        Apply
                      </button>
                    </div>

                    <div className="flex gap-2 text-[10px]">
                      <button
                        type="button"
                        onClick={() => applyCouponCode('RITUAL15')}
                        className="text-[#43501D] hover:underline cursor-pointer"
                      >
                        Tap to apply: <strong>RITUAL15</strong> (15% OFF)
                      </button>
                    </div>

                    {couponError && (
                      <p className="text-[11px] text-[#C65A24] font-medium">{couponError}</p>
                    )}
                  </div>
                )}
              </div>

              <div className="border-t border-[#E5D8C7] pt-3 space-y-2 text-xs text-[#5C5544]">
                <div className="flex justify-between">
                  <span>Regular MRP:</span>
                  <span className="line-through text-[#8D836D]">{currency}{pricing.mrp}</span>
                </div>
                <div className="flex justify-between">
                  <span>Ritual Savings:</span>
                  <span className="text-[#43501D] font-medium">-{currency}{pricing.baseSavings}</span>
                </div>
                {pricing.couponDiscount > 0 && (
                  <div className="flex justify-between text-[#C65A24] font-semibold">
                    <span>Coupon ({appliedCoupon?.code}):</span>
                    <span>-{currency}{pricing.couponDiscount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Priority Courier:</span>
                  <span className="text-[#43501D] font-bold">FREE</span>
                </div>

                <div className="border-t border-[#E5D8C7] pt-3 flex items-baseline justify-between text-base font-serif-luxury text-[#242117]">
                  <span>Total Payable:</span>
                  <span className="text-2xl font-normal text-[#242117]">
                    {currency}{pricing.finalAmount}
                  </span>
                </div>

                {isTestMode && (
                  <p className="text-[11px] text-[#C65A24] bg-[#FAF4EC] p-1.5 rounded border border-[#C65A24]/40 text-center font-bold">
                    ₹1 / $1 Live Test Mode Active
                  </p>
                )}
              </div>
            </div>

            <div className="pt-3 border-t border-[#E5D8C7] text-[11px] text-[#5C5544] space-y-1">
              <div className="flex items-center gap-1.5 text-[#43501D] font-medium">
                <Lock className="w-3.5 h-3.5" /> 256-Bit Bank-Grade Checkout
              </div>
              <p>Ayurvedic Botanicals &bull; 30-Day Satisfaction Guarantee</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
