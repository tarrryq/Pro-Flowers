import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_DISPLAY_NUMBER } from '../data/catalog';
import { DeliveryCity } from '../types/store';
import { buildWhatsAppOrderUrl } from '../utils/format';

interface FloatingWhatsAppProps {
  selectedCity: DeliveryCity;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ selectedCity }) => {
  const url = buildWhatsAppOrderUrl(
    `Assalam-o-Alaikum Pak Flowers! I want to place an order for ${selectedCity}.`
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Order on WhatsApp (${WHATSAPP_DISPLAY_NUMBER})`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 h-12 px-5 rounded-full bg-[#125B3D] hover:bg-[#0E472F] text-white shadow-lg border border-[#D4B47C]/40 transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#125B3D]"
    >
      <MessageCircle className="w-4 h-4 shrink-0" />
      <span className="text-sm sm:text-xs font-semibold whitespace-nowrap">WhatsApp Order</span>
    </a>
  );
};
