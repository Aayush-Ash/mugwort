import React, { useState } from 'react';
import {
  X,
  Truck,
  CheckCircle2,
  Search,
  Clock,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { shiprocket } from '../services/shiprocketService';
import { lookupPincode } from '../services/pincodeService';

export default function ShiprocketLogisticsModal() {
  const {
    isShiprocketModalOpen,
    setIsShiprocketModalOpen,
    currentOrder,
    activeTrackingShipment,
  } = useShop();

  const [testPin, setTestPin] = useState('560001');
  const [pinResult, setPinResult] = useState(null);
  const [isSearchingPin, setIsSearchingPin] = useState(false);

  if (!isShiprocketModalOpen) return null;

  const shipment = activeTrackingShipment || currentOrder?.shipment || shiprocket.getAllShipments()[0] || {
    orderId: 'MF-DEMO-982',
    awb: 'SR-BLU-492019482',
    courierPartner: 'Blue Dart Express (Air Priority)',
    status: 'MANIFESTED',
    provider: 'SHIPROCKET',
    destination: 'Bengaluru, Karnataka - 560001',
    estimatedDelivery: '2–3 Days',
    pickupLocation: 'Modern Folk India Central Hub, Sector 34, Gurugram, Haryana - 122001',
    events: [
      { status: 'ORDER_PLACED', title: 'Order Verified & Manifested', desc: 'Prepaid confirmed. Priority air routing assigned.', time: 'Just now', done: true },
      { status: 'MANIFEST_GENERATED', title: 'AWB Generated via Shiprocket API', desc: 'AWB #SR-BLU-492019482 printed on package label', time: '1 min ago', done: true },
      { status: 'READY_FOR_PICKUP', title: 'Ready for Courier Bagging', desc: 'Sealed herbal pouch & tapper packed in organic box', time: 'Within 4 hours', done: false },
      { status: 'IN_TRANSIT', title: 'In Transit to Regional Hub', desc: 'Moving towards destination hub', time: 'In 24-48 hours', done: false },
      { status: 'DELIVERED', title: 'Out for Doorstep Delivery', desc: 'Courier representative out for delivery', time: 'Est. 2-3 Days', done: false },
    ],
  };

  const handleTestPincodeLookup = async () => {
    setIsSearchingPin(true);
    const res = await lookupPincode(testPin);
    setPinResult(res);
    setIsSearchingPin(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#222911]/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-[#FAF4EC] border border-[#D4C5B0] rounded-3xl shadow-2xl p-5 sm:p-7 overflow-hidden my-auto max-h-[90vh] flex flex-col text-[#242117]">

        <div className="flex items-center justify-between pb-4 border-b border-[#E5D8C7]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#2D4A5A]/10 border border-[#2D4A5A]/30 flex items-center justify-center text-[#2D4A5A]">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-[#242117] flex items-center gap-2">
                MODERN FOLK Logistics &amp; Shiprocket Hub
                <span className="text-[10px] bg-[#2D4A5A] text-[#F6E9DB] font-bold px-2.5 py-0.5 rounded-full uppercase">
                  Synced
                </span>
              </h3>
              <p className="text-xs text-[#5C5544]">
                Automated AWB Generation &bull; Courier Allocation &bull; Real-time Pincode SLAs
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsShiprocketModalOpen(false)}
            className="w-8 h-8 rounded-full bg-[#F6E9DB] hover:bg-[#EFE0CF] text-[#43501D] flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-4 space-y-5">

          <div className="bg-white border border-[#E5D8C7] rounded-2xl p-4 sm:p-5 space-y-4 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E5D8C7] text-xs">
              <div>
                <span className="text-[#5C5544]">Logistics Provider: </span>
                <span className="font-bold text-[#2D4A5A] font-mono">SHIPROCKET API V2</span>
              </div>
              <div>
                <span className="text-[#5C5544]">AWB Tracking Number: </span>
                <span className="font-mono font-bold text-[#43501D] bg-[#EDF0E6] px-2 py-0.5 rounded border border-[#A7B08A]">
                  {shipment.awb}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="bg-[#FAF4EC] p-3 rounded-xl border border-[#E5D8C7]">
                <span className="text-[#6B6350] block text-[11px]">Assigned Courier</span>
                <strong className="text-[#242117] block mt-0.5">{shipment.courierPartner}</strong>
              </div>
              <div className="bg-[#FAF4EC] p-3 rounded-xl border border-[#E5D8C7]">
                <span className="text-[#6B6350] block text-[11px]">Dispatch Hub</span>
                <strong className="text-[#242117] block mt-0.5">Gurugram Central (Haryana)</strong>
              </div>
              <div className="bg-[#FAF4EC] p-3 rounded-xl border border-[#E5D8C7]">
                <span className="text-[#6B6350] block text-[11px]">Estimated Transit</span>
                <strong className="text-[#C65A24] block mt-0.5">{shipment.estimatedDelivery}</strong>
              </div>
            </div>

            <div className="pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#5C5544] mb-3">
                Live Shipment Event Timeline:
              </h4>

              <div className="space-y-3">
                {shipment.events.map((event, idx) => (
                  <div key={idx} className="flex items-start gap-3 relative">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                          event.done
                            ? 'bg-[#43501D] text-[#F6E9DB]'
                            : 'bg-[#F6E9DB] text-[#8D836D] border border-[#D4C5B0]'
                        }`}
                      >
                        {event.done ? <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.8]" /> : <Clock className="w-3.5 h-3.5" />}
                      </div>
                      {idx < shipment.events.length - 1 && (
                        <div className={`w-0.5 h-6 ${event.done ? 'bg-[#43501D]/60' : 'bg-[#E5D8C7]'}`} />
                      )}
                    </div>

                    <div className="text-xs flex-1 pb-1">
                      <div className="flex items-center justify-between">
                        <strong className={event.done ? 'text-[#242117]' : 'text-[#6B6350]'}>
                          {event.title}
                        </strong>
                        <span className="text-[10px] text-[#8D836D] font-mono">{event.time}</span>
                      </div>
                      <p className="text-[#5C5544] text-[11px] mt-0.5">{event.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white border border-[#E5D8C7] rounded-2xl p-4 sm:p-5 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#43501D] flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-[#2D4A5A]" />
              Pan-India Pincode Serviceability &amp; Courier SLA Simulator
            </h4>

            <div className="flex gap-2">
              <input
                type="text"
                maxLength={6}
                value={testPin}
                onChange={(e) => setTestPin(e.target.value.replace(/\D/g, ''))}
                placeholder="Enter 6-digit Indian PIN (e.g. 560001, 110001)"
                className="flex-1 px-3 py-2 bg-[#FAF4EC] border border-[#D4C5B0] rounded-xl text-[#242117] text-xs font-mono font-bold focus:outline-none focus:border-[#43501D]"
              />
              <button
                type="button"
                onClick={handleTestPincodeLookup}
                disabled={isSearchingPin || testPin.length !== 6}
                className="bg-[#2D4A5A] hover:bg-[#223946] disabled:opacity-50 text-[#F6E9DB] text-xs font-bold px-4 py-2 rounded-xl transition-colors cursor-pointer"
              >
                {isSearchingPin ? 'Checking...' : 'Check SLA'}
              </button>
            </div>

            <div className="flex flex-wrap gap-2 text-[11px]">
              <span className="text-[#6B6350]">Quick Test:</span>
              {[
                { label: 'Delhi (110001)', pin: '110001' },
                { label: 'Mumbai (400001)', pin: '400001' },
                { label: 'Bengaluru (560001)', pin: '560001' },
                { label: 'Kolkata (700001)', pin: '700001' },
              ].map((item) => (
                <button
                  key={item.pin}
                  onClick={() => {
                    setTestPin(item.pin);
                    lookupPincode(item.pin).then(setPinResult);
                  }}
                  className="text-[#2D4A5A] hover:underline bg-[#FAF4EC] px-2.5 py-0.5 rounded border border-[#D4C5B0] cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>

            {pinResult && (
              <div className="bg-[#EDF0E6] border border-[#A7B08A] rounded-xl p-3 text-xs space-y-1">
                <div className="flex items-center justify-between text-[#242117] font-bold">
                  <span>Destination: {pinResult.city}, {pinResult.state}</span>
                  <span className="text-[#43501D] font-mono">Serviceable (COD + Prepaid)</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px] text-[#4A4335] pt-1">
                  <span>Logistics Zone: <strong>{pinResult.zone}</strong></span>
                  <span>Estimated Delivery: <strong className="text-[#C65A24]">{pinResult.days}</strong></span>
                  <span>Primary Air Courier: <strong>Blue Dart Express</strong></span>
                  <span>COD Surface Courier: <strong>Delhivery Surface</strong></span>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
