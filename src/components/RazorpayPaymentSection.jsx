import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Lock,
  CreditCard,
  Smartphone,
  Building2,
  Wallet,
  AlertCircle,
  Loader2,
  Zap,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

function loadRazorpaySdk() {
  return new Promise((resolve) => {
    if (typeof window !== 'undefined' && window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function RazorpayPaymentSection({ onPaymentSuccess }) {
  const {
    pricing,
    selectedProduct,
    selectedColor,
    customer,
    isTestMode,
    setIsTestMode,
    currency,
  } = useShop();

  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [sdkLoaded, setSdkLoaded] = useState(false);
  const [apiConfig, setApiConfig] = useState({ configured: null, message: '' });

  const getInrAmount = () => {
    if (isTestMode) return 1;
    if (currency === '₹') return pricing.finalAmount;

    const baseUsd = pricing.finalAmount;
    if (baseUsd === 48) return 3999;
    if (baseUsd === 78) return 6499;
    if (baseUsd === 56) return 4699;
    return Math.round(baseUsd * 83.3);
  };

  const inrAmount = getInrAmount();

  useEffect(() => {
    let isMounted = true;

    loadRazorpaySdk().then((loaded) => {
      if (isMounted) setSdkLoaded(loaded);
    });

    fetch('/api/payment-config')
      .then((res) => res.json())
      .then((data) => {
        if (isMounted) setApiConfig(data);
      })
      .catch(() => {
        if (isMounted) setApiConfig({ configured: false, message: 'Server not reachable' });
      });

    return () => { isMounted = false; };
  }, []);

  const handlePayWithRazorpay = async () => {
    setErrorMessage('');
    setIsProcessing(true);

    if (!sdkLoaded && !window.Razorpay) {
      const loaded = await loadRazorpaySdk();
      if (!loaded) {
        setIsProcessing(false);
        setErrorMessage('Failed to load Razorpay payment gateway. Please check your internet connection.');
        return;
      }
      setSdkLoaded(true);
    }

    try {
      const orderPayload = {
        amount: inrAmount,
        currency: 'INR',
        receipt: `mf_${Date.now()}`,
        notes: {
          customerName: customer.name || 'Modern Folk Guest',
          customerPhone: customer.phone || '',
          product: selectedProduct.name,
          color: selectedColor,
        },
      };

      const orderRes = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      });

      const orderData = await orderRes.json();

      if (!orderRes.ok || !orderData.success) {
        setIsProcessing(false);
        setErrorMessage(
          orderData.message ||
            'Razorpay API keys are not configured in your .env file. Please check RAZORPAY_SETUP.md.'
        );
        return;
      }

      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency || 'INR',
        name: 'MODERN FOLK',
        description: `${selectedProduct.name} — ${selectedColor}`,
        image: '/assets/mora-mori/product_hammer_single.png',
        order_id: orderData.orderId,
        prefill: {
          name: customer.name || '',
          email: customer.email || `${customer.phone || 'guest'}@modernfolk.in`,
          contact: customer.phone || '',
        },
        notes: {
          color: selectedColor,
          pincode: customer.pincode,
        },
        theme: {
          color: '#43501D',
        },
        modal: {
          ondismiss: () => {
            setIsProcessing(false);
            setErrorMessage('Payment window closed. You can retry whenever you are ready.');
          },
        },
        handler: async (response) => {
          try {
            setIsProcessing(true);

            const verifyRes = await fetch('/api/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            const verifyData = await verifyRes.json();

            if (verifyRes.ok && verifyData.success) {
              onPaymentSuccess('razorpay', {
                paymentId: response.razorpay_payment_id,
                orderId: response.razorpay_order_id,
              });
            } else {
              setIsProcessing(false);
              setErrorMessage(verifyData.message || 'Payment signature verification failed.');
            }
          } catch (err) {
            console.error('Error verifying payment:', err);
            setIsProcessing(false);
            setErrorMessage('Network error during payment verification.');
          }
        },
      };

      const rzpInstance = new window.Razorpay(options);

      rzpInstance.on('payment.failed', (response) => {
        setIsProcessing(false);
        setErrorMessage(
          `Payment Failed: ${response.error?.description || 'Your bank declined the transaction.'}`
        );
      });

      rzpInstance.open();
    } catch (err) {
      console.error('Razorpay initialization error:', err);
      setIsProcessing(false);
      setErrorMessage(err.message || 'An unexpected error occurred while initiating payment.');
    }
  };

  const handleSimulatePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onPaymentSuccess('razorpay', {
        paymentId: `pay_sim_${Date.now()}`,
        orderId: `MF-${Date.now().toString().slice(-6)}`,
        simulated: true,
      });
    }, 1200);
  };

  return (
    <div className="space-y-5 text-[#242117]">
      <div className="bg-[#F6E9DB] border border-[#D4C5B0] rounded-2xl p-3 flex items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-[#C65A24]" />
          <div>
            <span className="text-xs font-bold text-[#242117] block">
              ₹1 Live Payment Test Mode
            </span>
            <span className="text-[11px] text-[#5C5544] block">
              Set order amount to ₹1.00 to verify live Razorpay UPI &amp; card flow
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsTestMode(!isTestMode)}
          className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
            isTestMode
              ? 'bg-[#43501D] text-[#F6E9DB] border-[#43501D] shadow-sm'
              : 'bg-white text-[#5C5544] border-[#D4C5B0] hover:bg-[#FAF4EC]'
          }`}
        >
          {isTestMode ? 'ON (₹1 Mode)' : 'OFF (Full Price)'}
        </button>
      </div>

      {apiConfig.configured === false && (
        <div className="bg-[#FCF3E7] border border-[#C65A24]/45 rounded-2xl p-3.5 space-y-2 shadow-xs">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-[#C65A24] shrink-0 mt-0.5" />
            <div className="text-xs text-[#5C3A21]">
              <span className="font-bold block text-[#3E2410]">
                Razorpay API Keys Pending in .env
              </span>
              <span>
                To accept live payments, set <code>RAZORPAY_KEY_ID</code> and <code>RAZORPAY_KEY_SECRET</code> in <code>.env</code>.
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-[#E6CDB4] text-[11px]">
            <span className="text-[#6B4E35]">Demo walkthrough available:</span>
            <button
              type="button"
              onClick={handleSimulatePayment}
              className="text-[#43501D] font-bold hover:underline cursor-pointer flex items-center gap-1"
            >
              Simulate Order Confirmation &rarr;
            </button>
          </div>
        </div>
      )}

      <div className="p-4 rounded-2xl bg-white border border-[#E5D8C7] shadow-xs space-y-3">
        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5C5544] block">
          Supported Instant Payment Channels:
        </span>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <div className="p-2.5 rounded-xl bg-[#FAF4EC] border border-[#E5D8C7] flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#F6E9DB] flex items-center justify-center shrink-0">
              <Smartphone className="w-3.5 h-3.5 text-[#43501D]" />
            </div>
            <div className="text-[11px]">
              <span className="font-bold block text-[#242117]">UPI</span>
              <span className="text-[10px] text-[#6B6350]">GPay, PhonePe</span>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-[#FAF4EC] border border-[#E5D8C7] flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#F6E9DB] flex items-center justify-center shrink-0">
              <CreditCard className="w-3.5 h-3.5 text-[#43501D]" />
            </div>
            <div className="text-[11px]">
              <span className="font-bold block text-[#242117]">Cards</span>
              <span className="text-[10px] text-[#6B6350]">Visa, MC, RuPay</span>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-[#FAF4EC] border border-[#E5D8C7] flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#F6E9DB] flex items-center justify-center shrink-0">
              <Building2 className="w-3.5 h-3.5 text-[#43501D]" />
            </div>
            <div className="text-[11px]">
              <span className="font-bold block text-[#242117]">NetBanking</span>
              <span className="text-[10px] text-[#6B6350]">50+ Banks</span>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-[#FAF4EC] border border-[#E5D8C7] flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#F6E9DB] flex items-center justify-center shrink-0">
              <Wallet className="w-3.5 h-3.5 text-[#43501D]" />
            </div>
            <div className="text-[11px]">
              <span className="font-bold block text-[#242117]">Wallets / EMI</span>
              <span className="text-[10px] text-[#6B6350]">Paytm, Cred</span>
            </div>
          </div>
        </div>
      </div>

      {errorMessage && (
        <div className="p-3 rounded-xl bg-[#FDF2EC] border border-[#C65A24]/40 text-xs text-[#9C3E14] flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-[#C65A24] shrink-0 mt-0.5" />
          <div className="flex-1">
            <span className="font-bold block">Payment Notice:</span>
            <span>{errorMessage}</span>
          </div>
        </div>
      )}

      <div className="space-y-3">
        <button
          type="button"
          onClick={handlePayWithRazorpay}
          disabled={isProcessing}
          className={`w-full py-4 px-6 rounded-full font-bold text-sm flex items-center justify-center gap-2.5 transition-all shadow-md cursor-pointer ${
            isProcessing
              ? 'bg-[#6F7B4E] text-[#F6E9DB]/80 cursor-wait'
              : 'glow-btn-green text-[#F6E9DB] hover:shadow-lg'
          }`}
        >
          {isProcessing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Connecting to Razorpay...</span>
            </>
          ) : (
            <>
              <Lock className="w-4 h-4 stroke-[2.2]" />
              <span>Pay with Razorpay &bull; ₹{inrAmount.toLocaleString('en-IN')}</span>
            </>
          )}
        </button>

        <div className="flex items-center justify-center gap-4 text-[11px] text-[#5C5544]">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#43501D]" />
            256-Bit SSL Encryption
          </span>
          <span>&bull;</span>
          <span>RBI Authorized</span>
          <span>&bull;</span>
          <span>Instant Air Courier Dispatch</span>
        </div>
      </div>
    </div>
  );
}
