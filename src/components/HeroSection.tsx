import React, { useState } from 'react';
import { ArrowRight, MapPin, MessageCircle } from 'lucide-react';
import heroFloralImg from '../assets/images/hero_floral_gifting_1796648507490.webp';
import { DELIVERY_CITIES, WHATSAPP_DISPLAY_NUMBER } from '../data/catalog';
import { DeliveryCity, Department } from '../types/store';
import { buildWhatsAppOrderUrl } from '../utils/format';
import { CITY_URDU_NAMES, DEPARTMENT_URDU_NAMES } from '../utils/seoMeta';
import { PakFlowersLogo } from './PakFlowersLogo';

interface HeroSectionProps {
  selectedCity: DeliveryCity;
  activeDepartment?: Department | 'all';
  activeCityRoute?: DeliveryCity;
  onSelectCity: (city: DeliveryCity) => void;
  onSelectDepartment: (dept: Department | 'all') => void;
  onNavigateRoute: (path: string) => void;
}

const DEPT_HERO_HEADINGS: Record<Department, string> = {
  flowers: 'Fresh Roses, Lilies & Nikah Bouquets Across Pakistan.',
  chocolates: 'Ferrero Rocher, Dairy Milk Silk, KitKat & Lindt Hampers.',
  cakes: 'Simple Single-Layer Premium Cakes — Baked Fresh Daily.',
  fruits: 'Fresh Multan Mangoes, Kandahari Pomegranates & Orchard Baskets.',
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  selectedCity,
  activeDepartment = 'all',
  activeCityRoute,
  onSelectCity,
  onSelectDepartment,
  onNavigateRoute,
}) => {
  const [heroImgError, setHeroImgError] = useState(false);
  const activeCityInfo = DELIVERY_CITIES.find((c) => c.city === selectedCity) || DELIVERY_CITIES[0];

  const scrollToCatalog = (dept: Department | 'all') => {
    onSelectDepartment(dept);
    onNavigateRoute(dept === 'all' ? '/' : `/${dept}`);
    const el = document.getElementById('storefront');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickWhatsAppUrl = buildWhatsAppOrderUrl(
    `Assalam-o-Alaikum Pak Flowers! I would like to place a same-day order for ${selectedCity}.`
  );

  const cityUrdu = activeCityRoute ? CITY_URDU_NAMES[activeCityRoute] : undefined;
  const deptUrdu = activeDepartment !== 'all' ? DEPARTMENT_URDU_NAMES[activeDepartment] : undefined;

  const heroHeading =
    activeCityRoute && activeDepartment !== 'all'
      ? `Same-Day ${
          activeDepartment === 'cakes'
            ? 'Single-Layer Cakes'
            : activeDepartment === 'chocolates'
            ? 'Chocolates'
            : activeDepartment === 'fruits'
            ? 'Orchard Fruits'
            : 'Flowers'
        } Delivery in ${activeCityRoute}${cityUrdu && deptUrdu ? ` · ${cityUrdu} میں ${deptUrdu} ڈیلیوری` : ''}`
      : activeDepartment !== 'all'
      ? DEPT_HERO_HEADINGS[activeDepartment]
      : 'Fresh roses, single-layer cakes, Pakistani chocolates & orchard fruits.';

  return (
    <section id="top" className="border-b border-[#132238]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 lg:pt-12 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Editorial Left Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <PakFlowersLogo size="hero" theme="light" />

              <div className="mt-3 flex items-center gap-2 text-xs font-medium tracking-wide uppercase text-[#8A6B3E]">
                <span>Royal Florist &amp; Gifting House</span>
                <span aria-hidden="true">·</span>
                <span>تازہ پھول آن لائن · سالگرہ کا کیک</span>
              </div>

              <h1
                className="font-display font-semibold text-[#132238] mt-3 leading-[1.06] tracking-tight"
                style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.25rem)', textWrap: 'balance' }}
              >
                {heroHeading}
              </h1>

              <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[#4D5B6E] max-w-xl">
                Hand-tied crimson &amp; Nikah roses (نکاح کے پھول), Premium Cake Quality simple
                single-layer cakes (from Rs. 15,000; with flowers from Rs. 18,000), Ferrero Rocher,
                Dairy Milk, KitKat, Toblerone &amp; Lindt hampers available across Pakistan. Order by
                2:00 PM PKT for guaranteed same-day delivery in Faisalabad, Lahore, Karachi, Islamabad,
                Rawalpindi, Multan &amp; Peshawar.
              </p>

              {/* City Dispatch Selector */}
              <div className="mt-7 p-4 bg-[#F3EFE6] border border-[#B08D57]/35 rounded-lg max-w-xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-sm font-medium text-[#132238]">
                    <MapPin className="w-4 h-4 text-[#162D4C] shrink-0" />
                    <label htmlFor="hero-city-select">Delivery City</label>
                  </div>
                  <select
                    id="hero-city-select"
                    value={selectedCity}
                    onChange={(e) => onSelectCity(e.target.value as DeliveryCity)}
                    className="min-h-[44px] bg-white border border-[#132238]/20 rounded-md px-3.5 py-2.5 text-sm font-medium text-[#132238] focus:outline-none focus:ring-2 focus:ring-[#162D4C]"
                  >
                    {DELIVERY_CITIES.map((item) => (
                      <option key={item.city} value={item.city}>
                        {item.city}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#4D5B6E]">
                  <span className="font-medium text-[#132238]">{activeCityInfo.hub}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeCityInfo.cutoff}</span>
                </div>
              </div>
            </div>

            {/* Primary CTA & Direct WhatsApp / Department Links */}
            <div className="mt-8 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToCatalog('flowers')}
                className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 text-sm font-medium text-[#FBF9F5] bg-[#162D4C] hover:bg-[#0F1F36] border border-[#B08D57]/40 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#162D4C]"
              >
                <span>Shop Pak Flowers</span>
                <ArrowRight className="w-4 h-4 text-[#D4B47C]" />
              </button>

              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-3 text-sm font-medium text-[#FAF9F6] bg-[#125B3D] hover:bg-[#0E472F] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span className="tabular-price">WhatsApp {WHATSAPP_DISPLAY_NUMBER}</span>
              </a>

              <button
                type="button"
                onClick={() => scrollToCatalog('cakes')}
                className="min-h-[44px] px-4 py-3 text-sm font-medium text-[#132238] bg-white border border-[#132238]/15 hover:border-[#B08D57] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                Single-Layer Cakes
              </button>

              <button
                type="button"
                onClick={() => scrollToCatalog('chocolates')}
                className="min-h-[44px] px-4 py-3 text-sm font-medium text-[#132238] bg-white border border-[#132238]/15 hover:border-[#B08D57] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                Chocolates
              </button>

              <button
                type="button"
                onClick={() => scrollToCatalog('fruits')}
                className="col-span-2 sm:col-span-1 min-h-[44px] px-4 py-3 text-sm font-medium text-[#132238] bg-white border border-[#132238]/15 hover:border-[#B08D57] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                Fruit Shop
              </button>
            </div>
          </div>

          {/* Editorial Right Column Photo */}
          <div className="lg:col-span-6">
            <div className="relative w-full h-full min-h-[280px] sm:min-h-[380px] rounded-lg overflow-hidden bg-[#EFEAE0] border border-[#B08D57]/30">
              {!heroImgError ? (
                <img
                  src={heroFloralImg}
                  alt="Pak Flowers signature crimson rose bouquet wrapped in black and gold beside chocolates and fresh orchard fruits"
                  width={800}
                  height={446}
                  referrerPolicy="no-referrer"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  onError={() => setHeroImgError(true)}
                  className="w-full h-full lg:h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#F3EFE6]">
                  <span className="font-display text-3xl text-[#132238]">Pak Flowers</span>
                  <span className="mt-2 text-sm text-[#4D5B6E]">
                    Fresh Bouquets · Single-Layer Cakes · Pakistan Chocolates · Orchard Fruits
                  </span>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#102138]/90 via-[#102138]/55 to-transparent text-white">
                <p className="text-xs tracking-wide uppercase text-[#D4B47C]">
                  Same-Day Cutoff 2:00 PM PKT · Free Delivery Rs. 11,000+
                </p>
                <p className="text-sm sm:text-base font-medium mt-0.5">
                  Prepared fresh in Faisalabad, Lahore, Karachi, Islamabad, Rawalpindi, Multan &amp; Peshawar.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Service Strip below Hero Split */}
        <div className="mt-10 pt-8 border-t border-[#132238]/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-sm font-semibold text-[#132238]">2:00 PM Same-Day Cutoff</p>
            <p className="mt-1 text-xs text-[#4D5B6E] leading-relaxed">
              Order by 2:00 PM PKT for same-day 3–4 hr delivery (Rs. 450 flat; FREE on Rs. 11,000+).
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#132238]">Simple Single-Layer Cakes</p>
            <p className="mt-1 text-xs text-[#4D5B6E] leading-relaxed">
              Premium Cake Quality single-layer bakes from Rs. 15,000 (with flowers from Rs. 18,000).
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#132238]">100% Stocked in Pakistan</p>
            <p className="mt-1 text-xs text-[#4D5B6E] leading-relaxed">
              Ferrero Rocher, Raffaello, Dairy Milk Silk, KitKat, Toblerone, Galaxy &amp; Lindt.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#132238]">Safe Checkout &amp; COD</p>
            <p className="mt-1 text-xs text-[#4D5B6E] leading-relaxed">
              COD, Cards, Raast, Askari Bank, Meezan Bank (PKR &amp; USD) &amp; JazzCash (+92 300 9650835).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
