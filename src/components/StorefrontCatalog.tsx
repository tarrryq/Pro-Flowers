import React, { useMemo, useState } from 'react';
import { Check, MapPin, Search, ShoppingBag } from 'lucide-react';
import { CATALOG_PRODUCTS, DELIVERY_CITIES, OCCASIONS_BY_DEPARTMENT, getActiveDeal } from '../data/catalog';
import { CurrencyDisplay, CustomerMarket, DealCampaign, DeliveryCity, Department, Product } from '../types/store';
import { formatApproxCurrency, formatPkr } from '../utils/format';
import { cityToSlug } from '../utils/routes';
import { CITY_URDU_NAMES, DEPARTMENT_URDU_NAMES } from '../utils/seoMeta';
import { ProductVisual } from './BotanicalArtwork';

interface StorefrontCatalogProps {
  activeDepartment: Department | 'all';
  activeCityRoute?: DeliveryCity;
  selectedOccasion: string;
  dealCampaign: DealCampaign;
  customerMarket: CustomerMarket;
  dealEnabled: boolean;
  displayCurrency: CurrencyDisplay;
  onSelectDepartment: (dept: Department | 'all') => void;
  onSelectOccasion: (occasion: string) => void;
  onNavigateRoute: (path: string) => void;
  onOpenProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc';

const DEPARTMENT_TABS: { id: Department | 'all'; label: string; subtitle: string }[] = [
  { id: 'all', label: 'All Collections', subtitle: 'Royal Flowers, Pakistan Chocolates, Simple Single-Layer Cakes & Orchard Fruits' },
  { id: 'flowers', label: 'Flower Shop', subtitle: 'Fresh Red Roses, Lilies, Sunflowers & Nikah Bouquets (نکاح کے پھول)' },
  { id: 'chocolates', label: 'Chocolate Boutique', subtitle: 'Available in Pakistan: Ferrero Rocher, Dairy Milk Silk, KitKat, Toblerone, Galaxy & Lindt' },
  { id: 'cakes', label: 'Single-Layer Cakes', subtitle: 'Premium Cake Quality · Simple Single-Layer Cakes (Min. Rs. 15,000 · With Flowers Rs. 18,000)' },
  { id: 'fruits', label: 'Orchard Fruit Shop', subtitle: 'Multan Mangoes, Kandahari Pomegranates & Majlis Crates' },
];

export const StorefrontCatalog: React.FC<StorefrontCatalogProps> = ({
  activeDepartment,
  activeCityRoute,
  selectedOccasion,
  dealCampaign,
  customerMarket,
  dealEnabled,
  displayCurrency,
  onSelectDepartment,
  onSelectOccasion,
  onNavigateRoute,
  onOpenProduct,
  onQuickAdd,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const occasionOptions = OCCASIONS_BY_DEPARTMENT[activeDepartment] || OCCASIONS_BY_DEPARTMENT.all;
  const activeDeal = getActiveDeal(dealCampaign, customerMarket);

  const handleDepartmentChange = (dept: Department | 'all') => {
    onSelectDepartment(dept);
    onSelectOccasion('All');
    onNavigateRoute(dept === 'all' ? '/' : `/${dept}`);
  };

  const handleQuickAddClick = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    onQuickAdd(product);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === product.id ? null : prev));
    }, 1200);
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = CATALOG_PRODUCTS.filter((item) => {
      if (activeDepartment !== 'all' && item.department !== activeDepartment) {
        return false;
      }
      if (selectedOccasion !== 'All' && !item.occasions.includes(selectedOccasion)) {
        return false;
      }
      if (query) {
        const hay = `${item.name} ${item.category} ${item.originNote} ${item.occasions.join(' ')}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.pricePkr - b.pricePkr);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.pricePkr - a.pricePkr);
    }
    return list;
  }, [activeDepartment, selectedOccasion, searchQuery, sortBy]);

  const activeTabInfo = DEPARTMENT_TABS.find((t) => t.id === activeDepartment) || DEPARTMENT_TABS[0];
  const domesticCities = DELIVERY_CITIES.filter((c) => c.scope === 'domestic');

  return (
    <section id="storefront" className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* City + Category Dedicated SEO Banner when browsing /department/city */}
        {activeCityRoute && activeDepartment !== 'all' && (
          <div className="mb-8 p-5 sm:p-6 bg-[#F3EFE6] border border-[#B08D57]/40 rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#8A6B3E] font-medium">
                <MapPin className="w-3.5 h-3.5" />
                <span>
                  City Delivery Page · {activeCityRoute}
                  {CITY_URDU_NAMES[activeCityRoute]
                    ? ` · ${CITY_URDU_NAMES[activeCityRoute]} میں ${DEPARTMENT_URDU_NAMES[activeDepartment]} ڈیلیوری`
                    : ''}
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#132238] mt-1">
                Same-Day {activeTabInfo.label} Delivery in {activeCityRoute}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#4D5B6E]">
                Order before 2:00 PM PKT for same-day courier dispatch across {activeCityRoute}. Delivery Rs. 450 (FREE on Rs. 11,000+). پھول آن لائن · سالگرہ کا تحفہ · نکاح کے پھول۔
              </p>
            </div>
            <a
              href={`/${activeDepartment}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute(`/${activeDepartment}`);
              }}
              className="inline-flex items-center min-h-[44px] px-4 py-2 text-xs font-medium bg-white border border-[#132238]/15 rounded-md text-[#132238] hover:border-[#162D4C] whitespace-nowrap self-start md:self-center"
            >
              View All Cities
            </a>
          </div>
        )}

        {/* Section Heading & Integrated Department Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#132238]/10">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#8A6B3E]">
              Royal Collection
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#132238] mt-1.5">
              {activeTabInfo.label}
            </h2>
            <p className="text-sm text-[#4D5B6E] mt-1">{activeTabInfo.subtitle}</p>
          </div>

          <div
            role="tablist"
            aria-label="Storefront departments"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F3EFE6] rounded-lg border border-[#B08D57]/25"
          >
            {DEPARTMENT_TABS.map((tab) => {
              const isActive = activeDepartment === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleDepartmentChange(tab.id)}
                  className={`min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#162D4C] text-[#FBF9F5] shadow-xs'
                      : 'text-[#4D5B6E] hover:text-[#132238] hover:bg-white/70'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* City Route Quick Links when inside a department */}
        {activeDepartment !== 'all' && (
          <div className="pt-4 flex flex-wrap items-center gap-2 text-xs text-[#4D5B6E]">
            <span className="font-medium text-[#132238]">City Pages:</span>
            {domesticCities.map((c) => {
              const path = `/${activeDepartment}/${cityToSlug(c.city)}`;
              const active = activeCityRoute === c.city;
              return (
                <a
                  key={c.city}
                  href={path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute(path);
                  }}
                  className={`underline-offset-4 hover:underline ${
                    active ? 'font-semibold text-[#162D4C] underline' : 'hover:text-[#132238]'
                  }`}
                >
                  {c.city}
                </a>
              );
            })}
          </div>
        )}

        {/* Filter Bar: Occasion Filters + Search + Sort */}
        <div className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            {occasionOptions.map((occasion) => {
              const active = selectedOccasion === occasion;
              return (
                <button
                  key={occasion}
                  type="button"
                  onClick={() => onSelectOccasion(occasion)}
                  className={`min-h-[44px] px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 border ${
                    active
                      ? 'bg-[#132238] text-[#FBF9F5] border-[#132238]'
                      : 'bg-white text-[#4D5B6E] border-[#132238]/12 hover:border-[#B08D57] hover:text-[#132238]'
                  }`}
                >
                  {occasion}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
            <div className="relative flex-1 sm:w-56">
              <Search className="w-4 h-4 text-[#4D5B6E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search roses, single cake, Ferrero, mango..."
                aria-label="Search catalog"
                className="w-full min-h-[44px] pl-9 pr-3 py-2.5 text-sm bg-white border border-[#132238]/15 rounded-md text-[#132238] placeholder:text-[#7A8796] focus:outline-none focus:ring-2 focus:ring-[#162D4C]"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort products"
              className="min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-[#132238]/15 rounded-md text-[#132238] focus:outline-none focus:ring-2 focus:ring-[#162D4C]"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 px-6 text-center bg-white border border-[#132238]/10 rounded-lg">
            <p className="font-display text-2xl text-[#132238]">No items match your current filter</p>
            <p className="mt-2 text-sm text-[#4D5B6E]">
              Try clearing your search or switching back to all occasions.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onSelectOccasion('All');
                handleDepartmentChange('all');
              }}
              className="mt-5 px-4 py-2 text-sm font-medium text-[#FBF9F5] bg-[#162D4C] hover:bg-[#0F1F36] rounded-md transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProducts.map((product) => {
              const isAdded = recentlyAddedId === product.id;
              return (
                <article
                  key={product.id}
                  onClick={() => onOpenProduct(product)}
                  className="group cursor-pointer bg-white border border-[#132238]/10 hover:border-[#B08D57]/60 rounded-lg overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <ProductVisual
                    image={product.image}
                    department={product.department}
                    name={product.name}
                    category={product.category}
                    unitLabel={product.unitLabel}
                  />

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#4D5B6E]">
                        <span className="uppercase tracking-wider truncate">
                          {product.category}
                        </span>
                        <span className="shrink-0 tabular-price text-[#8A6B3E] font-medium">
                          {product.tag ? product.tag : product.unitLabel}
                        </span>
                      </div>

                      <h3 className="mt-1.5 text-base font-semibold text-[#132238] leading-snug group-hover:text-[#162D4C] transition-colors">
                        <a
                          href={`/product/${product.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            onOpenProduct(product);
                          }}
                          className="hover:underline decoration-[#B08D57] underline-offset-4"
                        >
                          {product.name}
                        </a>
                      </h3>

                      <p className="mt-1 text-xs text-[#4D5B6E] line-clamp-2 leading-relaxed">
                        {product.originNote}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#132238]/8 flex items-center justify-between gap-3">
                      <div className="tabular-price">
                        {(() => {
                          const effectivePrice = dealEnabled
                            ? Math.round(product.pricePkr * (1 - activeDeal.discountRate))
                            : product.pricePkr;
                          const approx = formatApproxCurrency(effectivePrice, displayCurrency);
                          return (
                            <>
                              <div className="flex items-baseline gap-2 flex-wrap">
                                <span className="text-[15px] font-semibold text-[#132238]">
                                  {formatPkr(effectivePrice)}
                                </span>
                                {dealEnabled ? (
                                  <span className="text-xs text-[#7A8796] line-through">
                                    {formatPkr(product.pricePkr)}
                                  </span>
                                ) : (
                                  product.compareAtPkr && (
                                    <span className="text-xs text-[#7A8796] line-through">
                                      {formatPkr(product.compareAtPkr)}
                                    </span>
                                  )
                                )}
                              </div>
                              <p className="text-[11px] text-[#4D5B6E]">
                                {product.compareAtPkr
                                  ? `Prev. price: ${formatPkr(product.compareAtPkr)}`
                                  : product.department === 'cakes'
                                  ? 'Premium Cake Quality · Single Layer'
                                  : ''}
                                {approx
                                  ? `${product.compareAtPkr || product.department === 'cakes' ? ' · ' : ''}${approx} approx.`
                                  : ''}
                              </p>
                            </>
                          );
                        })()}
                      </div>

                      <button
                        type="button"
                        onClick={(e) => handleQuickAddClick(e, product)}
                        className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                          isAdded
                            ? 'bg-[#162D4C] text-[#FBF9F5]'
                            : 'bg-[#F3EFE6] text-[#132238] hover:bg-[#162D4C] hover:text-[#FBF9F5]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#D4B47C]" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Add to Bag</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
