import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import {
  CATALOG_PRODUCTS,
  DELIVERY_CITIES,
  FREE_DELIVERY_THRESHOLD_PKR,
  STANDARD_DELIVERY_FEE_PKR,
  WHATSAPP_DISPLAY_NUMBER,
  getActiveDeal,
} from '../data/catalog';
import {
  CurrencyDisplay,
  CustomerMarket,
  DealCampaign,
  DeliveryCity,
  Department,
  Product,
  ProductVariant,
} from '../types/store';
import { buildWhatsAppOrderUrl, formatApproxCurrency, formatPkr } from '../utils/format';
import { cityToSlug } from '../utils/routes';
import { CITY_URDU_NAMES } from '../utils/seoMeta';

interface ProductPageProps {
  product: Product;
  selectedCity: DeliveryCity;
  dealCampaign: DealCampaign;
  customerMarket: CustomerMarket;
  dealEnabled: boolean;
  displayCurrency: CurrencyDisplay;
  onSelectCity: (city: DeliveryCity) => void;
  onNavigateRoute: (path: string) => void;
  onSelectDepartment: (dept: Department | 'all') => void;
  onAddToCart: (
    product: Product,
    variant: ProductVariant,
    quantity: number,
    cardMessage: string
  ) => void;
  onOpenProduct: (product: Product) => void;
}

const DEPARTMENT_LABELS: Record<Department, string> = {
  flowers: 'Flower Shop · تازہ پھول',
  chocolates: 'Chocolate Boutique · چاکلیٹ',
  cakes: 'Single-Layer Cakes · کیک',
  fruits: 'Orchard Fruit Shop · تازہ پھل',
};

export const ProductPage: React.FC<ProductPageProps> = ({
  product,
  selectedCity,
  dealCampaign,
  customerMarket,
  dealEnabled,
  displayCurrency,
  onSelectCity,
  onNavigateRoute,
  onSelectDepartment,
  onAddToCart,
  onOpenProduct,
}) => {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(product.variants[0]);
  const [quantity, setQuantity] = useState(1);
  const [cardMessage, setCardMessage] = useState('');
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setSelectedVariant(product.variants[0]);
    setQuantity(1);
    setCardMessage('');
    setImgFailed(false);
  }, [product]);

  const activeDeal = getActiveDeal(dealCampaign, customerMarket);
  const baseUnitPrice = product.pricePkr + selectedVariant.priceDelta;
  const unitPrice = dealEnabled
    ? Math.round(baseUnitPrice * (1 - activeDeal.discountRate))
    : baseUnitPrice;
  const lineTotal = unitPrice * quantity;
  const approxLineTotal = formatApproxCurrency(lineTotal, displayCurrency);
  const cityInfo = DELIVERY_CITIES.find((c) => c.city === selectedCity) || DELIVERY_CITIES[0];
  const cityUrdu = CITY_URDU_NAMES[selectedCity];

  const relatedProducts = CATALOG_PRODUCTS.filter(
    (p) => p.department === product.department && p.id !== product.id
  ).slice(0, 3);

  const whatsappDirectMessage = [
    `Assalam-o-Alaikum Pak Flowers!`,
    `Product Link: ${typeof window !== 'undefined' ? window.location.href : ''}`,
    `Customer Type: ${customerMarket === 'international' ? 'International' : 'Domestic'}`,
    `- Product: ${product.name}`,
    `- Option: ${selectedVariant.label} (${selectedVariant.spec})`,
    `- Quantity: ${quantity}`,
    `- Delivery City: ${selectedCity}`,
    dealEnabled ? `- ${activeDeal.campaignLabel}: ${activeDeal.code} (${activeDeal.discountLabel})` : '',
    `- Total: ${formatPkr(lineTotal)}`,
    cardMessage.trim() ? `- Card Note: "${cardMessage.trim()}"` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddToCart(product, selectedVariant, quantity, cardMessage.trim());
  };

  return (
    <section className="py-8 sm:py-12 bg-[#FBF9F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#4D5B6E]">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onSelectDepartment('all');
              onNavigateRoute('/');
            }}
            className="inline-flex items-center gap-1.5 min-h-[36px] hover:text-[#132238] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Home</span>
          </a>
          <span aria-hidden="true">/</span>
          <a
            href={`/${product.department}`}
            onClick={(e) => {
              e.preventDefault();
              onSelectDepartment(product.department);
              onNavigateRoute(`/${product.department}`);
            }}
            className="inline-flex items-center min-h-[36px] hover:text-[#132238] hover:underline"
          >
            {DEPARTMENT_LABELS[product.department]}
          </a>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-[#132238]">{product.name}</span>
        </nav>

        {/* Main 2-Column Dedicated Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Large Studio Image + Delivery Highlights */}
          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-lg overflow-hidden bg-[#EFEAE0] border border-[#B08D57]/30 aspect-[4/3]">
              {!imgFailed ? (
                <img
                  src={product.image}
                  alt={`${product.name} — ${product.category} (${selectedVariant.spec})`}
                  width={800}
                  height={598}
                  referrerPolicy="no-referrer"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#F3EFE6]">
                  <span className="font-display text-3xl text-[#132238]">{product.name}</span>
                  <span className="mt-2 text-xs text-[#4D5B6E]">{product.category}</span>
                </div>
              )}
            </div>

            <div className="p-5 bg-white border border-[#132238]/10 rounded-lg space-y-3 text-xs sm:text-sm text-[#4D5B6E]">
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#8A6B3E] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#132238]">
                    Same-Day Dispatch in {selectedCity} {cityUrdu ? `(${cityUrdu})` : ''}
                  </p>
                  <p className="mt-0.5">
                    {cityInfo.hub} · {cityInfo.cutoff}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 pt-2.5 border-t border-[#132238]/8">
                <ShieldCheck className="w-4 h-4 text-[#125B3D] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#132238]">
                    Delivery Fee: {lineTotal >= FREE_DELIVERY_THRESHOLD_PKR ? 'FREE Courier Shipping' : `${formatPkr(STANDARD_DELIVERY_FEE_PKR)} Flat`}
                  </p>
                  <p className="mt-0.5">
                    Free nationwide shipping on orders {formatPkr(FREE_DELIVERY_THRESHOLD_PKR)}+. Complimentary gold-sealed greeting card included.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 pt-2.5 border-t border-[#132238]/8">
                <CheckCircle2 className="w-4 h-4 text-[#162D4C] shrink-0 mt-0.5" />
                <p>
                  تازہ پھول آن لائن · سالگرہ کا تحفہ · نکاح کے پھول · Phool Online &amp; Birthday Gifts Pakistan
                </p>
              </div>
            </div>
          </div>

          {/* Right: Pricing, Variants, City & Order Actions */}
          <form onSubmit={handleSubmit} className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-lg border border-[#132238]/10 space-y-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#8A6B3E]">
                {product.category} · {selectedVariant.spec}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#132238] mt-1.5 leading-tight">
                {product.name}
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-[#4D5B6E]">{product.originNote}</p>

              <div className="mt-4 flex flex-wrap items-baseline gap-3 tabular-price">
                <span className="text-2xl sm:text-3xl font-semibold text-[#132238]">
                  {formatPkr(unitPrice)}
                </span>
                {dealEnabled && (
                  <span className="text-base text-[#7A8796] line-through">
                    {formatPkr(baseUnitPrice)}
                  </span>
                )}
                {product.compareAtPkr && selectedVariant.priceDelta === 0 && (
                  <span className="text-xs text-[#4D5B6E]">
                    Prev. price: <span className="line-through">{formatPkr(product.compareAtPkr)}</span>
                  </span>
                )}
                {dealEnabled && (
                  <span className="text-xs font-semibold text-[#9E1B24]">
                    {activeDeal.discountLabel} ({activeDeal.code})
                  </span>
                )}
              </div>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-[#4D5B6E]">
              {product.description}
            </p>

            {/* Size / Arrangement Variants */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#132238] mb-2.5">
                Select Size / Presentation
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.variants.map((variant) => {
                  const active = variant.id === selectedVariant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`min-h-[56px] p-3.5 text-left rounded-md border transition-colors ${
                        active
                          ? 'bg-[#162D4C] text-[#FBF9F5] border-[#162D4C]'
                          : 'bg-[#FBF9F5] text-[#132238] border-[#132238]/15 hover:border-[#B08D57]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs sm:text-sm font-semibold">
                        <span>{variant.label}</span>
                        <span className="tabular-price">
                          {formatPkr(product.pricePkr + variant.priceDelta)}
                        </span>
                      </div>
                      <p
                        className={`mt-1 text-xs ${
                          active ? 'text-[#FBF9F5]/80' : 'text-[#4D5B6E]'
                        }`}
                      >
                        {variant.spec}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Delivery City Picker */}
            <div>
              <label
                htmlFor="product-page-city"
                className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#132238] mb-1.5"
              >
                <MapPin className="w-3.5 h-3.5 text-[#8A6B3E]" />
                <span>Delivery City</span>
              </label>
              <select
                id="product-page-city"
                value={selectedCity}
                onChange={(e) => onSelectCity(e.target.value as DeliveryCity)}
                className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-[#132238]/20 rounded-md text-[#132238] focus:outline-none focus:ring-2 focus:ring-[#162D4C]"
              >
                {DELIVERY_CITIES.map((c) => (
                  <option key={c.city} value={c.city}>
                    {c.city} — {c.cutoff}
                  </option>
                ))}
              </select>
            </div>

            {/* Greeting Card Message */}
            <div>
              <label
                htmlFor="product-page-card"
                className="block text-xs font-semibold uppercase tracking-wider text-[#132238] mb-1.5"
              >
                Free Greeting Card Message (Optional)
              </label>
              <textarea
                id="product-page-card"
                rows={2}
                maxLength={200}
                value={cardMessage}
                onChange={(e) => setCardMessage(e.target.value)}
                placeholder="Write a personal greeting or Nikah/Birthday wishes..."
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#132238]/20 rounded-md text-[#132238] placeholder:text-[#7A8796] focus:outline-none focus:ring-2 focus:ring-[#162D4C]"
              />
            </div>

            {/* Quantity + Primary Actions */}
            <div className="pt-4 border-t border-[#132238]/10 space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-[#132238]/20 rounded-md bg-white shrink-0">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="min-w-[44px] min-h-[48px] flex items-center justify-center p-2 text-[#132238] hover:bg-[#F3EFE6]"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-3 text-sm font-semibold tabular-price min-w-[2.5rem] text-center">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="min-w-[44px] min-h-[48px] flex items-center justify-center p-2 text-[#132238] hover:bg-[#F3EFE6]"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="submit"
                  className="flex-1 min-h-[48px] py-3 px-5 text-sm font-medium text-[#FBF9F5] bg-[#162D4C] hover:bg-[#0F1F36] border border-[#B08D57]/40 rounded-md transition-colors tabular-price inline-flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4 text-[#D4B47C]" />
                  <span>
                    Add to Bag · {formatPkr(lineTotal)}
                    {approxLineTotal ? ` (${approxLineTotal})` : ''}
                  </span>
                </button>
              </div>

              <a
                href={buildWhatsAppOrderUrl(whatsappDirectMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] py-3 px-4 text-sm font-medium text-[#FAF9F6] bg-[#125B3D] hover:bg-[#0E472F] rounded-md transition-colors inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span className="tabular-price">Order on WhatsApp ({WHATSAPP_DISPLAY_NUMBER})</span>
              </a>
            </div>
          </form>
        </div>

        {/* City Availability Internal SEO Links */}
        <div className="p-5 bg-[#F3EFE6] border border-[#B08D57]/30 rounded-lg flex flex-wrap items-center gap-2 text-xs text-[#4D5B6E]">
          <span className="font-semibold text-[#132238]">Available Same-Day in:</span>
          {DELIVERY_CITIES.filter((c) => c.scope === 'domestic').map((c) => (
            <a
              key={c.city}
              href={`/${product.department}/${cityToSlug(c.city)}`}
              onClick={(e) => {
                e.preventDefault();
                onSelectCity(c.city);
                onSelectDepartment(product.department);
                onNavigateRoute(`/${product.department}/${cityToSlug(c.city)}`);
              }}
              className="inline-flex items-center min-h-[36px] px-2.5 py-1 bg-white border border-[#132238]/12 rounded text-[#132238] hover:border-[#162D4C]"
            >
              {c.city} ({CITY_URDU_NAMES[c.city] || c.city})
            </a>
          ))}
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="pt-4 border-t border-[#132238]/10">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#132238] mb-5">
              More in {DEPARTMENT_LABELS[product.department]}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((rel) => (
                <a
                  key={rel.id}
                  href={`/product/${rel.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenProduct(rel);
                  }}
                  className="group bg-white border border-[#132238]/10 hover:border-[#B08D57]/60 rounded-lg overflow-hidden flex flex-col transition-all"
                >
                  <div className="aspect-[4/3] bg-[#EFEAE0] overflow-hidden">
                    <img
                      src={rel.image}
                      alt={rel.name}
                      width={800}
                      height={598}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-wider text-[#8A6B3E] truncate">
                        {rel.category}
                      </p>
                      <h3 className="text-sm font-semibold text-[#132238] truncate mt-0.5">
                        {rel.name}
                      </h3>
                    </div>
                    <span className="text-sm font-semibold text-[#132238] tabular-price shrink-0">
                      {formatPkr(rel.pricePkr)}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
