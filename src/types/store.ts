export type Department = 'flowers' | 'chocolates' | 'cakes' | 'fruits';

export type CustomerMarket = 'domestic' | 'international';

export type DealCampaign = 'christmas' | 'new_year' | 'valentine';

export type CurrencyDisplay = 'PKR' | 'USD' | 'GBP' | 'AED';

export type DeliveryCity =
  | 'Faisalabad'
  | 'Lahore'
  | 'Karachi'
  | 'Islamabad'
  | 'Rawalpindi'
  | 'Multan'
  | 'Peshawar'
  | 'Dubai'
  | 'London'
  | 'Riyadh'
  | 'Toronto'
  | 'New York';

export type DeliverySlot =
  | 'Same-Day Express (3-4 hrs)'
  | 'Midnight Surprise (11:45 PM - 12:15 AM)'
  | 'Scheduled Morning (10 AM - 1 PM)'
  | 'Scheduled Evening (5 PM - 8 PM)';

export type PaymentMethod =
  | 'Cash on Delivery (COD)'
  | 'Credit / Debit Card'
  | 'Raast'
  | 'Askari Bank'
  | 'Meezan Bank'
  | 'Meezan Bank (USD)'
  | 'JazzCash'
  | 'Easypaisa';

export interface BankPaymentAccount {
  id: 'Askari Bank' | 'Meezan Bank' | 'Meezan Bank (USD)' | 'JazzCash';
  name: string;
  channelType: 'Direct Bank IBFT' | 'USD Dollar Account' | 'Mobile Wallet';
  accountTitle: string;
  accountNumber: string;
  iban?: string;
  branch?: string;
  helperText: string;
}

export interface CustomerProfile {
  customerId: string;
  fullName: string;
  phone: string;
  email: string;
  city: DeliveryCity;
  customerMarket?: CustomerMarket;
  senderCountry?: string;
  registeredAt: string;
}

export interface ProductVariant {
  id: string;
  label: string;
  spec: string;
  priceDelta: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  department: Department;
  category: string;
  occasions: string[];
  pricePkr: number;
  compareAtPkr?: number;
  unitLabel: string;
  originNote: string;
  description: string;
  image: string;
  tag?: string;
  variants: ProductVariant[];
  sameDayEligible: boolean;
}

export interface CartItem {
  cartKey: string;
  product: Product;
  variant: ProductVariant;
  quantity: number;
  cardMessage?: string;
}

export interface OrderReceipt {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  recipientPhone: string;
  city: DeliveryCity;
  customerMarket: CustomerMarket;
  senderCountry?: string;
  dealCode?: string;
  discountPkr?: number;
  deliverySlot: DeliverySlot;
  paymentMethod: PaymentMethod;
  items: CartItem[];
  subtotalPkr: number;
  deliveryFeePkr: number;
  totalPkr: number;
}
