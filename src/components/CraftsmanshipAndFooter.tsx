import React, { useState } from 'react';
import { Check, Copy, Mail, MessageCircle, ShieldCheck, UserPlus } from 'lucide-react';
import {
  BANK_PAYMENT_ACCOUNTS,
  DELIVERY_CITIES,
  STORE_CONTACT_EMAIL,
  WHATSAPP_DISPLAY_NUMBER,
} from '../data/catalog';
import { DeliveryCity, Department } from '../types/store';
import { buildWhatsAppOrderUrl } from '../utils/format';
import { cityToSlug } from '../utils/routes';
import { PakFlowersLogo } from './PakFlowersLogo';
import { PaymentLogo } from './PaymentLogos';

interface CraftsmanshipAndFooterProps {
  selectedCity: DeliveryCity;
  onSelectCity: (city: DeliveryCity) => void;
  onSelectDepartment: (dept: Department | 'all') => void;
  onNavigateRoute: (path: string) => void;
  onOpenRegister: () => void;
}

const CLIENT_REVIEWS = [
  {
    name: 'Zainab Tariq',
    role: 'Architect · Faisalabad',
    quote:
      'Ordered the Pink & White Roses with Lilies alongside the Ferrero Rocher & Raffaello box from Pak Flowers for my parents’ anniversary in Faisalabad. Both arrived chilled within three hours.',
  },
  {
    name: 'Hamza Qureshi',
    role: 'Product Lead · Karachi',
    quote:
      'Confirmed my order before 2 PM, received the verified Meezan IBFT details on WhatsApp +92 300 9650835, and the Ferrero tower and single-layer chocolate cake arrived right on schedule.',
  },
  {
    name: 'Dr. Sadia Mahmood',
    role: 'Physician · Islamabad',
    quote:
      'Their Royal Pakistani Orchard Gift Basket arrives with firm, hand-picked Multan mangoes and spotless pomegranates—my trusted gifting studio across Pakistan.',
  },
];

const DELIVERY_FAQS = [
  {
    question: 'Which cities are covered by Pak Flowers delivery & what is the cutoff?',
    answer:
      'Same-day delivery (3–4 hours) is available across Faisalabad, Lahore, Karachi, Islamabad, Rawalpindi, Multan, and Peshawar for orders placed before 2:00 PM PKT (Midnight Surprise cutoff is 8:00 PM PKT). International partner gifting serves Dubai, London, Riyadh, Toronto, and New York. Only Delivery City is required at checkout.',
  },
  {
    question: 'What are the 3 deals (Christmas, New Year, and Valentine’s Day)?',
    answer:
      'All three deals are separated: (1) Christmas Deal offers 15% OFF Domestic (XMAS15) and 20% OFF International (XMAS20); (2) New Year Deal offers 16% OFF Domestic (NEWYEAR16) and 22% OFF International (NEWYEAR22); (3) Valentine’s Day Deal offers 18% OFF Domestic (VALENTINE18) and 25% OFF International (VALENTINE25).',
  },
  {
    question: 'What cake style and minimum prices do you offer?',
    answer:
      'We bake simple single-layer Premium Cake Quality cakes (Belgian chocolate fudge and pineapple vanilla cream). Simple single-layer cake-only items start at PKR 15,000 minimum, and single-layer cake + fresh rose combos start at PKR 18,000 minimum.',
  },
  {
    question: 'Which chocolates are included in your Chocolate Boutique?',
    answer:
      'We curate strictly from chocolates widely available and stored climate-controlled across Pakistan: Ferrero Rocher, Raffaello, Cadbury Dairy Milk Silk, Nestlé KitKat, Toblerone, Galaxy, Lindt Lindor & Excellence, Snickers, and Mars.',
  },
  {
    question: 'How much does delivery cost and when is shipping free?',
    answer:
      'Orders of PKR 11,000 or more qualify for FREE courier delivery across Pakistan. Orders below PKR 11,000 carry a flat standard delivery fee of PKR 450.',
  },
  {
    question: 'How do bank transfer and Cash on Delivery payments work securely?',
    answer:
      'Select Cash on Delivery (COD), Credit/Debit Card, Raast, Askari Bank Limited (00501000001130), Meezan Bank PKR (04110103855492), Meezan Bank Dollar Account USD (04110103803478), JazzCash (03009650835), or Easypaisa. Send your transfer screenshot on WhatsApp (+92 300 9650835) for instant dispatch.',
  },
];

export const CraftsmanshipAndFooter: React.FC<CraftsmanshipAndFooterProps> = ({
  selectedCity,
  onSelectCity,
  onSelectDepartment,
  onNavigateRoute,
  onOpenRegister,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (key: string, value: string) => {
    navigator.clipboard?.writeText(value).catch(() => undefined);
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1500);
  };

  const jumpToDept = (dept: Department) => {
    onSelectDepartment(dept);
    onNavigateRoute(`/${dept}`);
    const el = document.getElementById('storefront');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const domesticCities = DELIVERY_CITIES.filter((c) => c.scope === 'domestic');

  return (
    <>
      {/* Verified Payment Channels & Direct Bank / Wallet Accounts */}
      <section
        id="payment-methods"
        className="py-14 lg:py-16 bg-white border-t border-[#132238]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-8 border-b border-[#132238]/10">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#8A6B3E]">
                Direct Bank Transfer, USD Remittance &amp; Mobile Wallets
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#132238] mt-1.5">
                Bank Accounts, JazzCash, COD &amp; Raast
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={buildWhatsAppOrderUrl('Assalam-o-Alaikum Pak Flowers! I would like to confirm my order payment.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 bg-[#125B3D] text-white rounded-md text-xs sm:text-sm font-medium hover:bg-[#0E472F] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span className="tabular-price">WhatsApp Desk: {WHATSAPP_DISPLAY_NUMBER}</span>
              </a>

              <a
                href={`mailto:${STORE_CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 bg-[#F3EFE6] border border-[#B08D57]/40 rounded-md text-xs sm:text-sm font-medium text-[#132238] hover:border-[#162D4C] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#162D4C]" />
                <span>{STORE_CONTACT_EMAIL}</span>
              </a>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {BANK_PAYMENT_ACCOUNTS.map((account) => {
              const accCopyKey = `${account.id}-acc`;
              const ibanCopyKey = `${account.id}-iban`;
              return (
                <div
                  key={account.id}
                  className="p-5 bg-[#FBF9F5] border border-[#132238]/12 rounded-lg flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center gap-3">
                      <PaymentLogo method={account.id} className="w-10 h-10 shrink-0" />
                      <div className="min-w-0">
                        <h3 className="text-sm sm:text-base font-semibold text-[#132238] leading-snug">
                          {account.name}
                        </h3>
                        <p className="text-[11px] uppercase tracking-wider text-[#8A6B3E]">
                          {account.channelType}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs bg-white p-3 rounded-md border border-[#132238]/8">
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-[#4D5B6E]">
                          Account Title
                        </p>
                        <p className="font-semibold text-[#132238] mt-0.5">
                          {account.accountTitle}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#132238]/8">
                        <div className="min-w-0">
                          <p className="text-[10px] uppercase tracking-wider text-[#4D5B6E]">
                            Account Number
                          </p>
                          <p className="font-semibold text-[#132238] tabular-price break-all mt-0.5">
                            {account.accountNumber}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(accCopyKey, account.accountNumber)}
                          aria-label={`Copy ${account.name} account number`}
                          className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded border border-[#132238]/15 hover:border-[#162D4C] text-[#132238] bg-[#FBF9F5] shrink-0"
                        >
                          {copiedKey === accCopyKey ? (
                            <Check className="w-3.5 h-3.5 text-[#125B3D]" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>

                      {account.iban && (
                        <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#132238]/8">
                          <div className="min-w-0">
                            <p className="text-[10px] uppercase tracking-wider text-[#4D5B6E]">
                              IBAN
                            </p>
                            <p className="font-semibold text-[#132238] tabular-price text-[11px] break-all mt-0.5">
                              {account.iban}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleCopy(ibanCopyKey, account.iban || '')}
                            aria-label={`Copy ${account.name} IBAN`}
                            className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded border border-[#132238]/15 hover:border-[#162D4C] text-[#132238] bg-[#FBF9F5] shrink-0"
                          >
                            {copiedKey === ibanCopyKey ? (
                              <Check className="w-3.5 h-3.5 text-[#125B3D]" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      )}

                      {account.branch && (
                        <div className="pt-1.5 border-t border-[#132238]/8">
                          <p className="text-[10px] uppercase tracking-wider text-[#4D5B6E]">
                            Branch
                          </p>
                          <p className="font-medium text-[#132238] mt-0.5">{account.branch}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#132238]/8 flex items-start gap-2 text-xs text-[#4D5B6E] leading-relaxed">
                    <ShieldCheck className="w-4 h-4 text-[#125B3D] shrink-0 mt-0.5" />
                    <p>{account.helperText}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 p-4 bg-[#F3EFE6] border border-[#B08D57]/30 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#132238]">
            <p>
              Checkout supports <span className="font-semibold">Cash on Delivery (COD)</span>,{' '}
              <span className="font-semibold">Askari Bank</span>,{' '}
              <span className="font-semibold">Meezan Bank (PKR &amp; USD)</span>,{' '}
              <span className="font-semibold">JazzCash (03009650835)</span>,{' '}
              <span className="font-semibold">Easypaisa</span>, and{' '}
              <span className="font-semibold">Raast</span>. Send payment screenshot to WhatsApp{' '}
              <span className="font-semibold tabular-price">{WHATSAPP_DISPLAY_NUMBER}</span>.
            </p>
            <button
              type="button"
              onClick={onOpenRegister}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2.5 bg-[#162D4C] text-[#FBF9F5] rounded-md font-medium hover:bg-[#0F1F36] transition-colors shrink-0 self-start sm:self-center"
            >
              <UserPlus className="w-3.5 h-3.5 text-[#D4B47C]" />
              <span>Register Customer Account</span>
            </button>
          </div>
        </div>
      </section>

      {/* Delivery Network & Adjacent Proof Section */}
      <section
        id="delivery-coverage"
        className="py-14 lg:py-20 bg-[#F3EFE6] border-t border-[#132238]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-medium uppercase tracking-wider text-[#8A6B3E]">
                Nationwide Same-Day Cold-Chain Dispatch
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#132238] leading-tight">
                Prepared fresh inside Faisalabad and six sister Pakistani studios.
              </h2>
              <p className="text-sm leading-relaxed text-[#4D5B6E]">
                Every Pak Flowers bouquet, Pakistan-sourced Ferrero &amp; Dairy Milk hamper, simple
                single-layer cake, and orchard fruit crate is assembled inside the destination city’s
                climate-controlled studio on the day of delivery.
              </p>
              <p className="text-xs text-[#162D4C] font-medium">
                فیصل آباد، لاہور، کراچی، اسلام آباد، راولپنڈی، ملتان اور پشاور میں دوپہر 2 بجے تک آرڈر پر سیم ڈے ڈیلیوری۔
              </p>
              <div className="pt-2 flex flex-wrap gap-2 text-xs">
                {domesticCities.map((c) => (
                  <a
                    key={c.city}
                    href={`/flowers/${cityToSlug(c.city)}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectCity(c.city);
                      onSelectDepartment('flowers');
                      onNavigateRoute(`/flowers/${cityToSlug(c.city)}`);
                      const el = document.getElementById('storefront');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center min-h-[40px] px-3 py-1.5 bg-white border border-[#132238]/15 rounded hover:border-[#162D4C] text-[#132238]"
                  >
                    Flowers in {c.city}
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-[#132238]/10 rounded-lg overflow-hidden">
              <div className="divide-y divide-[#132238]/8">
                {DELIVERY_CITIES.map((row) => {
                  const isSelected = row.city === selectedCity;
                  return (
                    <button
                      key={row.city}
                      type="button"
                      onClick={() => onSelectCity(row.city)}
                      className={`w-full min-h-[52px] px-5 py-3.5 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-1 transition-colors ${
                        isSelected ? 'bg-[#162D4C]/8' : 'hover:bg-[#FBF9F5]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold text-[#132238]">{row.city}</span>
                        <span className="text-xs text-[#4D5B6E]">{row.hub}</span>
                      </div>
                      <span className="text-xs text-[#162D4C] font-medium tabular-price">
                        {isSelected ? 'Selected City · ' : ''}
                        {row.cutoff}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-10 border-t border-[#132238]/10 grid grid-cols-1 md:grid-cols-3 gap-7">
            {CLIENT_REVIEWS.map((review) => (
              <blockquote
                key={review.name}
                className="p-6 bg-white border border-[#132238]/10 rounded-lg flex flex-col justify-between gap-5"
              >
                <p className="text-sm leading-relaxed text-[#132238]">
                  &ldquo;{review.quote}&rdquo;
                </p>
                <footer className="pt-4 border-t border-[#132238]/8">
                  <p className="text-sm font-semibold text-[#132238]">{review.name}</p>
                  <p className="text-xs text-[#4D5B6E] mt-0.5">{review.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions (AEO) */}
      <section id="faq" className="py-14 lg:py-16 bg-[#FBF9F5] border-t border-[#132238]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-wider text-[#8A6B3E]">
              Delivery, Payments &amp; Freshness Guide
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#132238] mt-1.5">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            {DELIVERY_FAQS.map((faq) => (
              <details
                key={faq.question}
                open
                className="p-5 bg-white border border-[#132238]/10 rounded-lg group"
              >
                <summary className="text-sm font-semibold text-[#132238] cursor-pointer list-none">
                  {faq.question}
                </summary>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4D5B6E]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Footer */}
      <footer className="bg-[#102138] text-[#FBF9F5] py-12 border-t border-[#B08D57]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
            <div className="md:col-span-4">
              <PakFlowersLogo size="footer" theme="dark" />
              <p className="mt-2.5 text-sm text-white/75 max-w-sm leading-relaxed">
                Pakistani floral studio, Pakistan-stocked Ferrero &amp; Cadbury boutique, simple
                single-layer cake bakery, and orchard fruit market delivering same-day across Pakistan.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-sm">
              <p className="text-xs uppercase tracking-wider text-[#D4B47C]">Departments</p>
              <ul className="space-y-2 text-white/85">
                <li>
                  <a
                    href="/flowers"
                    onClick={(e) => {
                      e.preventDefault();
                      jumpToDept('flowers');
                    }}
                    className="hover:text-white transition-colors"
                  >
                    Royal Flower Shop
                  </a>
                </li>
                <li>
                  <a
                    href="/chocolates"
                    onClick={(e) => {
                      e.preventDefault();
                      jumpToDept('chocolates');
                    }}
                    className="hover:text-white transition-colors"
                  >
                    Pakistan Chocolates
                  </a>
                </li>
                <li>
                  <a
                    href="/cakes"
                    onClick={(e) => {
                      e.preventDefault();
                      jumpToDept('cakes');
                    }}
                    className="hover:text-white transition-colors"
                  >
                    Single-Layer Cakes
                  </a>
                </li>
                <li>
                  <a
                    href="/fruits"
                    onClick={(e) => {
                      e.preventDefault();
                      jumpToDept('fruits');
                    }}
                    className="hover:text-white transition-colors"
                  >
                    Orchard Fruit Shop
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-2.5 text-sm">
              <p className="text-xs uppercase tracking-wider text-[#D4B47C]">Company &amp; Trust</p>
              <ul className="space-y-2 text-white/85">
                <li>
                  <a
                    href="/about"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateRoute('/about');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-white transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="/refund-policy"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateRoute('/refund-policy');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-white transition-colors"
                  >
                    Refund Policy
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenRegister}
                    className="hover:text-white transition-colors"
                  >
                    Customer Account
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-sm">
              <p className="text-xs uppercase tracking-wider text-[#D4B47C]">
                WhatsApp Orders &amp; Receipts
              </p>
              <p className="text-white/90">
                WhatsApp:{' '}
                <a
                  href={buildWhatsAppOrderUrl('Assalam-o-Alaikum Pak Flowers!')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#D4B47C] hover:text-white tabular-price"
                >
                  {WHATSAPP_DISPLAY_NUMBER}
                </a>
              </p>
              <p className="text-white/90">
                Email:{' '}
                <a
                  href={`mailto:${STORE_CONTACT_EMAIL}`}
                  className="underline decoration-[#D4B47C] hover:text-white"
                >
                  {STORE_CONTACT_EMAIL}
                </a>
              </p>
              <p className="text-white/80 text-xs leading-relaxed">
                D-Ground Studio, Peoples Colony No. 1, Faisalabad, Punjab 38000 · Daily 9:00 AM – 10:00 PM PKT
              </p>
              <p className="text-white/75 text-xs">
                COD · Card · Raast · Askari Bank · Meezan Bank (PKR &amp; USD) · JazzCash
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/65">
            <p>© {new Date().getFullYear()} Pak Flowers Pakistan. All rights reserved.</p>
            <p>Faisalabad · Lahore · Karachi · Islamabad · Rawalpindi · Multan · Peshawar</p>
          </div>
        </div>
      </footer>
    </>
  );
};
