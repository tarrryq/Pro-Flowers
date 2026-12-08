import React, { useEffect, useState } from 'react';
import { CheckCircle2, LogOut, Mail, MessageCircle, UserCheck, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import {
  DELIVERY_CITIES,
  INTERNATIONAL_SENDER_COUNTRIES,
  STORE_CONTACT_EMAIL,
  WHATSAPP_DISPLAY_NUMBER,
} from '../data/catalog';
import { CustomerMarket, CustomerProfile, DeliveryCity, OrderReceipt } from '../types/store';
import {
  buildReceiptEmailUrl,
  buildWhatsAppOrderUrl,
  formatPkr,
  formatReceiptText,
  generateCustomerId,
} from '../utils/format';

interface CustomerRegisterModalProps {
  isOpen: boolean;
  customer: CustomerProfile | null;
  orderHistory: OrderReceipt[];
  defaultCity: DeliveryCity;
  defaultMarket: CustomerMarket;
  onClose: () => void;
  onRegisterCustomer: (profile: CustomerProfile) => Promise<void> | void;
  onLogoutCustomer: () => Promise<void> | void;
}

export const CustomerRegisterModal: React.FC<CustomerRegisterModalProps> = ({
  isOpen,
  customer,
  orderHistory,
  defaultCity,
  defaultMarket,
  onClose,
  onRegisterCustomer,
  onLogoutCustomer,
}) => {
  const { firebaseUser, authError, clearAuthError, signInWithGoogle } = useAuth();

  const [fullName, setFullName] = useState(customer?.fullName || '');
  const [phone, setPhone] = useState(customer?.phone || '');
  const [email, setEmail] = useState(customer?.email || '');
  const [city, setCity] = useState<DeliveryCity>(customer?.city || defaultCity);
  const [customerMarket, setCustomerMarket] = useState<CustomerMarket>(
    customer?.customerMarket || defaultMarket
  );
  const [senderCountry, setSenderCountry] = useState(
    customer?.senderCountry || INTERNATIONAL_SENDER_COUNTRIES[0]
  );
  const [savedNotice, setSavedNotice] = useState(false);
  const [saving, setSaving] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setFullName(customer?.fullName || firebaseUser?.displayName || '');
    setPhone(customer?.phone || '');
    setEmail(customer?.email || firebaseUser?.email || '');
    setCity(customer?.city || defaultCity);
    setCustomerMarket(customer?.customerMarket || defaultMarket);
    setSenderCountry(customer?.senderCountry || INTERNATIONAL_SENDER_COUNTRIES[0]);
    setSavedNotice(false);
    setSaveError(null);
    clearAuthError();
  }, [isOpen, customer, firebaseUser, defaultCity, defaultMarket, clearAuthError]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleGoogleSignIn = async () => {
    setSigningIn(true);
    setSaveError(null);
    try {
      await signInWithGoogle();
    } finally {
      setSigningIn(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) return;

    const profile: CustomerProfile = {
      customerId: customer?.customerId || generateCustomerId(),
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      city,
      customerMarket,
      senderCountry: customerMarket === 'international' ? senderCountry : undefined,
      registeredAt:
        customer?.registeredAt ||
        new Date().toLocaleDateString('en-PK', { dateStyle: 'medium' }),
    };

    setSaving(true);
    setSaveError(null);
    try {
      await onRegisterCustomer(profile);
      setSavedNotice(true);
      window.setTimeout(() => setSavedNotice(false), 2500);
    } catch (err) {
      setSaveError(
        err instanceof Error
          ? err.message
          : 'Unable to save your customer profile right now.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#102138]/60 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="customer-register-title"
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FBF9F5] border border-[#B08D57]/40 rounded-lg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-white border-b border-[#132238]/10 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wider text-[#8A6B3E]">
              Pak Flowers Customer Account
            </p>
            <h2
              id="customer-register-title"
              className="font-display text-2xl font-semibold text-[#132238]"
            >
              {customer?.fullName
                ? `Welcome, ${customer.fullName}`
                : 'Customer Registration & Sign In'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close registration modal"
            className="p-2 text-[#4D5B6E] hover:text-[#132238] rounded-md hover:bg-[#F3EFE6] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {!firebaseUser && (
            <div className="p-4 bg-[#F3EFE6] border border-[#B08D57]/40 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#132238]">
                  Google Account Sign-In
                </p>
                <p className="text-xs text-[#4D5B6E] mt-0.5">
                  Sign in with Google to save your city and order receipts across devices.
                </p>
              </div>
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={signingIn}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-[#132238] bg-white hover:bg-[#FBF9F5] border border-[#132238]/20 rounded-md shadow-xs transition-colors shrink-0 disabled:opacity-60"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <span>{signingIn ? 'Signing in...' : 'Continue with Google'}</span>
              </button>
            </div>
          )}

          {(customer || firebaseUser) && (
            <div className="p-4 bg-[#102138] text-[#FBF9F5] rounded-lg border border-[#B08D57]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#D4B47C]">
                  <UserCheck className="w-4 h-4" />
                  <span>
                    {customer
                      ? `Registered Member · ID ${customer.customerId}`
                      : 'Google Account Signed In'}
                  </span>
                </div>
                <p className="text-xs text-[#FBF9F5]/80">
                  {firebaseUser?.email
                    ? `${firebaseUser.email} · `
                    : ''}
                  {customer
                    ? `Member since ${customer.registeredAt} · City: ${customer.city}`
                    : 'Complete your WhatsApp number and city below.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => void onLogoutCustomer()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white/10 hover:bg-white/20 rounded-md transition-colors self-start sm:self-center"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          )}

          {(authError || saveError) && (
            <div className="p-3 bg-[#9E1B24]/10 border border-[#9E1B24]/30 rounded-md text-xs font-medium text-[#9E1B24]">
              {saveError || authError}
            </div>
          )}

          {savedNotice && (
            <div className="p-3 bg-[#125B3D]/10 border border-[#125B3D]/30 rounded-md flex items-center gap-2 text-xs font-medium text-[#125B3D]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>
                Customer profile saved! Your city and contact details will auto-fill at checkout.
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="reg-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#132238] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="reg-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g., Ayesha Khan"
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#132238]/15 rounded-md text-[#132238] focus:outline-none focus:ring-2 focus:ring-[#162D4C]"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-phone"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#132238] mb-1.5"
                >
                  Mobile / WhatsApp Number
                </label>
                <input
                  id="reg-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+92 300 9650835"
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#132238]/15 rounded-md text-[#132238] focus:outline-none focus:ring-2 focus:ring-[#162D4C]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="reg-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#132238] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="reg-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#132238]/15 rounded-md text-[#132238] focus:outline-none focus:ring-2 focus:ring-[#162D4C]"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-market"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#132238] mb-1.5"
                >
                  Customer Type
                </label>
                <select
                  id="reg-market"
                  value={customerMarket}
                  onChange={(e) => setCustomerMarket(e.target.value as CustomerMarket)}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#132238]/15 rounded-md text-[#132238] focus:outline-none focus:ring-2 focus:ring-[#162D4C]"
                >
                  <option value="domestic">Domestic Customer (Pakistan · Deal Eligible)</option>
                  <option value="international">International Customer (Abroad · Deal Eligible)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="reg-city"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#132238] mb-1.5"
                >
                  Delivery City (City Only)
                </label>
                <select
                  id="reg-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value as DeliveryCity)}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#132238]/15 rounded-md text-[#132238] focus:outline-none focus:ring-2 focus:ring-[#162D4C]"
                >
                  {DELIVERY_CITIES.map((c) => (
                    <option key={c.city} value={c.city}>
                      {c.city}
                    </option>
                  ))}
                </select>
              </div>

              {customerMarket === 'international' && (
                <div>
                  <label
                    htmlFor="reg-country"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#132238] mb-1.5"
                  >
                    Sending From Country
                  </label>
                  <select
                    id="reg-country"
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
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <p className="text-xs text-[#4D5B6E]">
                Need help registering? Email{' '}
                <a href={`mailto:${STORE_CONTACT_EMAIL}`} className="underline text-[#162D4C]">
                  {STORE_CONTACT_EMAIL}
                </a>
              </p>

              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2.5 text-sm font-medium text-[#FBF9F5] bg-[#162D4C] hover:bg-[#0F1F36] border border-[#B08D57]/40 rounded-md transition-colors disabled:opacity-60"
              >
                {saving
                  ? 'Saving...'
                  : customer
                    ? 'Update Profile'
                    : 'Complete Registration'}
              </button>
            </div>
          </form>

          {/* Saved Order Receipts History */}
          {orderHistory.length > 0 && (
            <div className="pt-5 border-t border-[#132238]/10 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#132238]">
                Recent Order Receipts ({orderHistory.length})
              </h3>
              <div className="space-y-2.5">
                {orderHistory.slice(0, 5).map((ord) => (
                  <div
                    key={ord.orderNumber}
                    className="p-3.5 bg-white border border-[#132238]/10 rounded-md flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-[#132238] tabular-price">
                        Order #{ord.orderNumber} · {formatPkr(ord.totalPkr)}
                      </p>
                      <p className="text-[#4D5B6E] mt-0.5">
                        {ord.city} · {ord.paymentMethod} · {ord.createdAt}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={buildWhatsAppOrderUrl(formatReceiptText(ord))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#125B3D] text-white rounded-md hover:bg-[#0E472F] transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp {WHATSAPP_DISPLAY_NUMBER}</span>
                      </a>
                      <a
                        href={buildReceiptEmailUrl(ord)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#F3EFE6] text-[#132238] border border-[#132238]/15 rounded-md hover:border-[#162D4C] transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Email</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
