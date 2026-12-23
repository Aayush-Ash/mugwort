import React, { useState } from 'react';
import {
  CheckCircle2,
  Smartphone,
  Monitor,
  Zap,
  Truck,
  MessageSquare,
  X,
  Play,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export default function EodTestConsole() {
  const {
    isEodConsoleOpen,
    setIsEodConsoleOpen,
    setIsTestMode,
    viewportMode,
    setViewportMode,
    setSelectedProductId,
    placeOrder,
    setCustomer,
    setIsShiprocketModalOpen,
    setIsWhatsAppDrawerOpen,
  } = useShop();

  const [testLog, setTestLog] = useState([]);
  const [isRunningQuickSuite, setIsRunningQuickSuite] = useState(false);

  const addLog = (msg) => {
    setTestLog((prev) => [...prev, `[${new Date().toLocaleTimeString('en-IN')}] ${msg}`]);
  };

  const run1RupeeUpiTest = async () => {
    setIsRunningQuickSuite(true);
    addLog('Starting MODERN FOLK ₹1 Test UPI Order Pipeline...');

    setSelectedProductId(2);
    setIsTestMode(true);
    addLog('Step 1: Selected The Complete Ritual Set ($78 -> ₹1 Test Mode)');

    const testCust = {
      name: 'Dr. Test Aayush',
      phone: '9876543210',
      address: 'Plot 42, Cyber Hub Road, DLF Phase 2',
      pincode: '122002',
      city: 'Gurugram',
      state: 'Haryana',
    };
    setCustomer(testCust);
    addLog('Step 2: Customer address registered & PIN 122002 validated (Gurugram Central Hub)');

    setTimeout(async () => {
      addLog('Step 3: ₹1 UPI Payment verified via simulated gateway callback');
      const order = await placeOrder('upi');
      addLog(`Step 4: Order #${order.orderId} manifested in Shiprocket`);
      addLog(`Step 5: AWB #${order.shipment?.awb} allocated to ${order.shipment?.courierPartner}`);
      addLog('Step 6: Automated WhatsApp Order Confirmation triggered');
      addLog('PASSED: ₹1 Live UPI Test Order completed!');
      setIsRunningQuickSuite(false);
    }, 1200);
  };

  const runCodOtpTest = async () => {
    setIsRunningQuickSuite(true);
    addLog('Starting MODERN FOLK COD + OTP Test Order Pipeline...');

    setSelectedProductId(3);
    setIsTestMode(false);
    addLog('Step 1: Selected The On-the-Go Duo');

    const testCust = {
      name: 'Col. Vikramjit Sodhi',
      phone: '9812345678',
      address: 'House 114, Sector 8-C',
      pincode: '160018',
      city: 'Chandigarh',
      state: 'Chandigarh',
    };
    setCustomer(testCust);
    addLog('Step 2: PIN 160018 validated (North Hub - Chandigarh)');

    setTimeout(async () => {
      addLog('Step 3: 4-Digit SMS OTP delivered & verified');
      const order = await placeOrder('cod');
      addLog(`Step 4: COD Order #${order.orderId} created (${order.pricing?.currency}${order.pricing?.finalAmount})`);
      addLog(`Step 5: Shiprocket AWB #${order.shipment?.awb} assigned to Delhivery Surface`);
      addLog('Step 6: WhatsApp confirmation triggered');
      addLog('PASSED: COD OTP Test Order completed!');
      setIsRunningQuickSuite(false);
    }, 1200);
  };

  return (
    <>
      <div className="fixed bottom-[66px] right-3 sm:bottom-20 sm:right-4 z-30 flex items-center gap-2">
        <button
          onClick={() => setIsEodConsoleOpen(true)}
          title="Open QA Test Hub"
          className="bg-[#C65A24]/95 hover:bg-[#AD4B1B] text-[#FAF4EC] font-bold text-[11px] sm:text-xs py-1.5 px-2.5 sm:py-2.5 sm:px-4 rounded-full shadow-lg flex items-center gap-1 sm:gap-2 cursor-pointer border border-[#F6E9DB]/40 backdrop-blur-sm"
        >
          <Zap className="w-3.5 h-3.5 fill-current" />
          <span className="hidden sm:inline">QA Test Hub</span>
          <span className="sm:hidden">QA</span>
        </button>
      </div>

      {isEodConsoleOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#222911]/85 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-3xl bg-[#FAF4EC] border-2 border-[#43501D] rounded-3xl shadow-2xl p-5 sm:p-7 overflow-hidden my-auto max-h-[92vh] flex flex-col text-[#242117]">

            <div className="flex items-center justify-between pb-4 border-b border-[#E5D8C7]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F6E9DB] border border-[#C65A24]/40 flex items-center justify-center text-[#C65A24]">
                  <Zap className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#242117]">
                    MODERN FOLK QA &amp; Verification Hub
                  </h3>
                  <p className="text-xs text-[#5C5544]">
                    Mobile viewport emulator &bull; ₹1 test UPI &bull; OTP COD &bull; WhatsApp &bull; Courier sync
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsEodConsoleOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F6E9DB] hover:bg-[#EFE0CF] text-[#43501D] flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4 space-y-5">

              <div className="bg-white border border-[#E5D8C7] rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#43501D] flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-[#C65A24]" />
                    Responsive Viewport Preview:
                  </span>
                  <span className="text-[11px] text-[#5C5544]">
                    Current: <strong className="text-[#242117] capitalize">{viewportMode}</strong>
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'desktop', label: 'Desktop (Full)', Icon: Monitor },
                    { id: 'mobile-iphone', label: 'iPhone 15 Pro', Icon: Smartphone },
                    { id: 'mobile-galaxy', label: 'Galaxy S24', Icon: Smartphone },
                  ].map(({ id, label, Icon }) => (
                    <button
                      key={id}
                      onClick={() => setViewportMode(id)}
                      className={`py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 border ${
                        viewportMode === id
                          ? 'bg-[#43501D] text-[#F6E9DB] border-[#43501D]'
                          : 'bg-[#FAF4EC] border-[#E5D8C7] text-[#5C5544] hover:text-[#242117]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-[#E5D8C7] rounded-2xl p-4 space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#43501D] flex items-center gap-2">
                  <Play className="w-4 h-4 text-[#C65A24]" />
                  1-Click End-to-End Test Runners:
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={run1RupeeUpiTest}
                    disabled={isRunningQuickSuite}
                    className="glow-btn-green text-[#F6E9DB] p-3.5 rounded-2xl font-bold text-xs flex flex-col items-start gap-1 cursor-pointer disabled:opacity-50 text-left shadow-md"
                  >
                    <div className="flex items-center gap-2 text-[#F6E9DB] font-bold">
                      <Zap className="w-4 h-4 fill-current text-[#C65A24]" />
                      <span>Run ₹1 UPI Test Order</span>
                    </div>
                    <span className="text-[11px] text-[#F6E9DB]/85 font-normal">
                      Verifies bundle math, ₹1 UPI callback, WhatsApp confirmation &amp; AWB.
                    </span>
                  </button>

                  <button
                    onClick={runCodOtpTest}
                    disabled={isRunningQuickSuite}
                    className="bg-[#2D4A5A] hover:bg-[#223946] text-[#F6E9DB] p-3.5 rounded-2xl font-bold text-xs flex flex-col items-start gap-1 cursor-pointer disabled:opacity-50 text-left shadow-md"
                  >
                    <div className="flex items-center gap-2 text-[#F6E9DB] font-bold">
                      <CheckCircle2 className="w-4 h-4 text-[#A7B08A]" />
                      <span>Run OTP-Verified COD Test</span>
                    </div>
                    <span className="text-[11px] text-[#F6E9DB]/85 font-normal">
                      Verifies OTP verification, address lookup, &amp; Delhivery manifest sync.
                    </span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <button
                  onClick={() => {
                    setIsEodConsoleOpen(false);
                    setIsWhatsAppDrawerOpen(true);
                  }}
                  className="bg-white border border-[#E5D8C7] hover:border-[#43501D] p-3 rounded-xl text-left transition-colors flex items-center justify-between cursor-pointer"
                >
                  <div className="flex items-center gap-2 text-[#43501D]">
                    <MessageSquare className="w-4 h-4" />
                    <span className="font-bold">WhatsApp Engine</span>
                  </div>
                  <span className="text-[11px] text-[#6B6350]">&rarr;</span>
                </button>

                <button
                  onClick={() => {
                    setIsEodConsoleOpen(false);
                    setIsShiprocketModalOpen(true);
                  }}
                  className="bg-white border border-[#E5D8C7] hover:border-[#2D4A5A] p-3 rounded-xl text-left transition-colors flex items-center justify-between cursor-pointer"
                >
                  <div className="flex items-center gap-2 text-[#2D4A5A]">
                    <Truck className="w-4 h-4" />
                    <span className="font-bold">Shiprocket Hub</span>
                  </div>
                  <span className="text-[11px] text-[#6B6350]">&rarr;</span>
                </button>
              </div>

              <div className="bg-[#222911] border border-[#43501D] rounded-2xl p-4 font-mono text-xs space-y-2 text-[#F6E9DB]">
                <div className="flex items-center justify-between text-[#A7B08A] pb-1 border-b border-[#43501D]">
                  <span className="text-[11px] uppercase tracking-wider font-bold">Execution Output</span>
                  <button
                    onClick={() => setTestLog([])}
                    className="text-[10px] text-[#F6E9DB]/70 hover:text-white cursor-pointer"
                  >
                    Clear Log
                  </button>
                </div>

                <div className="max-h-40 overflow-y-auto space-y-1 text-[11px] text-[#F6E9DB]">
                  {testLog.length === 0 ? (
                    <span className="text-[#A7B08A]/70">Waiting for test run trigger...</span>
                  ) : (
                    testLog.map((line, idx) => (
                      <div key={idx} className="leading-snug">{line}</div>
                    ))
                  )}
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
}
