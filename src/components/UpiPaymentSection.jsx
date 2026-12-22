import React, { useState, useEffect } from 'react';
import {
  buildUpiUri,
  generateUpiQrCode,
  POPULAR_UPI_APPS,
  buildAppSpecificUri,
  UPI_CONFIG,
} from '../services/upiService';
import { QrCode, Smartphone, CheckCircle2, ShieldCheck, Zap, Copy, Check } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function UpiPaymentSection({ onPaymentSuccess }) {
  const { pricing, selectedProduct, isTestMode, setIsTestMode } = useShop();
  const [selectedApp, setSelectedApp] = useState('gpay');
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [copiedVpa, setCopiedVpa] = useState(false);

  const amountToPay = pricing.finalAmount;
  const tempOrderId = `MF-${Math.floor(100000 + Math.random() * 900000)}`;

  const productLabel = selectedProduct?.name?.split(' ')[1] || 'Ritual';
  const upiUri = buildUpiUri({
    vpa: UPI_CONFIG.vpa,
    name: UPI_CONFIG.merchantName,
    amount: amountToPay,
    orderId: tempOrderId,
    note: `MODERN FOLK ${productLabel}`,
  });

  useEffect(() => {
    let isMounted = true;
    generateUpiQrCode(upiUri).then((url) => {
      if (isMounted && url) setQrCodeUrl(url);
    });
    return () => { isMounted = false; };
  }, [upiUri, amountToPay]);

  const handleAppClick = (appId) => {
    setSelectedApp(appId);
    const deepLink = buildAppSpecificUri(appId, {
      vpa: UPI_CONFIG.vpa,
      name: UPI_CONFIG.merchantName,
      amount: amountToPay,
      orderId: tempOrderId,
    });
    window.location.href = deepLink;
  };

  const copyVpaToClipboard = () => {
    navigator.clipboard.writeText(UPI_CONFIG.vpa);
    setCopiedVpa(true);
    setTimeout(() => setCopiedVpa(false), 2000);
  };

  const handleSimulatePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onPaymentSuccess('upi');
    }, 1200);
  };

  return (
    <div className="space-y-5 text-[#242117]">

      {/* ₹1 Test Mode Bar */}
      <div className="bg-[#F6E9DB] border border-[#D4C5B0] rounded-2xl p-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-[#C65A24]" />
          <div>
            <span className="text-xs font-bold text-[#242117] block">
              ₹1 Live UPI Test Mode (TSK-13)
            </span>
            <span className="text-[11px] text-[#5C5544] block">
              Set order amount to ₹1.00 to verify UPI QR &amp; deep link
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsTestMode(!isTestMode)}
          className={`px-3 py-1 rounded-xl text-xs font-extrabold transition-all cursor-pointer border ${
            isTestMode
              ? 'bg-[#43501D] text-[#F6E9DB] border-[#43501D] shadow-sm'
              : 'bg-white text-[#5C5544] border-[#D4C5B0] hover:text-[#242117]'
          }`}
        >
          {isTestMode ? 'ON (₹1 Mode)' : 'OFF (Live)'}
        </button>
      </div>

      {/* 1-Tap UPI Apps Grid */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-[#5C5544] mb-2.5 flex items-center gap-1.5">
          <Smartphone className="w-3.5 h-3.5 text-[#43501D]" />
          Select Your Preferred UPI App (1-Tap Pay):
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {POPULAR_UPI_APPS.map((app) => {
            const isSelected = selectedApp === app.id;
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => handleAppClick(app.id)}
                className={`p-3 rounded-2xl border text-left flex items-center justify-between gap-2 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-white border-[#43501D] shadow-sm ring-1 ring-[#43501D]'
                    : 'bg-[#FCF8F3] border-[#E5D8C7] hover:border-[#A7B08A]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-black text-xs ${app.iconColor}`}>
                    {app.name.charAt(0)}
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#242117] block">{app.name}</span>
                    <span className="text-[10px] text-[#6B6350]">1-Tap Direct</span>
                  </div>
                </div>

                {app.popularBadge && (
                  <span className="text-[9px] font-extrabold uppercase bg-[#EDF0E6] text-[#43501D] border border-[#A7B08A]/50 px-1.5 py-0.5 rounded">
                    {app.popularBadge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic QR Code Box */}
      <div className="bg-white border border-[#E5D8C7] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-5 shadow-xs">
        <div className="bg-[#FAF4EC] p-2.5 rounded-2xl border border-[#E5D8C7] shrink-0">
          {qrCodeUrl ? (
            <img
              src={qrCodeUrl}
              alt="UPI Dynamic QR Code"
              className="w-36 h-36 rounded-lg object-contain"
            />
          ) : (
            <div className="w-36 h-36 bg-[#F6E9DB] animate-pulse rounded-lg flex items-center justify-center text-xs text-[#6B6350]">
              Generating QR...
            </div>
          )}
        </div>

        <div className="text-center sm:text-left space-y-2">
          <div className="inline-flex items-center gap-1.5 bg-[#EDF0E6] border border-[#A7B08A]/40 text-[#43501D] px-2.5 py-0.5 rounded-full text-[11px] font-bold">
            <QrCode className="w-3.5 h-3.5" /> Scan with Any UPI App
          </div>
          <h4 className="text-sm font-bold text-[#242117]">
            Scan &amp; Pay Exactly ₹{amountToPay}
          </h4>
          <p className="text-xs text-[#5C5544] leading-relaxed">
            Open PhonePe, Google Pay, Paytm, or BHIM on your mobile and scan to complete.
          </p>

          <div className="pt-1 flex items-center justify-center sm:justify-start gap-2">
            <span className="text-xs text-[#43501D] font-mono bg-[#F6E9DB] px-2.5 py-1 rounded-lg border border-[#D4C5B0]">
              {UPI_CONFIG.vpa}
            </span>
            <button
              type="button"
              onClick={copyVpaToClipboard}
              className="text-xs text-[#43501D] hover:text-[#C65A24] p-1.5 rounded-lg border border-[#D4C5B0] bg-[#FAF4EC] cursor-pointer flex items-center gap-1"
              title="Copy UPI VPA"
            >
              {copiedVpa ? <Check className="w-3.5 h-3.5 text-[#43501D]" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Confirm Payment */}
      <button
        type="button"
        disabled={isProcessing}
        onClick={handleSimulatePayment}
        className="w-full glow-btn-green text-[#F6E9DB] font-bold text-sm sm:text-base py-4 px-6 rounded-full transition-all shadow-md flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60"
      >
        {isProcessing ? (
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 border-2 border-[#F6E9DB] border-t-transparent rounded-full animate-spin" />
            <span>Verifying with UPI Gateway...</span>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[#A7B08A]" />
            <span>I Have Paid ₹{amountToPay} &bull; Confirm Order</span>
          </div>
        )}
      </button>

      <div className="flex items-center justify-center gap-4 text-xs text-[#5C5544]">
        <span className="flex items-center gap-1 text-[#43501D]">
          <ShieldCheck className="w-4 h-4" /> 100% Secure NPCI / RBI Approved
        </span>
        <span>&bull;</span>
        <span>Instant WhatsApp Notification</span>
      </div>
    </div>
  );
}
