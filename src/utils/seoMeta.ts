import { CATALOG_PRODUCTS } from '../data/catalog.ts';
import type { DeliveryCity, Department, Product } from '../types/store.ts';
import { parsePathname } from './routes.ts';
import type { AppPageRoute } from './routes.ts';

export const DEFAULT_SEO_TITLE = 'Pak Flowers – Same-Day Flowers & Cakes in Pakistan';
export const DEFAULT_SEO_DESCRIPTION =
  'Order fresh roses, Pakistani chocolates, single-layer cakes & fruit baskets with same-day delivery in Faisalabad, Lahore & Karachi.';

export const CITY_URDU_NAMES: Record<string, string> = {
  Faisalabad: 'فیصل آباد',
  Lahore: 'لاہور',
  Karachi: 'کراچی',
  Islamabad: 'اسلام آباد',
  Rawalpindi: 'راولپنڈی',
  Multan: 'ملتان',
  Peshawar: 'پشاور',
};

export const DEPARTMENT_URDU_NAMES: Record<Department, string> = {
  flowers: 'پھول',
  chocolates: 'چاکلیٹ',
  cakes: 'کیک',
  fruits: 'پھل',
};

const DEPARTMENT_META: Record<Department, { title: string; description: string }> = {
  flowers: {
    title: 'Flower Shop Pakistan – Roses & Bouquets | Pak Flowers',
    description:
      'Shop hand-tied crimson roses, lilies, sunflowers, and Nikah bouquets (نکاح کے پھول) with same-day delivery by 2 PM PKT across Pakistan.',
  },
  chocolates: {
    title: 'Chocolates in Pakistan – Ferrero & Lindt | Pak Flowers',
    description:
      'Order Ferrero Rocher, Raffaello, Dairy Milk Silk, KitKat, Toblerone, and Lindt hampers stocked across Pakistan with same-day dispatch.',
  },
  cakes: {
    title: 'Single-Layer Cakes Pakistan (Rs 15k+) | Pak Flowers',
    description:
      'Order Premium Cake Quality simple single-layer Belgian fudge and cream cakes (from Rs. 15,000; with flowers from Rs. 18,000) in Pakistan.',
  },
  fruits: {
    title: 'Orchard Fruit Baskets Pakistan | Pak Flowers',
    description:
      'Send Grade-A Multan mangoes, Kandahari pomegranates, Swat apples, and majlis fruit crates with same-day chilled dispatch.',
  },
};

export interface ResolvedSeoMetadata {
  title: string;
  description: string;
  imagePath: string;
  imageAlt: string;
  route: AppPageRoute;
  product: Product | null;
}

export function resolveSeoMetadata(
  pathname: string,
  selectedCity: DeliveryCity = 'Faisalabad',
  activeDepartmentOverride?: Department | 'all',
  activeProductOverride?: Product | null
): ResolvedSeoMetadata {
  const route = parsePathname(pathname);
  const routeProduct =
    activeProductOverride ??
    (route.kind === 'product'
      ? CATALOG_PRODUCTS.find((p) => p.slug === route.slug) || null
      : null);

  const effectiveDept: Department | 'all' =
    activeDepartmentOverride ??
    (route.kind === 'department' ? route.department : 'all');

  let title = DEFAULT_SEO_TITLE;
  let description = DEFAULT_SEO_DESCRIPTION;
  let imagePath = '/og-image.jpg';
  let imageAlt =
    'Pak Flowers crimson rose bouquet beside Ferrero chocolates and fresh orchard fruits';

  if (routeProduct) {
    const baseTitle = `${routeProduct.name} | Pak Flowers`;
    title =
      baseTitle.length <= 60
        ? baseTitle
        : `${routeProduct.name.slice(0, 44).trim()} | Pak Flowers`;
    description = `${routeProduct.originNote}. From PKR ${routeProduct.pricePkr.toLocaleString('en-PK')} with same-day delivery in ${selectedCity} (2:00 PM PKT cutoff).`;
    imagePath = routeProduct.image;
    imageAlt = `${routeProduct.name} — ${routeProduct.category}`;
  } else if (route.kind === 'about') {
    title = 'About Pak Flowers – Faisalabad Florist & Gift Studio';
    description =
      'Learn about Pak Flowers Faisalabad flagship studio, chilled cold-chain dispatch, 2 PM same-day delivery cutoff, and freshness standards.';
  } else if (route.kind === 'refund') {
    title = 'Refund & Freshness Policy | Pak Flowers Pakistan';
    description =
      'Read Pak Flowers same-day freshness guarantee, cake & floral replacement policy, and order cancellation terms across Pakistan.';
  } else if (route.kind === 'department' && route.city) {
    const deptWord =
      route.department === 'cakes'
        ? 'Cakes'
        : route.department === 'chocolates'
        ? 'Chocolates'
        : route.department === 'fruits'
        ? 'Fruit Baskets'
        : 'Flowers';
    const cityUrdu = CITY_URDU_NAMES[route.city];
    const deptUrdu = DEPARTMENT_URDU_NAMES[route.department];
    const candidate = `${deptWord} Delivery in ${route.city} | Pak Flowers`;
    title =
      candidate.length <= 60
        ? candidate
        : `${deptWord} in ${route.city} | Pak Flowers`;
    description = `${cityUrdu ? `${cityUrdu} میں ${deptUrdu} ڈیلیوری — ` : ''}Same-day ${deptWord.toLowerCase()} delivery in ${route.city} (order by 2 PM PKT). Fresh roses, single-layer cakes & Pakistani chocolates.`;
  } else if (effectiveDept !== 'all') {
    const deptMeta = DEPARTMENT_META[effectiveDept];
    title = deptMeta.title;
    description = deptMeta.description;
  }

  return {
    title,
    description,
    imagePath,
    imageAlt,
    route,
    product: routeProduct,
  };
}

export function buildStructuredDataObject(
  canonicalUrl: string,
  imageUrl: string,
  meta: ResolvedSeoMetadata
): Record<string, unknown> {
  let origin = 'https://pakflowers.pk';
  try {
    origin = new URL(canonicalUrl).origin;
  } catch {
    // keep default origin
  }

  const breadcrumbs: { name: string; item: string }[] = [
    { name: 'Home', item: `${origin}/` },
  ];

  if (meta.product) {
    const deptLabel =
      meta.product.department === 'flowers'
        ? 'Flowers'
        : meta.product.department === 'chocolates'
        ? 'Chocolates'
        : meta.product.department === 'cakes'
        ? 'Cakes'
        : 'Fruits';
    breadcrumbs.push({
      name: deptLabel,
      item: `${origin}/${meta.product.department}`,
    });
    breadcrumbs.push({ name: meta.product.name, item: canonicalUrl });
  } else if (meta.route.kind === 'department') {
    const deptLabel =
      meta.route.department === 'flowers'
        ? 'Flowers'
        : meta.route.department === 'chocolates'
        ? 'Chocolates'
        : meta.route.department === 'cakes'
        ? 'Cakes'
        : 'Fruits';
    breadcrumbs.push({
      name: deptLabel,
      item: `${origin}/${meta.route.department}`,
    });
    if (meta.route.city) {
      breadcrumbs.push({ name: meta.route.city, item: canonicalUrl });
    }
  } else if (meta.route.kind === 'about') {
    breadcrumbs.push({ name: 'About Us', item: canonicalUrl });
  } else if (meta.route.kind === 'refund') {
    breadcrumbs.push({ name: 'Refund Policy', item: canonicalUrl });
  }

  const breadcrumbList = {
    '@type': 'BreadcrumbList',
    '@id': `${canonicalUrl}#breadcrumbs`,
    itemListElement: breadcrumbs.map((crumb, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: crumb.name,
      item: crumb.item,
    })),
  };

  if (meta.product) {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Product',
          '@id': `${canonicalUrl}#product-${meta.product.slug}`,
          name: meta.product.name,
          sku: meta.product.id.toUpperCase(),
          category: meta.product.category,
          description: meta.product.description,
          image: imageUrl,
          brand: {
            '@type': 'Brand',
            name: 'Pak Flowers',
          },
          offers: {
            '@type': 'Offer',
            url: canonicalUrl,
            priceCurrency: 'PKR',
            price: String(meta.product.pricePkr),
            availability: 'https://schema.org/InStock',
            itemCondition: 'https://schema.org/NewCondition',
            shippingDetails: {
              '@type': 'OfferShippingDetails',
              shippingRate: {
                '@type': 'MonetaryAmount',
                value: meta.product.pricePkr >= 11000 ? '0' : '450',
                currency: 'PKR',
              },
              shippingDestination: {
                '@type': 'DefinedRegion',
                addressCountry: 'PK',
              },
            },
          },
        },
        breadcrumbList,
      ],
    };
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': meta.route.kind === 'department' ? 'CollectionPage' : 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        name: meta.title,
        description: meta.description,
        url: canonicalUrl,
        inLanguage: ['en-PK', 'ur-PK'],
        primaryImageOfPage: imageUrl,
      },
      breadcrumbList,
    ],
  };
}
