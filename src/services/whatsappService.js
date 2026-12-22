// Automated WhatsApp Cart Recovery & Order Notification Service — MODERN FOLK

export class WhatsAppService {
  constructor() {
    this.storageKey = 'modernfolk_whatsapp_triggers';
    this.phoneKey = 'modernfolk_lead_phone';
    this.inMemoryTriggers = [];
    this.inMemoryLead = null;
  }

  saveLead(lead) {
    if (!lead || !lead.phone) return;
    const payload = {
      ...lead,
      updatedAt: new Date().toISOString(),
    };
    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem(this.phoneKey, JSON.stringify(payload));
      } catch (e) {}
    } else {
      this.inMemoryLead = payload;
    }
  }

  getLead() {
    if (typeof localStorage !== 'undefined') {
      try {
        return JSON.parse(localStorage.getItem(this.phoneKey) || 'null');
      } catch {
        return null;
      }
    }
    return this.inMemoryLead;
  }

  getTemplate15MinReminder(customer, bundle) {
    const name = customer?.name?.trim() || 'Friend';
    const bundleName = bundle?.name || 'MODERN FOLK Complete Ritual Set';
    return {
      type: '15_MIN_REMINDER',
      title: '15-Min Cart Abandonment Reminder',
      triggerCondition: 'Triggered 15 mins after cart abandoned without checkout',
      message: `Hi ${name}! 🌿 We noticed you left your *${bundleName}* in your bag at MODERN FOLK.\n\nSmall daily rituals restore everyday balance. Our slow-cured Ayurvedic & Asian wellness batch is crafted in small runs.\n\nTap below to complete your ritual with *FREE Express Delivery*:\n👉 https://modernfolk.in/checkout?ref=wa15m`,
      rawText: `Hi ${name}! We noticed you left your ${bundleName} in your MODERN FOLK bag. Complete your ritual here: https://modernfolk.in/checkout?ref=wa15m`,
    };
  }

  getTemplate4HourOffer(customer) {
    const name = customer?.name?.trim() || 'Friend';
    return {
      type: '4_HOUR_RELIEF50',
      title: '4-Hour Exclusive ₹50 OFF Coupon (RELIEF50)',
      triggerCondition: 'Triggered 4 hours after initial abandonment if still unpurchased',
      message: `Special gift for ${name} from MODERN FOLK 🎁\n\nExperience calm, tension-free days shaped by Ayurveda & Asian living. Use code *RELIEF50* to claim ₹50 instant off (or *RITUAL15* for 15% off):\n👉 https://modernfolk.in/checkout?coupon=RELIEF50&ref=wa4h`,
      rawText: `Special gift for ${name} from MODERN FOLK! Use code RELIEF50 here: https://modernfolk.in/checkout?coupon=RELIEF50&ref=wa4h`,
    };
  }

  getTemplateOrderConfirmation(orderData) {
    const { orderId, customer, bundle, product, awb, totalAmount } = orderData;
    const name = customer?.name?.trim() || 'Friend';
    const productName = bundle?.name || product?.name || 'MODERN FOLK Herbal Tapper';
    return {
      type: 'ORDER_CONFIRMED',
      title: 'Order Confirmation & Courier Tracking',
      triggerCondition: 'Triggered immediately upon successful payment or verified COD placement',
      message: `🎉 *Order Confirmed! #${orderId}*\n\nNamaste ${name}! Your MODERN FOLK order for *${productName}* (${totalAmount}) is verified.\n\n📦 *Courier Partner:* ${orderData.courier || 'Blue Dart / Delhivery'}\n🚚 *AWB Tracking #:* ${awb || 'Generating'}\n📍 *Dispatch Hub:* Modern Folk Central Hub (Next 24 Hrs)\n\nTrack live status:\n👉 https://modernfolk.in/track/${orderId}\n\nAyurveda & Asian Living — MODERN FOLK 🌿`,
      rawText: `MODERN FOLK Order #${orderId} Confirmed! AWB: ${awb}. Track: https://modernfolk.in/track/${orderId}`,
    };
  }

  recordTrigger(triggerData) {
    const existing = this.getTriggers();
    const event = {
      id: `WAT-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      date: new Date().toLocaleDateString('en-IN'),
      status: 'SENT',
      ...triggerData,
    };
    existing.unshift(event);
    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem(this.storageKey, JSON.stringify(existing.slice(0, 30)));
      } catch (e) {}
    } else {
      this.inMemoryTriggers = existing.slice(0, 30);
    }
    return event;
  }

  getTriggers() {
    if (typeof localStorage !== 'undefined') {
      try {
        return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
      } catch {
        return [];
      }
    }
    return this.inMemoryTriggers;
  }

  clearTriggers() {
    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.removeItem(this.storageKey);
      } catch (e) {}
    }
    this.inMemoryTriggers = [];
  }

  createDirectWaLink(phone, message) {
    const cleanPhone = String(phone || '').replace(/[^0-9]/g, '');
    const targetPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
    return `https://wa.me/${targetPhone}?text=${encodeURIComponent(message)}`;
  }
}

export const whatsapp = new WhatsAppService();
