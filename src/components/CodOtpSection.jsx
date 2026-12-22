import React, { useState, useEffect } from 'react';
import { ShieldCheck, CheckCircle2, AlertTriangle, Zap } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function CodOtpSection({ onOtpVerified }) {
  const { customer, setCustomer, pricing, setPaymentMethod } = useShop();
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [userOtp, setUserOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [timer, setTimer] = useState(60);
  const [error, setError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  const handleSendOtp = () => {
    if (!customer.phone || customer.phone.length < 10) {
      setError('Please enter a valid 10-digit Indian mobile number');
      return;
    }
    setError('');
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(code);
    setOtpSent(true);
    setTimer(60);
  };

  useEffect(() => {
    let interval = null;
    if (otpSent && timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [otpSent, timer]);

  const handleVerifyOtp = () => {
    if (userOtp !== generatedOtp) {
      setError('Invalid OTP entered. Please check the code.');
      return;
    }
    setError('');
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      onOtpVerified('cod');
    }, 1000);
  };

  return (
    <div className="space-y-5 text-[#242117]">

      {/* Prepaid Upsell */}
      <div className="bg-[#43501D] text-[#F6E9DB] border border-[#333D15] rounded-2xl p-3.5 flex items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-2.5">
          <Zap className="w-5 h-5 text-[#C65A24] shrink-0" />
          <div className="text-xs">
            <span className="font-bold text-[#F6E9DB] block">
              Switch to 1-Click UPI &amp; Save Extra ₹30
            </span>
            <span className="text-[#F6E9DB]/80 block">
              Prepaid orders dispatch within 12 hours via Blue Dart Air Priority.
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPaymentMethod('upi')}
          className="bg-[#C65A24] hover:bg-[#AD4B1B] text-[#FAF4EC] text-xs font-bold px-3.5 py-2 rounded-full transition-all shrink-0 cursor-pointer shadow-sm"
        >
          Pay UPI
        </button>
      </div>

      {/* OTP Delivery Simulator */}
      {otpSent && (
        <div className="bg-[#FAF4EC] border-2 border-[#C65A24] rounded-2xl p-4 shadow-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#43501D] animate-ping" />
              <span className="text-xs font-bold text-[#43501D] uppercase tracking-wider">
                SMS OTP Delivered to +91 {customer.phone}
              </span>
            </div>
            <span className="text-xs font-mono font-black bg-[#43501D] text-[#F6E9DB] px-2.5 py-1 rounded-md">
              {generatedOtp}
            </span>
          </div>
          <div className="mt-2.5 flex items-center justify-between">
            <p className="text-[11px] text-[#5C5544]">
              Enter code <strong className="text-[#242117] font-mono">{generatedOtp}</strong> to confirm Cash on Delivery.
            </p>
            <button
              type="button"
              onClick={() => setUserOtp(generatedOtp)}
              className="bg-[#C65A24] hover:bg-[#AD4B1B] text-[#FAF4EC] text-[11px] font-bold px-2.5 py-1 rounded-lg cursor-pointer"
            >
              Auto-Fill
            </button>
          </div>
        </div>
      )}

      {/* Form */}
      <div className="bg-white border border-[#E5D8C7] rounded-2xl p-5 space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#5C5544] mb-1.5">
            Registered Mobile Number (for Delivery OTP &amp; Updates)
          </label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <span className="absolute left-3.5 top-3 text-[#5C5544] text-sm font-semibold">+91</span>
              <input
                type="tel"
                maxLength={10}
                value={customer.phone}
                onChange={(e) => setCustomer((prev) => ({ ...prev, phone: e.target.value.replace(/\D/g, '') }))}
                placeholder="9876543210"
                className="w-full pl-12 pr-4 py-2.5 bg-[#FAF4EC] border border-[#D4C5B0] rounded-xl text-[#242117] text-sm focus:outline-none focus:border-[#43501D] font-mono"
              />
            </div>
            <button
              type="button"
              onClick={handleSendOtp}
              className="bg-[#F6E9DB] hover:bg-[#EFE0CF] text-[#43501D] text-xs font-bold px-4 rounded-xl border border-[#D4C5B0] transition-colors cursor-pointer"
            >
              {otpSent ? 'Resend' : 'Send Code'}
            </button>
          </div>
        </div>

        {otpSent && (
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#5C5544] mb-1.5">
              Enter 4-Digit Verification Code
            </label>
            <input
              type="text"
              maxLength={4}
              value={userOtp}
              onChange={(e) => setUserOtp(e.target.value)}
              placeholder="Enter OTP"
              className="w-full px-4 py-3 bg-[#FAF4EC] border border-[#D4C5B0] rounded-xl text-[#242117] text-center text-lg font-mono tracking-widest focus:outline-none focus:border-[#43501D]"
            />
            <div className="mt-2 flex items-center justify-between text-xs text-[#6B6350]">
              <span>{timer > 0 ? `Resend OTP in ${timer}s` : 'Code expired'}</span>
              {timer === 0 && (
                <button
                  type="button"
                  onClick={handleSendOtp}
                  className="text-[#43501D] hover:underline cursor-pointer font-semibold"
                >
                  Request New Code
                </button>
              )}
            </div>
          </div>
        )}

        {error && (
          <p className="text-xs text-[#C65A24] flex items-center gap-1.5 font-medium">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            <span>{error}</span>
          </p>
        )}
      </div>

      {/* Submit */}
      <button
        type="button"
        disabled={isVerifying || !otpSent || userOtp.length !== 4}
        onClick={handleVerifyOtp}
        className="w-full glow-btn-green text-[#F6E9DB] font-bold text-sm sm:text-base py-4 px-6 rounded-full transition-all shadow-md flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-45"
      >
        {isVerifying ? (
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 border-2 border-[#F6E9DB] border-t-transparent rounded-full animate-spin" />
            <span>Verifying OTP &amp; Assigning Courier...</span>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[#A7B08A]" />
            <span>Verify OTP &amp; Place COD Order &bull; ₹{pricing.finalAmount}</span>
          </div>
        )}
      </button>

      <div className="bg-[#F6E9DB] p-3 rounded-xl border border-[#E5D8C7] text-[11px] text-[#5C5544] flex items-start gap-2">
        <ShieldCheck className="w-4 h-4 text-[#43501D] shrink-0 mt-0.5" />
        <span>
          <strong>Anti-RTO Verification:</strong> We confirm every COD phone number by SMS OTP to preserve artisanal batch availability.
        </span>
      </div>
    </div>
  );
}
