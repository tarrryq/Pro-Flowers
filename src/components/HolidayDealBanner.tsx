import React from 'react';
import { Check, Gift, Globe, Heart, Sparkles, Tag } from 'lucide-react';
import { CAMPAIGN_DEALS, getActiveDeal } from '../data/catalog';
import { CurrencyDisplay, CustomerMarket, DealCampaign } from '../types/store';

interface HolidayDealBannerProps {
  dealCampaign: DealCampaign;
  customerMarket: CustomerMarket;
  dealEnabled: boolean;
  displayCurrency: CurrencyDisplay;
  onSelectCampaign: (campaign: DealCampaign) => void;
  onSelectMarket: (market: CustomerMarket) => void;
  onToggleDeal: (enabled: boolean) => void;
  onSelectCurrency: (currency: CurrencyDisplay) => void;
  onShopDealCollection: (campaign: DealCampaign) => void;
}

const CURRENCIES: CurrencyDisplay[] = ['PKR', 'USD', 'GBP', 'AED'];

const CAMPAIGN_META: Record<
  DealCampaign,
  {
    tabLabel: string;
    kicker: string;
    heading: string;
    subtitle: string;
    ctaLabel: string;
    bgClass: string;
  }
> = {
  christmas: {
    tabLabel: '1. Christmas Deal',
    kicker: 'Deal 01 · Christmas Celebration',
    heading: 'Christmas Deals for Domestic & International Customers',
    subtitle:
      'Send Christmas crimson rose hampers, winter pine bouquets, simple single-layer Premium Quality cakes, and Ferrero gift boxes across Pakistan and international partner hubs.',
    ctaLabel: 'Shop Christmas Gifts',
    bgClass: 'bg-[#123828]',
  },
  new_year: {
    tabLabel: '2. New Year Deal',
    kicker: 'Deal 02 · Happy New Year Celebration',
    heading: 'Happy New Year Deals for Domestic & International Customers',
    subtitle:
      'Celebrate midnight New Year countdowns with ivory champagne hatboxes, simple single-layer celebration cakes, and Ferrero Rocher towers.',
    ctaLabel: 'Shop New Year Gifts',
    bgClass: 'bg-[#102138]',
  },
  valentine: {
    tabLabel: "3. Valentine's Day Deal",
    kicker: "Deal 03 · Valentine's Day Celebration",
    heading: "Valentine's Day Deals for Domestic & International Customers",
    subtitle:
      "Celebrate Valentine's Day with crimson velvet rose chests, single-layer chocolate fudge cake & red rose combos, and Pakistan-stocked chocolates.",
    ctaLabel: "Shop Valentine's Gifts",
    bgClass: 'bg-[#3C0D1D]',
  },
};

export const HolidayDealBanner: React.FC<HolidayDealBannerProps> = ({
  dealCampaign,
  customerMarket,
  dealEnabled,
  displayCurrency,
  onSelectCampaign,
  onSelectMarket,
  onToggleDeal,
  onSelectCurrency,
  onShopDealCollection,
}) => {
  const activeDeal = getActiveDeal(dealCampaign, customerMarket);
  const campaignMap = CAMPAIGN_DEALS[dealCampaign];
  const meta = CAMPAIGN_META[dealCampaign];

  return (
    <section
      id="holiday-deals"
      aria-label="Christmas Deal, New Year Deal, and Valentine's Day Deal"
      className={`text-[#FBF9F5] border-b border-[#B08D57]/40 transition-colors ${meta.bgClass}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-7 border-b border-white/15">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <div
                role="tablist"
                aria-label="Separated seasonal deals"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-white/10 rounded-md border border-white/15"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={dealCampaign === 'christmas'}
                  onClick={() => onSelectCampaign('christmas')}
                  className={`inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                    dealCampaign === 'christmas'
                      ? 'bg-[#D4B47C] text-[#102138]'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  <Gift className="w-3.5 h-3.5" />
                  <span>1. Christmas Deal</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={dealCampaign === 'new_year'}
                  onClick={() => onSelectCampaign('new_year')}
                  className={`inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                    dealCampaign === 'new_year'
                      ? 'bg-[#D4B47C] text-[#102138]'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>2. New Year Deal</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={dealCampaign === 'valentine'}
                  onClick={() => onSelectCampaign('valentine')}
                  className={`inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                    dealCampaign === 'valentine'
                      ? 'bg-[#D4B47C] text-[#102138]'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  <Heart className="w-3.5 h-3.5" />
                  <span>3. Valentine&apos;s Day Deal</span>
                </button>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#D4B47C]">
              {dealCampaign === 'christmas' && <Gift className="w-3.5 h-3.5" />}
              {dealCampaign === 'new_year' && <Sparkles className="w-3.5 h-3.5" />}
              {dealCampaign === 'valentine' && <Heart className="w-3.5 h-3.5" />}
              <span>{meta.kicker}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mt-1.5 leading-tight">
              {meta.heading}
            </h2>
            <p className="mt-2 text-sm text-white/80 max-w-2xl leading-relaxed">
              {meta.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="flex items-center gap-1 p-1 bg-white/10 rounded-md border border-white/15">
              {CURRENCIES.map((cur) => {
                const active = displayCurrency === cur;
                return (
                  <button
                    key={cur}
                    type="button"
                    onClick={() => onSelectCurrency(cur)}
                    className={`min-h-[44px] min-w-[44px] px-3 py-2 text-xs font-medium rounded transition-colors ${
                      active
                        ? 'bg-[#D4B47C] text-[#102138]'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {cur}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onShopDealCollection(dealCampaign)}
              className="min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-medium bg-[#D4B47C] text-[#102138] hover:bg-[#E2C591] rounded-md transition-colors whitespace-nowrap"
            >
              {meta.ctaLabel}
            </button>
          </div>
        </div>

        {/* Two-Column Domestic vs International Deal Selector */}
        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-5">
          {(['domestic', 'international'] as CustomerMarket[]).map((marketKey) => {
            const deal = campaignMap[marketKey];
            const isSelected = customerMarket === marketKey;

            return (
              <div
                key={marketKey}
                onClick={() => onSelectMarket(marketKey)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectMarket(marketKey);
                  }
                }}
                className={`p-5 sm:p-6 rounded-lg border cursor-pointer transition-all flex flex-col justify-between gap-4 ${
                  isSelected
                    ? 'bg-white/10 border-[#D4B47C] shadow-lg'
                    : 'bg-white/4 border-white/15 hover:border-white/35'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-medium text-[#D4B47C]">
                      {marketKey === 'international' ? (
                        <Globe className="w-3.5 h-3.5" />
                      ) : (
                        <Tag className="w-3.5 h-3.5" />
                      )}
                      <span>{deal.badge}</span>
                    </span>
                    <span className="px-2.5 py-1 text-xs font-semibold bg-[#9E1B24] text-white rounded tabular-price">
                      {deal.discountLabel} · {deal.code}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-white mt-2">
                    {deal.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-white/80 leading-relaxed">
                    {deal.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-xs text-white/85">
                    {deal.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#D4B47C] shrink-0 mt-0.5" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-white/12 flex items-center justify-between gap-3 text-xs">
                  <span className="text-white/75">
                    {isSelected
                      ? dealEnabled
                        ? `Active in your bag (${deal.code})`
                        : 'Selected — click Apply to enable in bag'
                      : 'Click to select this customer deal'}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectMarket(marketKey);
                      onToggleDeal(isSelected ? !dealEnabled : true);
                    }}
                    className={`min-h-[44px] px-4 py-2.5 font-medium rounded-md transition-colors whitespace-nowrap ${
                      isSelected && dealEnabled
                        ? 'bg-[#125B3D] text-white'
                        : 'bg-white text-[#102138] hover:bg-[#F3EFE6]'
                    }`}
                  >
                    {isSelected && dealEnabled ? 'Deal Applied' : `Apply ${deal.discountLabel}`}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-4 text-xs text-white/70">
          Selected rate: <span className="text-[#D4B47C] font-semibold">{activeDeal.campaignLabel} · {activeDeal.badge}</span> ({activeDeal.code} — {activeDeal.discountLabel}). Discount applies automatically inside your shopping bag and checkout.
        </p>
      </div>
    </section>
  );
};
