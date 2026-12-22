import React from 'react';
import {
  CheckCircle2,
  Truck,
  MessageSquare,
  MapPin,
  X,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { whatsapp } from '../services/whatsappService';
import ModernFolkLogo from './ModernFolkLogo';

export default function OrderSuccessModal() {
  const {
    currentOrder,
    checkoutStep,
    setCheckoutStep,
    setIsCheckoutOpen,
    setIsShiprocketModalOpen,
  } = useShop();

  if (checkoutStep !== 'success' || !currentOrder) return null;

  const handleClose = () => {
    setCheckoutStep('details');
    setIsCheckoutOpen(false);
  };

  const waTemplate = whatsapp.getTemplateOrderConfirmation({
    orderId: currentOrder.orderId,
    customer: currentOrder.customer,
    bundle: currentOrder.product || currentOrder.bundle,
    product: currentOrder.product,
    paymentMethod: currentOrder.paymentMethod,
    awb: currentOrder.shipment?.awb,
    courier: currentOrder.shipment?.courierPartner,
    totalAmount: currentOrder.pricing.finalAmount,
  });

  const directWaLink = whatsapp.createDirectWaLink(currentOrder.customer.phone, waTemplate.rawText);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#222911]/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#FAF4EC] border-2 border-[#43501D] rounded-3xl shadow-2xl p-6 sm:p-8 overflow-hidden my-auto text-[#242117]">

        <button
          onClick={handleClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#F6E9DB] hover:bg-[#EFE0CF] text-[#43501D] flex items-center justify-center cursor-pointer transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Celebration Header */}
        <div className="text-center space-y-3 mb-6">
          <div className="flex justify-center mb-2">
            <ModernFolkLogo variant="icon" className="w-12 h-14" />
          </div>

          <div className="inline-flex items-center gap-2 bg-[#EDF0E6] text-[#43501D] border border-[#A7B08A] px-3 py-1 rounded-full text-xs font-bold">
            <CheckCircle2 className="w-4 h-4 text-[#C65A24]" />
            <span>ORDER CONFIRMED</span>
          </div>

          <h3 className="font-serif-luxury text-2xl sm:text-3xl font-normal text-[#242117]">
            Your Ritual Has Begun
          </h3>
          <p className="text-sm text-[#4A4335] max-w-md mx-auto">
            Namaste <strong>{currentOrder.customer.name || 'Friend'}</strong>, thank you for welcoming <strong>MODERN FOLK</strong> into your daily ritual.
          </p>
        </div>

        {/* Details Box */}
        <div className="bg-[#F6E9DB] rounded-2xl p-4 sm:p-5 border border-[#D4C5B0] space-y-4 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#D4C5B0] text-xs">
            <div>
              <span className="text-[#5C5544]">Order ID: </span>
              <strong className="text-[#242117] font-mono">{currentOrder.orderId}</strong>
            </div>
            <div>
              <span className="text-[#5C5544]">Payment: </span>
              <span className="text-[#43501D] font-bold uppercase">
                {currentOrder.paymentMethod === 'razorpay' ? 'Razorpay (Paid Online)' : currentOrder.paymentMethod}
              </span>
              <span className="text-[#5C5544] ml-1">
                ({currentOrder.pricing?.currency || '₹'}{currentOrder.pricing.finalAmount})
              </span>
            </div>
            {currentOrder.paymentId && (
              <div className="w-full pt-1 text-[11px] text-[#5C5544] font-mono flex items-center justify-between">
                <span>Razorpay Payment Ref:</span>
                <span className="text-[#43501D] font-semibold">{currentOrder.paymentId}</span>
              </div>
            )}
          </div>

          <div className="flex items-start gap-3 bg-white p-3.5 rounded-xl border border-[#E5D8C7]">
            <div className="w-10 h-10 rounded-xl bg-[#2D4A5A]/10 border border-[#2D4A5A]/25 flex items-center justify-center text-[#2D4A5A] shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div className="text-xs space-y-1 flex-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#242117]">
                  Courier: {currentOrder.shipment?.courierPartner}
                </span>
                <span className="bg-[#EDF0E6] text-[#43501D] text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-[#A7B08A]">
                  AWB GENERATED
                </span>
              </div>
              <p className="text-[#5C5544] font-mono text-[11px]">
                Tracking #: <strong className="text-[#43501D]">{currentOrder.shipment?.awb}</strong>
              </p>
              <p className="text-[#4A4335] text-[11px]">
                Estimated Delivery: <strong className="text-[#C65A24]">{currentOrder.shipment?.estimatedDelivery}</strong> to {currentOrder.customer.city || 'Destination'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#5C5544] pt-1">
            <MapPin className="w-4 h-4 text-[#C65A24] shrink-0" />
            <span className="truncate">
              Deliver to: {currentOrder.customer.address}, {currentOrder.customer.city}, {currentOrder.customer.state} - {currentOrder.customer.pincode}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
          <button
            type="button"
            onClick={() => setIsShiprocketModalOpen(true)}
            className="bg-white hover:bg-[#F6E9DB] text-[#2D4A5A] font-bold text-xs sm:text-sm py-3 px-4 rounded-full border border-[#D4C5B0] transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Truck className="w-4 h-4 text-[#2D4A5A]" />
            <span>Track on Shiprocket &rarr;</span>
          </button>

          <a
            href={directWaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="glow-btn-green text-[#F6E9DB] font-bold text-xs sm:text-sm py-3 px-4 rounded-full transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Open WhatsApp Update</span>
          </a>
        </div>

        <button
          type="button"
          onClick={handleClose}
          className="w-full text-center text-xs text-[#5C5544] hover:text-[#242117] py-2 cursor-pointer"
        >
          Close &amp; Return to Store
        </button>

      </div>
    </div>
  );
}
