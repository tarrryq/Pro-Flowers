import React, { useEffect, useState } from 'react';
import { MessageCircle, Minus, Plus, X } from 'lucide-react';
import { getActiveDeal, WHATSAPP_DISPLAY_NUMBER } from '../data/catalog';
import { CurrencyDisplay, CustomerMarket, DealCampaign, DeliveryCity, Product, ProductVariant } from '../types/store';
import { buildWhatsAppOrderUrl, formatApproxCurrency, formatPkr } from '../utils/format';
import { ProductVisual } from './BotanicalArtwork';

interface ProductDetailModalProps {
  product: Product | null;
  selectedCity: DeliveryCity;
  dealCampaign: DealCampaign;
  customerMarket: CustomerMarket;
  dealEnabled: boolean;
  displayCurrency: CurrencyDisplay;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    variant: ProductVariant,
    quantity: number,
    cardMessage: string
  ) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  selectedCity,
  dealCampaign,
  customerMarket,
  dealEnabled,
  displayCurrency,
  onClose,
  onAddToCart,
}) => {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [cardMessage, setCardMessage] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0]);
      setQuantity(1);
      setCardMessage('');
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product || !selectedVariant) return null;

  const activeDeal = getActiveDeal(dealCampaign, customerMarket);
  const baseUnitPrice = product.pricePkr + selectedVariant.priceDelta;
  const unitPrice = dealEnabled
    ? Math.round(baseUnitPrice * (1 - activeDeal.discountRate))
    : baseUnitPrice;
  const lineTotal = unitPrice * quantity;
  const approxLineTotal = formatApproxCurrency(lineTotal, displayCurrency);

  const whatsappDirectMessage = [
    `Assalam-o-Alaikum Pak Flowers!`,
    `I would like to order (${customerMarket === 'international' ? 'International' : 'Domestic'}):`,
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
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#102138]/60 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FBF9F5] border border-[#B08D57]/35 rounded-lg shadow-2xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="md:col-span-6 bg-[#F3EFE6] p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#132238]/10">
          <div className="rounded-md overflow-hidden border border-[#132238]/10 bg-white">
            <ProductVisual
              image={product.image}
              department={product.department}
              name={product.name}
              category={product.category}
              unitLabel={selectedVariant.spec}
            />
          </div>

          <div className="mt-5 pt-4 border-t border-[#132238]/10 space-y-2 text-xs text-[#4D5B6E]">
            <div className="flex items-center justify-between">
              <span>Dispatch Hub ({selectedCity})</span>
              <span className="font-medium text-[#132238]">Order by 2:00 PM PKT (Same-Day)</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Delivery Charges</span>
              <span className="font-medium text-[#132238]">Rs. 450 (FREE on Rs. 11,000+)</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Complimentary Enclosure</span>
              <span className="font-medium text-[#132238]">Gold-Sealed Greeting Card</span>
            </div>
            <div className="flex items-center justify-between">
              <span>WhatsApp Express</span>
              <span className="font-medium text-[#132238] tabular-price">{WHATSAPP_DISPLAY_NUMBER}</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#8A6B3E]">
                  {product.category} · {selectedVariant.spec}
                </p>
                <h2
                  id="pdp-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-[#132238] mt-1 leading-tight"
                >
                  {product.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close product details"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 text-[#4D5B6E] hover:text-[#132238] rounded-md hover:bg-[#132238]/5 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-3 flex flex-wrap items-baseline gap-3 tabular-price">
              <span className="text-xl font-semibold text-[#132238]">{formatPkr(unitPrice)}</span>
              {dealEnabled && (
                <span className="text-sm text-[#7A8796] line-through">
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
              <span className="text-xs text-[#162D4C] font-medium">City: {selectedCity}</span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#4D5B6E]">{product.description}</p>

            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#132238] mb-2.5">
                Select Arrangement / Size
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {product.variants.map((variant) => {
                  const active = variant.id === selectedVariant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`p-3 text-left rounded-md border transition-colors ${
                        active
                          ? 'bg-[#162D4C] text-[#FBF9F5] border-[#162D4C]'
                          : 'bg-white text-[#132238] border-[#132238]/15 hover:border-[#B08D57]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                        <span>{variant.label}</span>
                        <span className="tabular-price">
                          {formatPkr(product.pricePkr + variant.priceDelta)}
                        </span>
                      </div>
                      <p
                        className={`mt-1 text-[11px] ${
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

            <div className="mt-5">
              <label
                htmlFor="pdp-card-note"
                className="block text-xs font-semibold uppercase tracking-wider text-[#132238] mb-1.5"
              >
                Free Greeting Card Message (Optional)
              </label>
              <textarea
                id="pdp-card-note"
                rows={2}
                maxLength={200}
                value={cardMessage}
                onChange={(e) => setCardMessage(e.target.value)}
                placeholder="Write a note to print on the sealed card..."
                className="w-full px-3 py-2 text-sm bg-white border border-[#132238]/15 rounded-md text-[#132238] placeholder:text-[#7A8796] focus:outline-none focus:ring-2 focus:ring-[#162D4C]"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[#132238]/10 space-y-2.5">
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-[#132238]/20 rounded-md bg-white shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="min-w-[44px] min-h-[48px] flex items-center justify-center p-2.5 text-[#132238] hover:bg-[#F3EFE6] transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-3 text-sm font-semibold tabular-price min-w-[2.25rem] text-center">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="min-w-[44px] min-h-[48px] flex items-center justify-center p-2.5 text-[#132238] hover:bg-[#F3EFE6] transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="submit"
                className="flex-1 min-h-[48px] py-3 px-5 text-sm font-medium text-[#FBF9F5] bg-[#162D4C] hover:bg-[#0F1F36] border border-[#B08D57]/40 rounded-md transition-colors tabular-price whitespace-nowrap"
              >
                Add to Bag · {formatPkr(lineTotal)}
                {approxLineTotal ? ` (${approxLineTotal})` : ''}
              </button>
            </div>

            <a
              href={buildWhatsAppOrderUrl(whatsappDirectMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] py-3 px-4 text-xs sm:text-sm font-medium text-[#FAF9F6] bg-[#125B3D] hover:bg-[#0E472F] rounded-md transition-colors inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="tabular-price">Order Directly on WhatsApp ({WHATSAPP_DISPLAY_NUMBER})</span>
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};
