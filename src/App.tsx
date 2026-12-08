/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { CraftsmanshipAndFooter } from './components/CraftsmanshipAndFooter';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HeroSection } from './components/HeroSection';
import { HolidayDealBanner } from './components/HolidayDealBanner';
import { Navbar } from './components/Navbar';
import { SeoHead } from './components/SeoHead';
import { StorefrontCatalog } from './components/StorefrontCatalog';
import { useAuth } from './contexts/AuthContext';

const CartDrawer = lazy(() =>
  import('./components/CartDrawer').then((m) => ({ default: m.CartDrawer }))
);
const CustomerRegisterModal = lazy(() =>
  import('./components/CustomerRegisterModal').then((m) => ({
    default: m.CustomerRegisterModal,
  }))
);
const InfoPages = lazy(() =>
  import('./components/InfoPages').then((m) => ({ default: m.InfoPages }))
);
const ProductDetailModal = lazy(() =>
  import('./components/ProductDetailModal').then((m) => ({
    default: m.ProductDetailModal,
  }))
);
const ProductPage = lazy(() =>
  import('./components/ProductPage').then((m) => ({ default: m.ProductPage }))
);
import { CATALOG_PRODUCTS, DELIVERY_CITIES } from './data/catalog';
import {
  CartItem,
  CurrencyDisplay,
  CustomerMarket,
  CustomerProfile,
  DealCampaign,
  DeliveryCity,
  DeliverySlot,
  Department,
  OrderReceipt,
  PaymentMethod,
  Product,
  ProductVariant,
} from './types/store';
import { AppPageRoute, parsePathname } from './utils/routes';

const STORAGE_CART_KEY = 'pak_flowers_cart_v1';
const STORAGE_CITY_KEY = 'pak_flowers_city_v1';
const STORAGE_CUSTOMER_KEY = 'pak_flowers_customer_v1';
const STORAGE_ORDERS_KEY = 'pak_flowers_orders_v1';
const STORAGE_MARKET_KEY = 'pak_flowers_market_v1';

interface ApiOrderItem {
  productId: string;
  productName: string;
  productCategory: string;
  variantId: string;
  variantLabel: string;
  variantSpec: string;
  unitPricePkr: number;
  quantity: number;
  cardMessage?: string;
}

interface ApiOrderRecord {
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
  subtotalPkr: number;
  deliveryFeePkr: number;
  totalPkr: number;
  items: ApiOrderItem[];
}

function hydrateApiOrderToReceipt(apiOrder: ApiOrderRecord): OrderReceipt {
  const items: CartItem[] = apiOrder.items.map((item, idx) => {
    const matchedProduct = CATALOG_PRODUCTS.find((p) => p.id === item.productId);
    const matchedVariant = matchedProduct?.variants.find(
      (v) => v.id === item.variantId
    );
    const fallbackProduct: Product = matchedProduct ?? {
      id: item.productId,
      slug: item.productId,
      name: item.productName,
      department: 'flowers',
      category: item.productCategory,
      occasions: [],
      pricePkr: item.unitPricePkr,
      unitLabel: item.variantLabel,
      originNote: item.variantSpec,
      description: '',
      image: '/src/assets/images/hero_floral_gifting_1796648507490.webp',
      variants: [
        {
          id: item.variantId,
          label: item.variantLabel,
          spec: item.variantSpec,
          priceDelta: 0,
        },
      ],
      sameDayEligible: true,
    };

    const variant: ProductVariant = matchedVariant ?? {
      id: item.variantId,
      label: item.variantLabel,
      spec: item.variantSpec,
      priceDelta: Math.max(0, item.unitPricePkr - fallbackProduct.pricePkr),
    };

    return {
      cartKey: `${item.productId}::${item.variantId}::${idx}`,
      product: fallbackProduct,
      variant,
      quantity: item.quantity,
      cardMessage: item.cardMessage,
    };
  });

  return {
    orderNumber: apiOrder.orderNumber,
    createdAt: apiOrder.createdAt,
    customerName: apiOrder.customerName,
    recipientPhone: apiOrder.recipientPhone,
    city: apiOrder.city,
    customerMarket: apiOrder.customerMarket,
    senderCountry: apiOrder.senderCountry,
    dealCode: apiOrder.dealCode,
    discountPkr: apiOrder.discountPkr,
    deliverySlot: apiOrder.deliverySlot,
    paymentMethod: apiOrder.paymentMethod,
    items,
    subtotalPkr: apiOrder.subtotalPkr,
    deliveryFeePkr: apiOrder.deliveryFeePkr,
    totalPkr: apiOrder.totalPkr,
  };
}

export default function App() {
  const { firebaseUser, authFetch, signOutUser } = useAuth();

  const [route, setRoute] = useState<AppPageRoute>(() =>
    parsePathname(typeof window !== 'undefined' ? window.location.pathname : '/')
  );

  const [selectedCity, setSelectedCity] = useState<DeliveryCity>(() => {
    const initialRoute = parsePathname(
      typeof window !== 'undefined' ? window.location.pathname : '/'
    );
    if (initialRoute.kind === 'department' && initialRoute.city) {
      return initialRoute.city;
    }
    try {
      const saved = localStorage.getItem(STORAGE_CITY_KEY);
      if (saved) return saved as DeliveryCity;
    } catch {
      // ignore storage access errors
    }
    return 'Faisalabad';
  });

  const [customerMarket, setCustomerMarket] = useState<CustomerMarket>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_MARKET_KEY);
      if (saved === 'international' || saved === 'domestic') return saved;
    } catch {
      // ignore storage access errors
    }
    return 'domestic';
  });

  const [dealCampaign, setDealCampaign] = useState<DealCampaign>('christmas');
  const [dealEnabled, setDealEnabled] = useState(true);
  const [displayCurrency, setDisplayCurrency] = useState<CurrencyDisplay>('PKR');

  const [customer, setCustomer] = useState<CustomerProfile | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CUSTOMER_KEY);
      if (raw) return JSON.parse(raw) as CustomerProfile;
    } catch {
      // ignore parse errors
    }
    return null;
  });

  const [orderHistory, setOrderHistory] = useState<OrderReceipt[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_ORDERS_KEY);
      if (raw) return JSON.parse(raw) as OrderReceipt[];
    } catch {
      // ignore parse errors
    }
    return [];
  });

  const [activeDepartment, setActiveDepartment] = useState<Department | 'all'>(() => {
    const initialRoute = parsePathname(
      typeof window !== 'undefined' ? window.location.pathname : '/'
    );
    if (initialRoute.kind === 'department') {
      return initialRoute.department;
    }
    return 'all';
  });

  const [selectedOccasion, setSelectedOccasion] = useState<string>('All');
  const [activeProduct, setActiveProduct] = useState<Product | null>(() => {
    const initialRoute = parsePathname(
      typeof window !== 'undefined' ? window.location.pathname : '/'
    );
    if (initialRoute.kind === 'product') {
      return CATALOG_PRODUCTS.find((p) => p.slug === initialRoute.slug) || null;
    }
    return null;
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CART_KEY);
      if (raw) return JSON.parse(raw) as CartItem[];
    } catch {
      // ignore parse/storage errors
    }
    return [];
  });

  const applyParsedRoute = useCallback((nextRoute: AppPageRoute) => {
    setRoute(nextRoute);
    if (nextRoute.kind === 'department') {
      setActiveDepartment(nextRoute.department);
      if (nextRoute.city) {
        setSelectedCity(nextRoute.city);
      }
      setActiveProduct(null);
    } else if (nextRoute.kind === 'product') {
      const found = CATALOG_PRODUCTS.find((p) => p.slug === nextRoute.slug) || null;
      setActiveProduct(found);
      if (found) {
        setActiveDepartment(found.department);
      }
    } else if (nextRoute.kind === 'home') {
      setActiveProduct(null);
    } else {
      setActiveProduct(null);
    }
  }, []);

  const navigateRoute = useCallback(
    (path: string) => {
      if (typeof window !== 'undefined' && window.location.pathname !== path) {
        window.history.pushState({}, '', path);
      }
      applyParsedRoute(parsePathname(path));
    },
    [applyParsedRoute]
  );

  useEffect(() => {
    const handlePopState = () => {
      applyParsedRoute(parsePathname(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [applyParsedRoute]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore storage errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CITY_KEY, selectedCity);
    } catch {
      // ignore storage errors
    }
  }, [selectedCity]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_MARKET_KEY, customerMarket);
    } catch {
      // ignore storage errors
    }
  }, [customerMarket]);

  useEffect(() => {
    try {
      if (customer) {
        localStorage.setItem(STORAGE_CUSTOMER_KEY, JSON.stringify(customer));
      } else {
        localStorage.removeItem(STORAGE_CUSTOMER_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [customer]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(orderHistory));
    } catch {
      // ignore storage errors
    }
  }, [orderHistory]);

  const handleSelectMarket = (market: CustomerMarket) => {
    setCustomerMarket(market);
    if (market === 'international' && displayCurrency === 'PKR') {
      setDisplayCurrency('USD');
    } else if (market === 'domestic') {
      setDisplayCurrency('PKR');
    }
  };

  useEffect(() => {
    if (!firebaseUser) return;
    let cancelled = false;

    (async () => {
      try {
        const res = await authFetch('/api/me');
        if (!res.ok || cancelled) return;

        const data = (await res.json()) as {
          user?: CustomerProfile;
          orders?: ApiOrderRecord[];
        };
        if (cancelled) return;

        if (data.user) {
          const syncedProfile: CustomerProfile = {
            ...data.user,
            fullName:
              data.user.fullName ||
              firebaseUser.displayName ||
              data.user.email ||
              'Member',
          };
          setCustomer(syncedProfile);

          if (
            data.user.phone &&
            DELIVERY_CITIES.some((c) => c.city === data.user?.city)
          ) {
            setSelectedCity(data.user.city);
          }
          if (
            data.user.phone &&
            (data.user.customerMarket === 'domestic' ||
              data.user.customerMarket === 'international')
          ) {
            setCustomerMarket(data.user.customerMarket);
            if (data.user.customerMarket === 'international') {
              setDisplayCurrency((prev) => (prev === 'PKR' ? 'USD' : prev));
            }
          }
        }

        if (Array.isArray(data.orders)) {
          const serverOrders = data.orders.map(hydrateApiOrderToReceipt);
          setOrderHistory((prev) => {
            const seen = new Set(serverOrders.map((o) => o.orderNumber));
            const localOnly = prev.filter((o) => !seen.has(o.orderNumber));
            return [...serverOrders, ...localOnly];
          });
        }
      } catch {
        // Silent fallback to local state on transient network errors
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [firebaseUser, authFetch]);

  const handleShopDealCollection = (campaign: DealCampaign = dealCampaign) => {
    if (route.kind === 'about' || route.kind === 'refund') {
      navigateRoute('/');
    }
    setActiveDepartment('all');
    const occasionMap: Record<DealCampaign, string> = {
      christmas: 'Christmas',
      new_year: 'New Year',
      valentine: "Valentine's Day",
    };
    setSelectedOccasion(occasionMap[campaign]);
    const el = document.getElementById('storefront');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const addToCart = (
    product: Product,
    variant: ProductVariant,
    quantity: number,
    cardMessage: string
  ) => {
    const cartKey = `${product.id}::${variant.id}::${cardMessage}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          cartKey,
          product,
          variant,
          quantity,
          cardMessage: cardMessage || undefined,
        },
      ];
    });
  };

  const handleQuickAdd = (product: Product) => {
    addToCart(product, product.variants[0], 1, '');
  };

  const handleUpdateQuantity = (cartKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartKey: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleOrderConfirmed = (receipt: OrderReceipt) => {
    setOrderHistory((prev) => [receipt, ...prev]);

    if (firebaseUser) {
      void authFetch('/api/orders', {
        method: 'POST',
        body: JSON.stringify({
          orderNumber: receipt.orderNumber,
          customerName: receipt.customerName,
          recipientPhone: receipt.recipientPhone,
          city: receipt.city,
          customerMarket: receipt.customerMarket,
          senderCountry: receipt.senderCountry,
          dealCode: receipt.dealCode,
          deliverySlot: receipt.deliverySlot,
          paymentMethod: receipt.paymentMethod,
          items: receipt.items.map((item) => ({
            productId: item.product.id,
            variantId: item.variant.id,
            quantity: item.quantity,
            cardMessage: item.cardMessage,
          })),
        }),
      })
        .then(async (res) => {
          if (!res.ok) return;
          const payload = (await res.json()) as { order?: ApiOrderRecord };
          if (payload.order) {
            const serverReceipt = hydrateApiOrderToReceipt(payload.order);
            setOrderHistory((prev) =>
              prev.map((entry) =>
                entry.orderNumber === serverReceipt.orderNumber ? serverReceipt : entry
              )
            );
          }
        })
        .catch((err) => {
          console.error('Order sync deferred:', err);
        });
    }
  };

  const handleRegisterCustomer = async (profile: CustomerProfile) => {
    if (firebaseUser) {
      const res = await authFetch('/api/me', {
        method: 'PUT',
        body: JSON.stringify({
          fullName: profile.fullName,
          phone: profile.phone,
          email: profile.email,
          city: profile.city,
          customerMarket: profile.customerMarket || 'domestic',
          senderCountry: profile.senderCountry,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        user?: CustomerProfile;
        error?: string;
      };

      if (!res.ok) {
        throw new Error(data.error || 'Unable to save profile right now.');
      }

      const savedProfile = data.user || profile;
      setCustomer(savedProfile);
      setSelectedCity(savedProfile.city);
      if (savedProfile.customerMarket) {
        handleSelectMarket(savedProfile.customerMarket);
      }
      return;
    }

    setCustomer(profile);
    setSelectedCity(profile.city);
    if (profile.customerMarket) {
      handleSelectMarket(profile.customerMarket);
    }
  };

  const handleLogoutCustomer = async () => {
    setCustomer(null);
    if (firebaseUser) {
      await signOutUser();
    }
  };

  const handleOpenProduct = (product: Product) => {
    setActiveProduct(product);
    navigateRoute(`/product/${product.slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseProduct = () => {
    setActiveProduct(null);
    if (route.kind === 'product') {
      navigateRoute(activeDepartment === 'all' ? '/' : `/${activeDepartment}`);
    }
  };

  const totalBagCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const activeCityRoute =
    route.kind === 'department' ? route.city : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#132238]">
      <SeoHead
        route={route}
        activeDepartment={activeDepartment}
        activeProduct={activeProduct}
        selectedCity={selectedCity}
      />
      <Navbar
        cartCount={totalBagCount}
        customer={customer}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenRegister={() => setIsRegisterOpen(true)}
        onSelectDepartment={(dept) => {
          setActiveDepartment(dept);
          setSelectedOccasion('All');
        }}
        onNavigateRoute={navigateRoute}
      />

      <main className="flex-1">
        {route.kind === 'about' || route.kind === 'refund' ? (
          <Suspense fallback={<div className="max-w-4xl mx-auto px-4 py-16 text-sm text-[#4D5B6E]">Loading page...</div>}>
            <InfoPages
              mode={route.kind}
              onBackHome={() => navigateRoute('/')}
              onNavigateRoute={navigateRoute}
            />
          </Suspense>
        ) : route.kind === 'product' && activeProduct ? (
          <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-16 text-sm text-[#4D5B6E]">Loading product...</div>}>
            <ProductPage
              product={activeProduct}
              selectedCity={selectedCity}
              dealCampaign={dealCampaign}
              customerMarket={customerMarket}
              dealEnabled={dealEnabled}
              displayCurrency={displayCurrency}
              onSelectCity={setSelectedCity}
              onNavigateRoute={navigateRoute}
              onSelectDepartment={(dept) => {
                setActiveDepartment(dept);
                setSelectedOccasion('All');
              }}
              onAddToCart={(product, variant, quantity, note) => {
                addToCart(product, variant, quantity, note);
                setIsCartOpen(true);
              }}
              onOpenProduct={handleOpenProduct}
            />
          </Suspense>
        ) : (
          <>
            <HeroSection
              selectedCity={selectedCity}
              activeDepartment={activeDepartment}
              activeCityRoute={activeCityRoute}
              onSelectCity={setSelectedCity}
              onSelectDepartment={(dept) => {
                setActiveDepartment(dept);
                setSelectedOccasion('All');
              }}
              onNavigateRoute={navigateRoute}
            />

            <HolidayDealBanner
              dealCampaign={dealCampaign}
              customerMarket={customerMarket}
              dealEnabled={dealEnabled}
              displayCurrency={displayCurrency}
              onSelectCampaign={setDealCampaign}
              onSelectMarket={handleSelectMarket}
              onToggleDeal={setDealEnabled}
              onSelectCurrency={setDisplayCurrency}
              onShopDealCollection={handleShopDealCollection}
            />

            <StorefrontCatalog
              activeDepartment={activeDepartment}
              activeCityRoute={activeCityRoute}
              selectedOccasion={selectedOccasion}
              dealCampaign={dealCampaign}
              customerMarket={customerMarket}
              dealEnabled={dealEnabled}
              displayCurrency={displayCurrency}
              onSelectDepartment={setActiveDepartment}
              onSelectOccasion={setSelectedOccasion}
              onNavigateRoute={navigateRoute}
              onOpenProduct={handleOpenProduct}
              onQuickAdd={handleQuickAdd}
            />
          </>
        )}
      </main>

      <CraftsmanshipAndFooter
        selectedCity={selectedCity}
        onSelectCity={setSelectedCity}
        onSelectDepartment={(dept) => {
          setActiveDepartment(dept);
          setSelectedOccasion('All');
        }}
        onNavigateRoute={navigateRoute}
        onOpenRegister={() => setIsRegisterOpen(true)}
      />

      <Suspense fallback={null}>
        {activeProduct && route.kind !== 'product' && (
          <ProductDetailModal
            product={activeProduct}
            selectedCity={selectedCity}
            dealCampaign={dealCampaign}
            customerMarket={customerMarket}
            dealEnabled={dealEnabled}
            displayCurrency={displayCurrency}
            onClose={handleCloseProduct}
            onAddToCart={(product, variant, quantity, note) => {
              addToCart(product, variant, quantity, note);
              setIsCartOpen(true);
            }}
          />
        )}

        {isCartOpen && (
          <CartDrawer
            isOpen={isCartOpen}
            items={cartItems}
            selectedCity={selectedCity}
            customer={customer}
            dealCampaign={dealCampaign}
            customerMarket={customerMarket}
            dealEnabled={dealEnabled}
            displayCurrency={displayCurrency}
            onSelectCity={setSelectedCity}
            onSelectCampaign={setDealCampaign}
            onSelectMarket={handleSelectMarket}
            onToggleDeal={setDealEnabled}
            onClose={() => setIsCartOpen(false)}
            onOpenRegister={() => {
              setIsCartOpen(false);
              setIsRegisterOpen(true);
            }}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
            onOrderConfirmed={handleOrderConfirmed}
          />
        )}

        {isRegisterOpen && (
          <CustomerRegisterModal
            isOpen={isRegisterOpen}
            customer={customer}
            orderHistory={orderHistory}
            defaultCity={selectedCity}
            defaultMarket={customerMarket}
            onClose={() => setIsRegisterOpen(false)}
            onRegisterCustomer={handleRegisterCustomer}
            onLogoutCustomer={handleLogoutCustomer}
          />
        )}
      </Suspense>

      <FloatingWhatsApp selectedCity={selectedCity} />
    </div>
  );
}
