import { STORE_CONTACT_EMAIL, WHATSAPP_INTL_NUMBER } from '../data/catalog';
import { CurrencyDisplay, OrderReceipt } from '../types/store';

export function formatPkr(amount: number): string {
  return `Rs. ${Math.round(amount).toLocaleString('en-PK')}`;
}

const CURRENCY_RATES: Record<Exclude<CurrencyDisplay, 'PKR'>, { symbol: string; rate: number }> = {
  USD: { symbol: '$', rate: 278 },
  GBP: { symbol: '£', rate: 352 },
  AED: { symbol: 'AED ', rate: 75.7 },
};

export function formatApproxCurrency(amountPkr: number, currency: CurrencyDisplay): string | null {
  if (currency === 'PKR') return null;
  const info = CURRENCY_RATES[currency];
  const converted = Math.round(amountPkr / info.rate);
  return `~${info.symbol}${converted.toLocaleString('en-US')}`;
}

export function generateOrderNumber(): string {
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `PK-${suffix}`;
}

export function generateCustomerId(): string {
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `PF-${suffix}`;
}

export function formatReceiptText(receipt: OrderReceipt): string {
  const lines = [
    `PAK FLOWERS — ORDER RECEIPT`,
    `Order #: ${receipt.orderNumber}`,
    `Date: ${receipt.createdAt}`,
    `Customer Type: ${
      receipt.customerMarket === 'international'
        ? `International (${receipt.senderCountry || 'Global Sender'})`
        : 'Domestic (Pakistan)'
    }`,
    `Customer: ${receipt.customerName}`,
    `Mobile: ${receipt.recipientPhone}`,
    `City: ${receipt.city}`,
    `Delivery Slot: ${receipt.deliverySlot}`,
    `Payment Method: ${receipt.paymentMethod}`,
    ``,
    `Items:`,
    ...receipt.items.map(
      (item) =>
        `- ${item.quantity} x ${item.product.name} (${item.variant.label}) = ${formatPkr(
          (item.product.pricePkr + item.variant.priceDelta) * item.quantity
        )}${item.cardMessage ? ` | Card: "${item.cardMessage}"` : ''}`
    ),
    ``,
    `Subtotal: ${formatPkr(receipt.subtotalPkr)}`,
    ...(receipt.discountPkr && receipt.discountPkr > 0
      ? [`Deal Savings (${receipt.dealCode || 'DEAL'}): -${formatPkr(receipt.discountPkr)}`]
      : []),
    `Delivery: ${receipt.deliveryFeePkr === 0 ? 'Complimentary' : formatPkr(receipt.deliveryFeePkr)}`,
    `Total Payable: ${formatPkr(receipt.totalPkr)}`,
  ];
  return lines.join('\n');
}

export function buildWhatsAppOrderUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_INTL_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildReceiptEmailUrl(receipt: OrderReceipt): string {
  const subject = `Pak Flowers Order Receipt #${receipt.orderNumber} (${receipt.city})`;
  const body = formatReceiptText(receipt);
  return `mailto:${STORE_CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
