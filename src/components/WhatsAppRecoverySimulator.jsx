import React, { useState, useEffect } from 'react';
import {
  X,
  MessageSquare,
  Send,
  Clock,
  Tag,
  CheckCircle2,
  ExternalLink,
  Trash2,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { whatsapp } from '../services/whatsappService';

export default function WhatsAppRecoverySimulator() {
  const {
    isWhatsAppDrawerOpen,
    setIsWhatsAppDrawerOpen,
    customer,
    selectedProduct,
    applyCouponCode,
    openCheckoutWithProduct,
  } = useShop();

  const [activeTab, setActiveTab] = useState('templates');
  const [triggersList, setTriggersList] = useState([]);
  const [toastMessage, setToastMessage] = useState('');

  const lead = whatsapp.getLead() || customer;

  useEffect(() => {
    if (isWhatsAppDrawerOpen) {
      setTriggersList(whatsapp.getTriggers());
    }
  }, [isWhatsAppDrawerOpen]);

  if (!isWhatsAppDrawerOpen) return null;

  const t15m = whatsapp.getTemplate15MinReminder(lead, selectedProduct);
  const t4h = whatsapp.getTemplate4HourOffer(lead, selectedProduct);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const dispatchTrigger = (template) => {
    whatsapp.recordTrigger({
      type: template.type,
      title: template.title,
      message: template.message,
      recipientPhone: lead?.phone || '9876543210',
      recipientName: lead?.name || 'Valued Buyer',
    });
    setTriggersList(whatsapp.getTriggers());
    showToast(`Dispatched ${template.title} via WhatsApp API!`);
  };

  const clearLogs = () => {
    whatsapp.clearTriggers();
    setTriggersList([]);
    showToast('Trigger logs cleared');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#222911]/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-[#FAF4EC] border border-[#43501D]/40 rounded-3xl shadow-2xl p-5 sm:p-7 overflow-hidden my-auto max-h-[90vh] flex flex-col text-[#242117]">

        <div className="flex items-center justify-between pb-4 border-b border-[#E5D8C7]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EDF0E6] border border-[#A7B08A] flex items-center justify-center text-[#43501D]">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-[#242117] flex items-center gap-2">
                MODERN FOLK WhatsApp Recovery Engine
                <span className="text-[10px] bg-[#43501D] text-[#F6E9DB] font-bold px-2.5 py-0.5 rounded-full uppercase">
                  Active
                </span>
              </h3>
              <p className="text-xs text-[#5C5544]">
                15-Min Cart Reminder &bull; 4-Hour RITUAL15 / RELIEF50 Coupon Nudge
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsWhatsAppDrawerOpen(false)}
            className="w-8 h-8 rounded-full bg-[#F6E9DB] hover:bg-[#EFE0CF] text-[#43501D] flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-2 pt-4 pb-2">
          <button
            onClick={() => setActiveTab('templates')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
              activeTab === 'templates'
                ? 'bg-[#43501D] text-[#F6E9DB]'
                : 'bg-[#F6E9DB] text-[#5C5544] hover:text-[#242117]'
            }`}
          >
            Automated Trigger Templates (2)
          </button>
          <button
            onClick={() => setActiveTab('logs')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'logs'
                ? 'bg-[#43501D] text-[#F6E9DB]'
                : 'bg-[#F6E9DB] text-[#5C5544] hover:text-[#242117]'
            }`}
          >
            <span>Trigger History</span>
            <span className="bg-white text-[#43501D] px-1.5 py-0.2 rounded-md font-mono text-[10px]">
              {triggersList.length}
            </span>
          </button>
        </div>

        {toastMessage && (
          <div className="my-2 p-2.5 bg-[#EDF0E6] border border-[#43501D]/40 rounded-xl text-xs text-[#43501D] font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#C65A24] shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}

        <div className="flex-1 overflow-y-auto py-3 space-y-4">
          {activeTab === 'templates' && (
            <div className="space-y-4">
              <div className="bg-white border border-[#E5D8C7] rounded-2xl p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#C65A24]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#C65A24]">
                      Trigger 1: 15-Minute Cart Reminder
                    </span>
                  </div>
                  <span className="text-[10px] text-[#6B6350] font-mono">
                    Condition: Inactivity &gt; 15 Mins
                  </span>
                </div>

                <div className="bg-[#222911] p-3.5 rounded-xl font-sans text-xs text-[#F6E9DB] leading-relaxed whitespace-pre-line relative">
                  <div className="absolute top-2 right-2 text-[10px] text-[#A7B08A] font-mono">
                    WhatsApp Business
                  </div>
                  {t15m.message}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <button
                    onClick={() => dispatchTrigger(t15m)}
                    className="glow-btn-green text-[#F6E9DB] text-xs font-bold py-2 px-4 rounded-full transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Simulate 15-Min Trigger</span>
                  </button>

                  <a
                    href={whatsapp.createDirectWaLink(lead?.phone || '9876543210', t15m.rawText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#43501D] hover:text-[#C65A24] flex items-center gap-1 underline underline-offset-2 font-medium"
                  >
                    <span>Test on WhatsApp Web</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="bg-white border border-[#E5D8C7] rounded-2xl p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4 text-[#43501D]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#43501D]">
                      Trigger 2: 4-Hour Exclusive ₹50 OFF (RELIEF50)
                    </span>
                  </div>
                  <span className="text-[10px] bg-[#F6E9DB] text-[#C65A24] px-2 py-0.5 rounded font-mono font-bold border border-[#D4C5B0]">
                    CODE: RELIEF50
                  </span>
                </div>

                <div className="bg-[#222911] p-3.5 rounded-xl font-sans text-xs text-[#F6E9DB] leading-relaxed whitespace-pre-line relative">
                  <div className="absolute top-2 right-2 text-[10px] text-[#A7B08A] font-mono">
                    WhatsApp Business
                  </div>
                  {t4h.message}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => dispatchTrigger(t4h)}
                      className="glow-btn-green text-[#F6E9DB] text-xs font-bold py-2 px-4 rounded-full transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Simulate 4-Hour Trigger</span>
                    </button>

                    <button
                      onClick={() => {
                        applyCouponCode('RELIEF50');
                        setIsWhatsAppDrawerOpen(false);
                        openCheckoutWithProduct(2);
                      }}
                      className="bg-[#C65A24] hover:bg-[#AD4B1B] text-[#FAF4EC] text-xs font-bold py-2 px-3.5 rounded-full transition-colors cursor-pointer"
                    >
                      Claim RELIEF50
                    </button>
                  </div>

                  <a
                    href={whatsapp.createDirectWaLink(lead?.phone || '9876543210', t4h.rawText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#43501D] hover:text-[#C65A24] flex items-center gap-1 underline underline-offset-2 font-medium"
                  >
                    <span>Test on WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'logs' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-[#5C5544] pb-1">
                <span>Webhook Dispatches ({triggersList.length})</span>
                {triggersList.length > 0 && (
                  <button
                    onClick={clearLogs}
                    className="text-[#C65A24] hover:underline flex items-center gap-1 cursor-pointer font-medium"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Clear History
                  </button>
                )}
              </div>

              {triggersList.length === 0 ? (
                <div className="text-center py-12 text-[#6B6350] text-xs">
                  No automated triggers dispatched yet. Click "Simulate Trigger" above to test.
                </div>
              ) : (
                triggersList.map((log) => (
                  <div
                    key={log.id}
                    className="bg-white border border-[#E5D8C7] rounded-xl p-3.5 text-xs space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#43501D] font-mono">
                        {log.title}
                      </span>
                      <span className="text-[10px] text-[#6B6350] font-mono">
                        {log.timestamp} &bull; {log.date}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#4A4335]">
                      Recipient: <strong>{log.recipientName}</strong> (+91 {log.recipientPhone})
                    </p>
                    <div className="bg-[#FAF4EC] p-2 rounded-lg text-[11px] text-[#5C5544] font-mono truncate border border-[#E5D8C7]">
                      {log.message.replace(/\n/g, ' ')}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
