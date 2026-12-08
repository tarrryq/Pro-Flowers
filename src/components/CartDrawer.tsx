import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  UserPlus,
  X,
} from 'lucide-react';
import {
  BANK_PAYMENT_ACCOUNTS,
  CAMPAIGN_DEALS,
  DELIVERY_CITIES,
  DELIVERY_SLOTS,
  FREE_DELIVERY_THRESHOLD_PKR,
  INTERNATIONAL_SENDER_COUNTRIES,
  STANDARD_DELIVERY_FEE_PKR,
  STORE_CONTACT_EMAIL,
  WHATSAPP_DISPLAY_NUMBER,
  getActiveDeal,
} from '../data/catalog';
import {
  CartItem,
  CurrencyDisplay,
  CustomerMarket,
  CustomerProfile,
  DealCampaign,
  DeliveryCity,
  DeliverySlot,
  OrderReceipt,
  PaymentMethod,
} from '../types/store';
import {
  buildReceiptEmailUrl,
  buildWhatsAppOrderUrl,
  formatApproxCurrency,
  formatPkr,
  formatReceiptText,
  generateOrderNumber,
} from '../utils/format';
import { PaymentLogo } from './PaymentLogos';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  selectedCity: DeliveryCity;
  customer: CustomerProfile | null;
  dealCampaign: DealCampaign;
  customerMarket: CustomerMarket;
  dealEnabled: boolean;
  displayCurrency: CurrencyDisplay;
  onSelectCity: (city: DeliveryCity) => void;
  onSelectCampaign: (campaign: DealCampaign) => void;
  onSelectMarket: (market: CustomerMarket) => void;
  onToggleDeal: (enabled: boolean) => void;
  onClose: () => void;
  onOpenRegister: () => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
  onOrderConfirmed: (receipt: OrderReceipt) => void;
}

type DrawerStep = 'bag' | 'checkout' | 'receipt';

const PAYMENT_METHODS: PaymentMethod[] = [
  'Cash on Delivery (COD)',
  'Credit / Debit Card',
  'Raast',
  'Askari Bank',
  'Meezan Bank',
  'Meezan Bank (USD)',
  'JazzCash',
  'Easypaisa',
];

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  selectedCity,
  customer,
  dealCampaign,
  customerMarket,
  dealEnabled,
  displayCurrency,
  onSelectCity,
  onSelectCampaign,
  onSelectMarket,
  onToggleDeal,
  onClose,
  onOpenRegister,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onOrderConfirmed,
}) => {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [customerName, setCustomerName] = useState('');
  const [recipientPhone, setRecipientPhone] = useState('');
  const [senderCountry, setSenderCountry] = useState(INTERNATIONAL_SENDER_COUNTRIES[0]);
  const [deliverySlot, setDeliverySlot] = useState<DeliverySlot>(DELIVERY_SLOTS[0]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Cash on Delivery (COD)');
  const [formError, setFormError] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (customer) {
      setCustomerName((prev) => prev || customer.fullName);
      setRecipientPhone((prev) => prev || customer.phone);
      if (customer.senderCountry) {
        setSenderCountry(customer.senderCountry);
      }
    }
  }, [customer]);

  useEffect(() => {
    if (isOpen && step === 'receipt' && items.length > 0) {
      setStep('bag');
    }
  }, [isOpen, items.length, step]);

  if (!isOpen) return null;

  const activeDeal = getActiveDeal(dealCampaign, customerMarket);
  const campaignDeals = CAMPAIGN_DEALS[dealCampaign];
  const subtotal = items.reduce(
    (sum, item) => sum + (item.product.pricePkr + item.variant.priceDelta) * item.quantity,
    0
  );
  const discountPkr = dealEnabled ? Math.round(subtotal * activeDeal.discountRate) : 0;
  const discountedSubtotal = Math.max(0, subtotal - discountPkr);
  const qualifiesFreeDelivery = discountedSubtotal >= FREE_DELIVERY_THRESHOLD_PKR || subtotal === 0;
  const deliveryFee = qualifiesFreeDelivery ? 0 : STANDARD_DELIVERY_FEE_PKR;
  const total = discountedSubtotal + deliveryFee;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD_PKR - discountedSubtotal);
  const approxTotal = formatApproxCurrency(total, displayCurrency);

  const selectedBankInfo = BANK_PAYMENT_ACCOUNTS.find((b) => b.id === paymentMethod);
  const receiptBankInfo = receipt
    ? BANK_PAYMENT_ACCOUNTS.find((b) => b.id === receipt.paymentMethod)
    : undefined;

  const bagWhatsAppMessage = [
    `Assalam-o-Alaikum Pak Flowers!`,
    `Customer Type: ${
      customerMarket === 'international'
        ? `International (${senderCountry})`
        : 'Domestic (Pakistan)'
    }`,
    `Delivery City: ${selectedCity}`,
    ...items.map(
      (item) =>
        `- ${item.quantity} x ${item.product.name} (${item.variant.label}) = ${formatPkr(
          (item.product.pricePkr + item.variant.priceDelta) * item.quantity
        )}${item.cardMessage ? ` | Card: "${item.cardMessage}"` : ''}`
    ),
    `Subtotal: ${formatPkr(subtotal)}`,
    ...(discountPkr > 0
      ? [`${activeDeal.campaignLabel} (${activeDeal.code}): -${formatPkr(discountPkr)}`]
      : []),
    `Delivery (${selectedCity}): ${deliveryFee === 0 ? 'Complimentary' : formatPkr(deliveryFee)}`,
    `Total: ${formatPkr(total)}`,
  ].join('\n');

  const handleCopy = (key: string, value: string) => {
    navigator.clipboard?.writeText(value).catch(() => undefined);
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1500);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !recipientPhone.trim()) {
      setFormError('Please enter recipient full name and mobile or WhatsApp number.');
      return;
    }

    const confirmedReceipt: OrderReceipt = {
      orderNumber: generateOrderNumber(),
      createdAt: new Date().toLocaleString('en-PK', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      customerName: customerName.trim(),
      recipientPhone: recipientPhone.trim(),
      city: selectedCity,
      customerMarket,
      senderCountry: customerMarket === 'international' ? senderCountry : undefined,
      dealCode: dealEnabled ? activeDeal.code : undefined,
      discountPkr: discountPkr > 0 ? discountPkr : undefined,
      deliverySlot,
      paymentMethod,
      items: [...items],
      subtotalPkr: subtotal,
      deliveryFeePkr: deliveryFee,
      totalPkr: total,
    };

    setReceipt(confirmedReceipt);
    onOrderConfirmed(confirmedReceipt);
    setFormError('');
    onClearCart();
    setStep('receipt');
  };

  const handleCloseDrawer = () => {
    if (step === 'receipt') {
      setStep('bag');
      setReceipt(null);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#102138]/55 backdrop-blur-xs"
      onClick={handleCloseDrawer}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag and Checkout"
    >
      <div
        className="w-full max-w-md h-full bg-[#FBF9F5] border-l border-[#B08D57]/30 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#132238]/10 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to bag"
                className="p-1.5 -ml-1.5 text-[#4D5B6E] hover:text-[#132238] rounded-md"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-2xl font-semibold text-[#132238]">
              {step === 'bag' && 'Pak Flowers Bag'}
              {step === 'checkout' && 'City & Payment Checkout'}
              {step === 'receipt' && 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="Close drawer"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 text-[#4D5B6E] hover:text-[#132238] rounded-md hover:bg-[#F3EFE6] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step 1: Bag View */}
        {step === 'bag' && (
          <>
            {items.length > 0 && (
              <div className="px-6 py-3 bg-[#F3EFE6] border-b border-[#132238]/10 text-xs text-[#132238] space-y-2">
                {qualifiesFreeDelivery ? (
                  <p className="font-medium text-[#162D4C]">
                    Complimentary courier delivery unlocked for {selectedCity}.
                  </p>
                ) : (
                  <p>
                    Add <span className="font-semibold tabular-price">{formatPkr(remainingForFree)}</span>{' '}
                    more for complimentary delivery (otherwise {formatPkr(STANDARD_DELIVERY_FEE_PKR)}).
                  </p>
                )}

                <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#132238]/10">
                  <div className="flex items-center gap-1.5 text-[#132238]">
                    <Sparkles className="w-3.5 h-3.5 text-[#9E1B24] shrink-0" />
                    <span>
                      {activeDeal.badge} ({activeDeal.discountLabel} · {activeDeal.code})
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleDeal(!dealEnabled)}
                    className={`min-h-[40px] px-3 py-1.5 text-xs font-medium rounded transition-colors ${
                      dealEnabled
                        ? 'bg-[#125B3D] text-white'
                        : 'bg-white border border-[#132238]/20 text-[#132238]'
                    }`}
                  >
                    {dealEnabled ? 'Applied' : 'Apply'}
                  </button>
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {items.length === 0 ? (
                <div className="py-16 text-center">
                  <div className="w-12 h-12 mx-auto rounded-full bg-[#F3EFE6] flex items-center justify-center text-[#162D4C]">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <p className="mt-4 font-display text-2xl text-[#132238]">Your gift bag is empty</p>
                  <p className="mt-2 text-sm text-[#4D5B6E] max-w-xs mx-auto">
                    Explore Pak Flowers Christmas, New Year, and Valentine&apos;s Day bouquets, simple single-layer cakes, Ferrero hampers, and orchard baskets to build your order.
                  </p>
                </div>
              ) : (
                items.map((item) => {
                  const unitPrice = item.product.pricePkr + item.variant.priceDelta;
                  return (
                    <div
                      key={item.cartKey}
                      className="p-4 bg-white border border-[#132238]/10 rounded-lg flex flex-col gap-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-[11px] uppercase tracking-wider text-[#8A6B3E]">
                            {item.product.category}
                          </p>
                          <h3 className="text-sm font-semibold text-[#132238] mt-0.5 truncate">
                            {item.product.name}
                          </h3>
                          <p className="text-xs text-[#4D5B6E] mt-0.5">
                            {item.variant.label} · {item.variant.spec}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.cartKey)}
                          aria-label={`Remove ${item.product.name}`}
                          className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 text-[#7A8796] hover:text-[#9E1B24] transition-colors shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {item.cardMessage && (
                        <p className="text-xs italic text-[#4D5B6E] bg-[#F3EFE6] px-3 py-2 rounded-md">
                          Card: &ldquo;{item.cardMessage}&rdquo;
                        </p>
                      )}

                      <div className="flex items-center justify-between pt-2 border-t border-[#132238]/8">
                        <div className="flex items-center border border-[#132238]/15 rounded-md">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.cartKey, -1)}
                            aria-label="Decrease quantity"
                            className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 text-[#132238] hover:bg-[#F3EFE6]"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold tabular-price">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.cartKey, 1)}
                            aria-label="Increase quantity"
                            className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 text-[#132238] hover:bg-[#F3EFE6]"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-[#132238] tabular-price">
                          {formatPkr(unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 bg-white border-t border-[#132238]/10 space-y-3">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#4D5B6E]">
                    <span>Subtotal</span>
                    <span className="tabular-price text-[#132238]">{formatPkr(subtotal)}</span>
                  </div>
                  {discountPkr > 0 && (
                    <div className="flex justify-between text-[#125B3D] font-medium">
                      <span>
                        {activeDeal.campaignLabel} ({activeDeal.code} · {activeDeal.discountLabel})
                      </span>
                      <span className="tabular-price">-{formatPkr(discountPkr)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#4D5B6E]">
                    <span>Delivery ({selectedCity})</span>
                    <span className="tabular-price text-[#132238]">
                      {deliveryFee === 0 ? 'Complimentary' : formatPkr(deliveryFee)}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-semibold text-[#132238] pt-2 border-t border-[#132238]/10">
                    <span>Total Payable</span>
                    <span className="tabular-price">
                      {formatPkr(total)}
                      {approxTotal && (
                        <span className="ml-1.5 text-xs font-normal text-[#4D5B6E]">
                          ({approxTotal})
                        </span>
                      )}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full min-h-[48px] py-3 px-4 text-sm font-medium text-[#FBF9F5] bg-[#162D4C] hover:bg-[#0F1F36] border border-[#B08D57]/40 rounded-md transition-colors"
                >
                  Proceed to Checkout
                </button>

                <a
                  href={buildWhatsAppOrderUrl(bagWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] py-3 px-4 text-xs sm:text-sm font-medium text-[#FAF9F6] bg-[#125B3D] hover:bg-[#0E472F] rounded-md transition-colors inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span className="tabular-price">Order Bag on WhatsApp ({WHATSAPP_DISPLAY_NUMBER})</span>
                </a>
              </div>
            )}
          </>
        )}

        {/* Step 2: Checkout Form (City-Only Delivery + Domestic/International Deal) */}
        {step === 'checkout' && (
          <form onSubmit={handlePlaceOrder} className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {!customer ? (
                <div className="p-3 bg-[#F3EFE6] border border-[#B08D57]/35 rounded-md flex items-center justify-between gap-3 text-xs">
                  <span className="text-[#132238]">
                    Sign in with Google or register to save your city &amp; order history.
                  </span>
                  <button
                    type="button"
                    onClick={onOpenRegister}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 font-medium bg-[#162D4C] text-[#FBF9F5] rounded-md shrink-0"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>Sign In</span>
                  </button>
                </div>
              ) : (
                <div className="p-3 bg-[#162D4C]/8 border border-[#162D4C]/25 rounded-md text-xs text-[#132238]">
                  Customer Account: <span className="font-semibold">{customer.fullName || customer.email}</span> ({customer.customerId})
                </div>
              )}

              {formError && (
                <div className="p-3 text-xs text-[#9E1B24] bg-[#9E1B24]/10 border border-[#9E1B24]/25 rounded-md">
                  {formError}
                </div>
              )}

              {/* Valentine's Day / Holiday Deal & Domestic vs International Selector */}
              <div className="p-3.5 bg-[#F3EFE6] border border-[#B08D57]/40 rounded-md space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#132238]">
                    {activeDeal.campaignLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleDeal(!dealEnabled)}
                    className={`px-2 py-1 text-[11px] font-medium rounded ${
                      dealEnabled
                        ? 'bg-[#125B3D] text-white'
                        : 'bg-white text-[#132238] border border-[#132238]/20'
                    }`}
                  >
                    {dealEnabled ? `${activeDeal.code} Active` : 'Enable Deal'}
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-1.5">
                  {(['christmas', 'new_year', 'valentine'] as DealCampaign[]).map((camp) => {
                    const active = dealCampaign === camp;
                    const labelMap: Record<DealCampaign, string> = {
                      christmas: '1. Christmas',
                      new_year: '2. New Year',
                      valentine: "3. Valentine's",
                    };
                    return (
                      <button
                        key={camp}
                        type="button"
                        onClick={() => onSelectCampaign(camp)}
                        className={`px-2 py-1.5 text-[11px] font-medium rounded border transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-[#9E1B24] text-white border-[#9E1B24]'
                            : 'bg-white text-[#132238] border-[#132238]/15'
                        }`}
                      >
                        {labelMap[camp]}
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {(['domestic', 'international'] as CustomerMarket[]).map((m) => {
                    const info = campaignDeals[m];
                    const active = customerMarket === m;
                    return (
                      <button
                        key={m}
                        type="button"
                        onClick={() => onSelectMarket(m)}
                        className={`p-2 text-left rounded border text-xs transition-colors ${
                          active
                            ? 'bg-[#162D4C] text-[#FBF9F5] border-[#162D4C]'
                            : 'bg-white text-[#132238] border-[#132238]/15'
                        }`}
                      >
                        <p className="font-semibold">{m === 'domestic' ? 'Domestic (PK)' : 'International'}</p>
                        <p className={active ? 'text-[#D4B47C] text-[11px]' : 'text-[#4D5B6E] text-[11px]'}>
                          {info.discountLabel} · {info.code}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {customerMarket === 'international' && (
                <div>
                  <label
                    htmlFor="chk-country"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#132238] mb-1.5"
                  >
                    Sending From Country
                  </label>
                  <select
                    id="chk-country"
                    value={senderCountry}
                    onChange={(e) => setSenderCountry(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm bg-white border border-[#132238]/15 rounded-md text-[#132238] focus:outline-none focus:ring-2 focus:ring-[#162D4C]"
                  >
                    {INTERNATIONAL_SENDER_COUNTRIES.map((country) => (
                      <option key={country} value={country}>
                        {country}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label htmlFor="chk-city" className="block text-xs font-semibold uppercase tracking-wider text-[#132238] mb-1.5">
                  Delivery City (City Only)
                </label>
                <select
                  id="chk-city"
                  value={selectedCity}
                  onChange={(e) => onSelectCity(e.target.value as DeliveryCity)}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#132238]/15 rounded-md text-[#132238] focus:outline-none focus:ring-2 focus:ring-[#162D4C]"
                >
                  {DELIVERY_CITIES.map((c) => (
                    <option key={c.city} value={c.city}>
                      {c.city}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="chk-slot" className="block text-xs font-semibold uppercase tracking-wider text-[#132238] mb-1.5">
                  Preferred Delivery Window
                </label>
                <select
                  id="chk-slot"
                  value={deliverySlot}
                  onChange={(e) => setDeliverySlot(e.target.value as DeliverySlot)}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#132238]/15 rounded-md text-[#132238] focus:outline-none focus:ring-2 focus:ring-[#162D4C]"
                >
                  {DELIVERY_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="chk-name" className="block text-xs font-semibold uppercase tracking-wider text-[#132238] mb-1.5">
                  Recipient Full Name
                </label>
                <input
                  id="chk-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g., Ayesha Siddiqui"
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#132238]/15 rounded-md text-[#132238] focus:outline-none focus:ring-2 focus:ring-[#162D4C]"
                />
              </div>

              <div>
                <label htmlFor="chk-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#132238] mb-1.5">
                  Recipient Mobile / WhatsApp Number
                </label>
                <input
                  id="chk-phone"
                  type="tel"
                  required
                  value={recipientPhone}
                  onChange={(e) => setRecipientPhone(e.target.value)}
                  placeholder="+92 300 9650835"
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#132238]/15 rounded-md text-[#132238] focus:outline-none focus:ring-2 focus:ring-[#162D4C]"
                />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#132238] mb-2">
                  Select Payment Method
                </p>
                <div className="space-y-2">
                  {PAYMENT_METHODS.map((method) => {
                    const active = paymentMethod === method;
                    return (
                      <label
                        key={method}
                        className={`flex items-center justify-between px-3 py-2.5 rounded-md border text-sm cursor-pointer transition-colors ${
                          active
                            ? 'bg-[#162D4C]/8 border-[#162D4C] text-[#132238] font-medium'
                            : 'bg-white border-[#132238]/15 text-[#4D5B6E]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <PaymentLogo method={method} className="w-7 h-7 shrink-0" />
                          <span>{method}</span>
                        </div>
                        <input
                          type="radio"
                          name="payment-method"
                          value={method}
                          checked={active}
                          onChange={() => setPaymentMethod(method)}
                          className="accent-[#162D4C]"
                        />
                      </label>
                    );
                  })}
                </div>

                {selectedBankInfo ? (
                  <div className="mt-3 p-3.5 bg-[#F3EFE6] border border-[#B08D57]/40 rounded-md space-y-2 text-xs">
                    <p className="font-semibold text-[#132238]">
                      {selectedBankInfo.name} ({selectedBankInfo.channelType})
                    </p>
                    <div className="space-y-1.5 bg-white p-2.5 rounded border border-[#132238]/10">
                      <p className="text-[#4D5B6E]">
                        Account Title:{' '}
                        <span className="font-semibold text-[#132238]">
                          {selectedBankInfo.accountTitle}
                        </span>
                      </p>
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[#4D5B6E]">
                          Account No.:{' '}
                          <span className="font-semibold text-[#132238] tabular-price">
                            {selectedBankInfo.accountNumber}
                          </span>
                        </p>
                        <button
                          type="button"
                          onClick={() => handleCopy('chk-acc', selectedBankInfo.accountNumber)}
                          aria-label="Copy account number"
                          className="p-1 text-[#162D4C] hover:bg-[#F3EFE6] rounded"
                        >
                          {copiedKey === 'chk-acc' ? (
                            <Check className="w-3.5 h-3.5 text-[#125B3D]" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                      {selectedBankInfo.iban && (
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-[#4D5B6E] break-all">
                            IBAN:{' '}
                            <span className="font-semibold text-[#132238] tabular-price">
                              {selectedBankInfo.iban}
                            </span>
                          </p>
                          <button
                            type="button"
                            onClick={() => handleCopy('chk-iban', selectedBankInfo.iban || '')}
                            aria-label="Copy IBAN"
                            className="p-1 text-[#162D4C] hover:bg-[#F3EFE6] rounded shrink-0"
                          >
                            {copiedKey === 'chk-iban' ? (
                              <Check className="w-3.5 h-3.5 text-[#125B3D]" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      )}
                      {selectedBankInfo.branch && (
                        <p className="text-[#4D5B6E]">
                          Branch:{' '}
                          <span className="font-semibold text-[#132238]">
                            {selectedBankInfo.branch}
                          </span>
                        </p>
                      )}
                    </div>
                    <p className="text-[#4D5B6E] leading-relaxed">{selectedBankInfo.helperText}</p>
                  </div>
                ) : (
                  (paymentMethod === 'Raast' || paymentMethod === 'Easypaisa') && (
                    <div className="mt-3 p-3.5 bg-[#F3EFE6] border border-[#B08D57]/40 rounded-md space-y-1.5 text-xs">
                      <p className="font-semibold text-[#132238]">{paymentMethod} Transfer</p>
                      <p className="text-[#4D5B6E] leading-relaxed">
                        Send your order confirmation to WhatsApp{' '}
                        <span className="font-semibold text-[#132238] tabular-price">
                          {WHATSAPP_DISPLAY_NUMBER}
                        </span>{' '}
                        for instant {paymentMethod} verification.
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="p-6 bg-white border-t border-[#132238]/10 space-y-3">
              {discountPkr > 0 && (
                <div className="flex justify-between text-xs font-medium text-[#125B3D]">
                  <span>{activeDeal.campaignLabel} ({activeDeal.code})</span>
                  <span className="tabular-price">-{formatPkr(discountPkr)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-semibold text-[#132238]">
                <span>Total ({paymentMethod})</span>
                <span className="tabular-price">
                  {formatPkr(total)}
                  {approxTotal && (
                    <span className="ml-1.5 text-xs font-normal text-[#4D5B6E]">({approxTotal})</span>
                  )}
                </span>
              </div>
              <button
                type="submit"
                className="w-full min-h-[48px] py-3 px-4 text-sm font-medium text-[#FBF9F5] bg-[#162D4C] hover:bg-[#0F1F36] border border-[#B08D57]/40 rounded-md transition-colors"
              >
                Confirm Order · {formatPkr(total)}
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Order Confirmation Receipt */}
        {step === 'receipt' && receipt && (
          <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="p-5 bg-[#102138] text-[#FBF9F5] rounded-lg border border-[#B08D57]/40">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#D4B47C]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Order #{receipt.orderNumber} Confirmed</span>
                </div>
                <h3 className="font-display text-2xl font-semibold mt-2">
                  Preparing your Pak Flowers parcel for {receipt.city}
                </h3>
                <p className="mt-1.5 text-xs text-[#FBF9F5]/85 leading-relaxed">
                  Dispatched for {receipt.deliverySlot} to {receipt.customerName} ({receipt.recipientPhone}).
                </p>
              </div>

              {/* Share / Transfer Receipt Actions */}
              <div className="p-4 bg-[#F3EFE6] border border-[#B08D57]/40 rounded-lg space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#132238]">
                  Share / Transfer Order Receipt
                </p>
                <p className="text-xs text-[#4D5B6E]">
                  Send your itemized receipt or payment confirmation directly to WhatsApp{' '}
                  <span className="font-semibold text-[#132238] tabular-price">{WHATSAPP_DISPLAY_NUMBER}</span>{' '}
                  and email <span className="font-semibold text-[#132238]">{STORE_CONTACT_EMAIL}</span>.
                </p>

                <div className="grid grid-cols-1 gap-2 pt-1">
                  <a
                    href={buildWhatsAppOrderUrl(formatReceiptText(receipt))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[48px] py-3 px-3 text-xs sm:text-sm font-medium text-white bg-[#125B3D] hover:bg-[#0E472F] rounded-md transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span className="tabular-price">Share Receipt on WhatsApp ({WHATSAPP_DISPLAY_NUMBER})</span>
                  </a>

                  <a
                    href={buildReceiptEmailUrl(receipt)}
                    className="w-full min-h-[48px] py-3 px-3 text-xs sm:text-sm font-medium text-[#FBF9F5] bg-[#162D4C] hover:bg-[#0F1F36] rounded-md transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <Mail className="w-4 h-4 text-[#D4B47C]" />
                    <span>Email Receipt to {STORE_CONTACT_EMAIL}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy('receipt', formatReceiptText(receipt))}
                    className="w-full min-h-[44px] py-2.5 px-3 text-xs font-medium text-[#132238] bg-white border border-[#132238]/15 hover:border-[#162D4C] rounded-md transition-colors inline-flex items-center justify-center gap-2"
                  >
                    {copiedKey === 'receipt' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#125B3D]" />
                        <span>Receipt Copied to Clipboard</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Receipt Summary</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="p-4 bg-white border border-[#132238]/10 rounded-lg space-y-2.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#4D5B6E]">Customer Type</span>
                  <span className="font-medium text-[#132238]">
                    {receipt.customerMarket === 'international'
                      ? `International (${receipt.senderCountry || 'Global'})`
                      : 'Domestic (Pakistan)'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#4D5B6E]">Placed At</span>
                  <span className="font-medium text-[#132238]">{receipt.createdAt}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#4D5B6E]">Payment Method</span>
                  <span className="font-medium text-[#132238]">{receipt.paymentMethod}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#4D5B6E] shrink-0">Delivery City</span>
                  <span className="font-medium text-[#132238] text-right">{receipt.city}</span>
                </div>
              </div>

              {receiptBankInfo && (
                <div className="p-4 bg-[#F3EFE6] border border-[#B08D57]/40 rounded-lg space-y-2 text-xs">
                  <p className="font-semibold uppercase tracking-wider text-[#132238]">
                    {receiptBankInfo.name} Transfer Details
                  </p>
                  <div className="bg-white p-3 rounded border border-[#132238]/10 space-y-1">
                    <p className="text-[#4D5B6E]">
                      Title:{' '}
                      <span className="font-semibold text-[#132238]">
                        {receiptBankInfo.accountTitle}
                      </span>
                    </p>
                    <p className="text-[#4D5B6E]">
                      Account No.:{' '}
                      <span className="font-semibold text-[#132238] tabular-price">
                        {receiptBankInfo.accountNumber}
                      </span>
                    </p>
                    {receiptBankInfo.iban && (
                      <p className="text-[#4D5B6E] break-all">
                        IBAN:{' '}
                        <span className="font-semibold text-[#132238] tabular-price">
                          {receiptBankInfo.iban}
                        </span>
                      </p>
                    )}
                    {receiptBankInfo.branch && (
                      <p className="text-[#4D5B6E]">
                        Branch:{' '}
                        <span className="font-semibold text-[#132238]">
                          {receiptBankInfo.branch}
                        </span>
                      </p>
                    )}
                  </div>
                </div>
              )}

              <div className="p-4 bg-white border border-[#132238]/10 rounded-lg space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4D5B6E]">
                  Itemized Receipt
                </p>
                {receipt.items.map((item) => (
                  <div key={item.cartKey} className="flex justify-between text-xs text-[#132238] gap-3">
                    <span>
                      {item.quantity} × {item.product.name} ({item.variant.label})
                    </span>
                    <span className="tabular-price font-medium shrink-0">
                      {formatPkr((item.product.pricePkr + item.variant.priceDelta) * item.quantity)}
                    </span>
                  </div>
                ))}
                {receipt.discountPkr && receipt.discountPkr > 0 && (
                  <div className="flex justify-between text-xs text-[#125B3D] font-medium">
                    <span>Deal Discount ({receipt.dealCode})</span>
                    <span className="tabular-price">-{formatPkr(receipt.discountPkr)}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-[#132238]/10 flex justify-between text-sm font-semibold text-[#132238]">
                  <span>Total</span>
                  <span className="tabular-price">{formatPkr(receipt.totalPkr)}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCloseDrawer}
              className="w-full py-3 px-4 text-sm font-medium text-[#FBF9F5] bg-[#162D4C] hover:bg-[#0F1F36] rounded-md transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
