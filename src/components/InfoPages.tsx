import React from 'react';
import { ArrowLeft, CheckCircle2, Clock, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import {
  FREE_DELIVERY_THRESHOLD_PKR,
  STANDARD_DELIVERY_FEE_PKR,
  STORE_CONTACT_EMAIL,
  WHATSAPP_DISPLAY_NUMBER,
} from '../data/catalog';
import { buildWhatsAppOrderUrl, formatPkr } from '../utils/format';

interface InfoPageProps {
  mode: 'about' | 'refund';
  onBackHome: () => void;
  onNavigateRoute: (path: string) => void;
}

export const InfoPages: React.FC<InfoPageProps> = ({
  mode,
  onBackHome,
  onNavigateRoute,
}) => {
  if (mode === 'about') {
    return (
      <section className="py-12 lg:py-16 bg-[#FBF9F5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#162D4C] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Pak Flowers Storefront</span>
          </button>

          <div className="space-y-3">
            <p className="text-xs font-medium uppercase tracking-wider text-[#8A6B3E]">
              About Us · ہمارے بارے میں
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#132238] leading-tight">
              Pak Flowers — Flagship Florist, Chocolatier &amp; Bakery Studio
            </h1>
            <p className="text-sm sm:text-base text-[#4D5B6E] leading-relaxed">
              Founded in Faisalabad with partner preparation studios in Lahore, Karachi, Islamabad,
              Rawalpindi, Multan, and Peshawar, Pak Flowers crafts fresh hand-tied rose bouquets,
              Pakistan-sourced branded chocolate hampers, Premium Quality simple single-layer cakes,
              and hand-picked orchard fruit baskets.
            </p>
            <p className="text-sm text-[#162D4C] font-medium">
              تازہ پھول آن لائن، سالگرہ کا سنگل لیئر کیک، اور نکاح کے پھول پاکستان بھر میں سیم ڈے ڈیلیوری کے ساتھ۔
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-white border border-[#132238]/10 rounded-lg space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#132238]">
                <MapPin className="w-4 h-4 text-[#8A6B3E]" />
                <span>Flagship Studio &amp; Dispatch Hubs</span>
              </div>
              <p className="text-xs sm:text-sm text-[#4D5B6E] leading-relaxed">
                Head Studio: D-Ground Studio, Peoples Colony No. 1, Faisalabad, Punjab 38000, Pakistan
                (Open Daily 9:00 AM – 10:00 PM PKT). Every order is prepared inside a chilled studio
                in the destination city rather than shipped overnight in cardboard boxes.
              </p>
              <p className="text-xs text-[#162D4C] font-medium">
                Cities: Faisalabad · Lahore · Karachi · Islamabad · Rawalpindi · Multan · Peshawar
              </p>
            </div>

            <div className="p-6 bg-white border border-[#132238]/10 rounded-lg space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#132238]">
                <Clock className="w-4 h-4 text-[#8A6B3E]" />
                <span>Daily Order Cutoffs &amp; Charges</span>
              </div>
              <p className="text-xs sm:text-sm text-[#4D5B6E] leading-relaxed">
                Place your order before <strong className="text-[#132238]">2:00 PM PKT</strong> for
                guaranteed Same-Day Express delivery, or before <strong className="text-[#132238]">8:00 PM PKT</strong> for
                Midnight Surprise delivery. Delivery is {formatPkr(STANDARD_DELIVERY_FEE_PKR)} flat and{' '}
                <strong className="text-[#132238]">FREE on orders {formatPkr(FREE_DELIVERY_THRESHOLD_PKR)}+</strong>.
              </p>
            </div>
          </div>

          <div className="p-6 bg-[#F3EFE6] border border-[#B08D57]/35 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#132238]">
                Verified Customer Support
              </h2>
              <p className="text-xs sm:text-sm text-[#4D5B6E] mt-1">
                WhatsApp: <span className="font-semibold text-[#132238] tabular-price">{WHATSAPP_DISPLAY_NUMBER}</span> · Email:{' '}
                <a href={`mailto:${STORE_CONTACT_EMAIL}`} className="underline text-[#162D4C]">
                  {STORE_CONTACT_EMAIL}
                </a>
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={buildWhatsAppOrderUrl('Assalam-o-Alaikum Pak Flowers!')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#125B3D] text-white text-xs font-medium rounded-md hover:bg-[#0E472F]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Message on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigateRoute('/refund-policy')}
                className="px-4 py-2.5 bg-white border border-[#132238]/15 text-[#132238] text-xs font-medium rounded-md hover:border-[#162D4C]"
              >
                Read Refund Policy
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 lg:py-16 bg-[#FBF9F5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-xs font-medium text-[#162D4C] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Pak Flowers Storefront</span>
        </button>

        <div className="space-y-3">
          <p className="text-xs font-medium uppercase tracking-wider text-[#8A6B3E]">
            Freshness &amp; Refund Guarantee
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#132238] leading-tight">
            Refund, Replacement &amp; Cancellation Policy
          </h1>
          <p className="text-sm sm:text-base text-[#4D5B6E] leading-relaxed">
            Because fresh flowers, single-layer cakes, chocolates, and seasonal fruits are perishable
            and prepared to order, Pak Flowers stands behind every delivery with clear replacement and
            refund commitments.
          </p>
        </div>

        <div className="space-y-4">
          <div className="p-6 bg-white border border-[#132238]/10 rounded-lg space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#132238]">
              <ShieldCheck className="w-4 h-4 text-[#125B3D]" />
              <span>1. Damaged or Unfresh Item Replacement</span>
            </div>
            <p className="text-xs sm:text-sm text-[#4D5B6E] leading-relaxed">
              If any bouquet, chocolate box, single-layer cake, or fruit basket arrives damaged or
              below studio freshness standards, share a photo on WhatsApp ({WHATSAPP_DISPLAY_NUMBER})
              within <strong className="text-[#132238]">6 hours of delivery</strong>. We dispatch a
              complimentary replacement the same or next day, or issue a full refund.
            </p>
          </div>

          <div className="p-6 bg-white border border-[#132238]/10 rounded-lg space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#132238]">
              <CheckCircle2 className="w-4 h-4 text-[#125B3D]" />
              <span>2. Order Cancellation Window</span>
            </div>
            <p className="text-xs sm:text-sm text-[#4D5B6E] leading-relaxed">
              Scheduled orders may be cancelled or rescheduled for a <strong className="text-[#132238]">100% refund</strong> at
              least 6 hours before the chosen delivery window. Same-Day Express orders may be cancelled
              within 30 minutes of booking before floral stems or single-layer sponges enter preparation.
            </p>
          </div>

          <div className="p-6 bg-white border border-[#132238]/10 rounded-lg space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#132238]">
              <Clock className="w-4 h-4 text-[#125B3D]" />
              <span>3. Refund Processing Timeline</span>
            </div>
            <p className="text-xs sm:text-sm text-[#4D5B6E] leading-relaxed">
              Approved refunds for IBFT, mobile wallet, or card payments are processed back to the
              originating account within 2–4 business days.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
