import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  CAMPAIGN_DEALS,
  CATALOG_PRODUCTS,
  DELIVERY_CITIES,
  DELIVERY_SLOTS,
  FREE_DELIVERY_THRESHOLD_PKR,
  STANDARD_DELIVERY_FEE_PKR,
} from './src/data/catalog.ts';
import type { AuthRequest } from './src/middleware/auth.ts';
import type { DealCampaign } from './src/types/store.ts';
import { buildStructuredDataObject, resolveSeoMetadata } from './src/utils/seoMeta.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const VALID_PAYMENT_METHODS = new Set([
  'Cash on Delivery (COD)',
  'Credit / Debit Card',
  'Raast',
  'Askari Bank',
  'Meezan Bank',
  'Meezan Bank (USD)',
  'JazzCash',
  'Easypaisa',
]);

const VALID_CITIES = new Set(DELIVERY_CITIES.map((c) => c.city));
const VALID_SLOTS = new Set(DELIVERY_SLOTS);
const CAMPAIGN_KEYS: DealCampaign[] = ['christmas', 'new_year', 'valentine'];

function resolvePort(): number {
  const portFlagIndex = process.argv.indexOf('--port');
  if (portFlagIndex !== -1 && process.argv[portFlagIndex + 1]) {
    const cliPort = Number(process.argv[portFlagIndex + 1]);
    if (Number.isFinite(cliPort) && cliPort > 0) {
      return cliPort;
    }
  }
  const envPort = Number(process.env.PORT);
  return Number.isFinite(envPort) && envPort > 0 ? envPort : 3000;
}

function resolveSiteBaseUrl(req: express.Request): string {
  const siteUrl = (process.env.SITE_URL || '').trim();
  if (siteUrl && /^https?:\/\//i.test(siteUrl)) {
    return siteUrl.replace(/\/+$/, '');
  }
  const forwardedHost = (req.get('x-forwarded-host') || req.get('host') || '').split(',')[0].trim();
  if (
    forwardedHost &&
    !forwardedHost.startsWith('localhost') &&
    !forwardedHost.startsWith('127.0.0.1') &&
    !forwardedHost.endsWith('.run.app')
  ) {
    const proto = (req.get('x-forwarded-proto') || req.protocol || 'https').split(',')[0].trim();
    return `${proto}://${forwardedHost}`;
  }
  const appUrl = (process.env.APP_URL || '').trim();
  if (appUrl && appUrl !== 'MY_APP_URL' && /^https?:\/\//i.test(appUrl)) {
    return appUrl.replace(/\/+$/, '');
  }
  const proto = req.protocol || 'https';
  const host = forwardedHost || 'localhost:3000';
  return `${proto}://${host}`;
}

const app = express();
app.set('trust proxy', 1);
const PORT = resolvePort();

app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.use(express.json({ limit: '1mb' }));

let backendDepsPromise: Promise<{
  requireAuth: typeof import('./src/middleware/auth.ts').requireAuth;
  getOrCreateUser: typeof import('./src/db/users.ts').getOrCreateUser;
  upsertUserProfile: typeof import('./src/db/users.ts').upsertUserProfile;
  createOrderForUser: typeof import('./src/db/orders.ts').createOrderForUser;
  getOrdersForUser: typeof import('./src/db/orders.ts').getOrdersForUser;
}> | null = null;

function getBackendDeps() {
  if (!backendDepsPromise) {
    backendDepsPromise = (async () => {
      await import('dotenv/config');
      const [authMod, usersMod, ordersMod] = await Promise.all([
        import('./src/middleware/auth.ts'),
        import('./src/db/users.ts'),
        import('./src/db/orders.ts'),
      ]);
      return {
        requireAuth: authMod.requireAuth,
        getOrCreateUser: usersMod.getOrCreateUser,
        upsertUserProfile: usersMod.upsertUserProfile,
        createOrderForUser: ordersMod.createOrderForUser,
        getOrdersForUser: ordersMod.getOrdersForUser,
      };
    })();
  }
  return backendDepsPromise;
}

const lazyRequireAuth: express.RequestHandler = async (req, res, next) => {
  try {
    const { requireAuth } = await getBackendDeps();
    return requireAuth(req as AuthRequest, res, next);
  } catch (error) {
    console.error('Auth initialization error:', error);
    return res.status(500).json({ error: 'Authentication service unavailable.' });
  }
};

function formatUserResponse(user: {
  id: number;
  uid: string;
  email: string;
  fullName: string | null;
  phone: string | null;
  city: string | null;
  customerMarket: string;
  senderCountry: string | null;
  createdAt: Date;
}) {
  return {
    customerId: `PF-${String(user.id).padStart(4, '0')}`,
    fullName: user.fullName || '',
    phone: user.phone || '',
    email: user.email,
    city: user.city || 'Faisalabad',
    customerMarket:
      user.customerMarket === 'international' ? 'international' : 'domestic',
    senderCountry: user.senderCountry || undefined,
    registeredAt: user.createdAt.toLocaleDateString('en-PK', {
      dateStyle: 'medium',
    }),
  };
}

function formatOrderResponse(record: {
  order: {
    orderNumber: string;
    createdAt: Date;
    customerName: string;
    recipientPhone: string;
    city: string;
    customerMarket: string;
    senderCountry: string | null;
    dealCode: string | null;
    discountPkr: number;
    deliverySlot: string;
    paymentMethod: string;
    subtotalPkr: number;
    deliveryFeePkr: number;
    totalPkr: number;
  };
  items: {
    productId: string;
    productName: string;
    productCategory: string;
    variantId: string;
    variantLabel: string;
    variantSpec: string;
    unitPricePkr: number;
    quantity: number;
    cardMessage: string | null;
  }[];
}) {
  const { order, items } = record;
  return {
    orderNumber: order.orderNumber,
    createdAt: order.createdAt.toLocaleString('en-PK', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }),
    customerName: order.customerName,
    recipientPhone: order.recipientPhone,
    city: order.city,
    customerMarket:
      order.customerMarket === 'international' ? 'international' : 'domestic',
    senderCountry: order.senderCountry || undefined,
    dealCode: order.dealCode || undefined,
    discountPkr: order.discountPkr > 0 ? order.discountPkr : undefined,
    deliverySlot: order.deliverySlot,
    paymentMethod: order.paymentMethod,
    subtotalPkr: order.subtotalPkr,
    deliveryFeePkr: order.deliveryFeePkr,
    totalPkr: order.totalPkr,
    items: items.map((item) => ({
      productId: item.productId,
      productName: item.productName,
      productCategory: item.productCategory,
      variantId: item.variantId,
      variantLabel: item.variantLabel,
      variantSpec: item.variantSpec,
      unitPricePkr: item.unitPricePkr,
      quantity: item.quantity,
      cardMessage: item.cardMessage || undefined,
    })),
  };
}

app.get('/robots.txt', (req, res) => {
  const baseUrl = resolveSiteBaseUrl(req);
  res.type('text/plain').send(`User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
});

app.get('/sitemap.xml', (req, res) => {
  const baseUrl = resolveSiteBaseUrl(req);
  const today = new Date().toISOString().slice(0, 10);
  const staticPaths = [
    { loc: '/', priority: '1.0', changefreq: 'daily' },
    { loc: '/flowers', priority: '0.9', changefreq: 'daily' },
    { loc: '/chocolates', priority: '0.9', changefreq: 'daily' },
    { loc: '/cakes', priority: '0.9', changefreq: 'daily' },
    { loc: '/fruits', priority: '0.9', changefreq: 'daily' },
    { loc: '/about', priority: '0.7', changefreq: 'monthly' },
    { loc: '/refund-policy', priority: '0.6', changefreq: 'monthly' },
  ];

  const cityPaths = ['flowers', 'cakes', 'chocolates', 'fruits'].flatMap((dept) =>
    DELIVERY_CITIES.filter((c) => c.scope === 'domestic').map((c) => ({
      loc: `/${dept}/${c.city.toLowerCase().replace(/\s+/g, '-')}`,
      priority: '0.8',
      changefreq: 'weekly',
    }))
  );

  const productPaths = CATALOG_PRODUCTS.map((p) => ({
    loc: `/product/${p.slug}`,
    priority: '0.8',
    changefreq: 'weekly',
  }));

  const urls = [...staticPaths, ...cityPaths, ...productPaths]
    .map(
      (entry) =>
        `  <url>\n    <loc>${baseUrl}${entry.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`
    )
    .join('\n');

  res
    .type('application/xml')
    .send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
    );
});

app.get(['/api/health', '/healthz', '/_ah/health'], (_req, res) => {
  res.status(200).json({ ok: true });
});

app.get('/api/me', lazyRequireAuth, async (req: AuthRequest, res) => {
  try {
    const { getOrCreateUser, getOrdersForUser } = await getBackendDeps();
    const uid = req.user!.uid;
    const email = req.user!.email || '';
    const displayName =
      typeof req.user!.name === 'string' ? req.user!.name : null;

    const user = await getOrCreateUser(uid, email, displayName);
    const orders = await getOrdersForUser(uid);

    res.json({
      user: formatUserResponse(user),
      orders: orders.map(formatOrderResponse),
    });
  } catch (error) {
    console.error('Error in GET /api/me:', error);
    res.status(500).json({
      error:
        error instanceof Error
          ? error.message
          : 'Failed to load customer account.',
    });
  }
});

app.put('/api/me', lazyRequireAuth, async (req: AuthRequest, res) => {
  try {
    const { upsertUserProfile } = await getBackendDeps();
    const {
      fullName,
      phone,
      email,
      city,
      customerMarket,
      senderCountry,
    } = req.body ?? {};

    if (
      typeof fullName !== 'string' ||
      !fullName.trim() ||
      typeof phone !== 'string' ||
      !phone.trim() ||
      typeof city !== 'string' ||
      !VALID_CITIES.has(city.trim() as (typeof DELIVERY_CITIES)[number]['city'])
    ) {
      return res.status(400).json({
        error: 'Valid full name, phone number, and supported delivery city are required.',
      });
    }

    const market =
      customerMarket === 'international' ? 'international' : 'domestic';

    const user = await upsertUserProfile(req.user!.uid, req.user!.email || '', {
      fullName,
      phone,
      email: typeof email === 'string' ? email : '',
      city: city.trim(),
      customerMarket: market,
      senderCountry: typeof senderCountry === 'string' ? senderCountry : null,
    });

    res.json({ user: formatUserResponse(user) });
  } catch (error) {
    console.error('Error in PUT /api/me:', error);
    res.status(500).json({
      error:
        error instanceof Error
          ? error.message
          : 'Failed to update customer profile.',
    });
  }
});

app.get('/api/orders', lazyRequireAuth, async (req: AuthRequest, res) => {
  try {
    const { getOrdersForUser } = await getBackendDeps();
    const orders = await getOrdersForUser(req.user!.uid);
    res.json({ orders: orders.map(formatOrderResponse) });
  } catch (error) {
    console.error('Error in GET /api/orders:', error);
    res.status(500).json({
      error:
        error instanceof Error ? error.message : 'Failed to load orders.',
    });
  }
});

app.post('/api/orders', lazyRequireAuth, async (req: AuthRequest, res) => {
  try {
    const { createOrderForUser } = await getBackendDeps();
    const body = req.body ?? {};
    const {
      orderNumber,
      customerName,
      recipientPhone,
      city,
      customerMarket,
      senderCountry,
      dealCode,
      deliverySlot,
      paymentMethod,
      items,
    } = body;

    if (
      typeof orderNumber !== 'string' ||
      !orderNumber.trim() ||
      typeof customerName !== 'string' ||
      !customerName.trim() ||
      typeof recipientPhone !== 'string' ||
      !recipientPhone.trim() ||
      typeof city !== 'string' ||
      !VALID_CITIES.has(city.trim() as (typeof DELIVERY_CITIES)[number]['city']) ||
      typeof deliverySlot !== 'string' ||
      !VALID_SLOTS.has(deliverySlot as (typeof DELIVERY_SLOTS)[number]) ||
      typeof paymentMethod !== 'string' ||
      !VALID_PAYMENT_METHODS.has(paymentMethod) ||
      !Array.isArray(items) ||
      items.length === 0 ||
      items.length > 50
    ) {
      return res.status(400).json({
        error: 'Invalid order details. Please check recipient, city, payment method, and cart items.',
      });
    }

    // Server-authoritative item lookup and pricing (never trust client-submitted prices or totals)
    const normalizedItems = [];
    let serverSubtotalPkr = 0;

    for (const rawItem of items as Record<string, unknown>[]) {
      const productId = String(rawItem?.productId || '').trim();
      const variantId = String(rawItem?.variantId || '').trim();
      const qty = Math.floor(Number(rawItem?.quantity));

      if (!Number.isFinite(qty) || qty < 1 || qty > 50) {
        return res.status(400).json({
          error: 'Item quantity must be between 1 and 50.',
        });
      }

      const product = CATALOG_PRODUCTS.find((p) => p.id === productId);
      if (!product) {
        return res.status(400).json({
          error: `Unknown product requested (${productId}).`,
        });
      }

      const variant = product.variants.find((v) => v.id === variantId);
      if (!variant) {
        return res.status(400).json({
          error: `Invalid variant option for ${product.name}.`,
        });
      }

      const unitPricePkr = product.pricePkr + variant.priceDelta;
      serverSubtotalPkr += unitPricePkr * qty;

      const cardMessage =
        typeof rawItem?.cardMessage === 'string'
          ? rawItem.cardMessage.trim().slice(0, 200) || null
          : null;

      normalizedItems.push({
        productId: product.id,
        productName: product.name,
        productCategory: product.category,
        variantId: variant.id,
        variantLabel: variant.label,
        variantSpec: variant.spec,
        unitPricePkr,
        quantity: qty,
        cardMessage,
      });
    }

    const market =
      customerMarket === 'international' ? 'international' : 'domestic';

    // Validate deal code against the selected customer market on the server
    let verifiedDealCode: string | null = null;
    let serverDiscountPkr = 0;
    if (typeof dealCode === 'string' && dealCode.trim()) {
      const requestedCode = dealCode.trim().toUpperCase();
      for (const camp of CAMPAIGN_KEYS) {
        const candidate = CAMPAIGN_DEALS[camp][market];
        if (candidate.code === requestedCode) {
          verifiedDealCode = candidate.code;
          serverDiscountPkr = Math.round(serverSubtotalPkr * candidate.discountRate);
          break;
        }
      }
    }

    const discountedSubtotal = Math.max(0, serverSubtotalPkr - serverDiscountPkr);
    const serverDeliveryFeePkr =
      discountedSubtotal >= FREE_DELIVERY_THRESHOLD_PKR ? 0 : STANDARD_DELIVERY_FEE_PKR;
    const serverTotalPkr = discountedSubtotal + serverDeliveryFeePkr;

    const created = await createOrderForUser(
      req.user!.uid,
      req.user!.email || '',
      {
        orderNumber: orderNumber.trim().slice(0, 32),
        customerName: customerName.trim().slice(0, 120),
        recipientPhone: recipientPhone.trim().slice(0, 40),
        city: city.trim(),
        customerMarket: market,
        senderCountry:
          market === 'international' && typeof senderCountry === 'string'
            ? senderCountry.trim().slice(0, 80)
            : null,
        dealCode: verifiedDealCode,
        discountPkr: serverDiscountPkr,
        deliverySlot,
        paymentMethod,
        subtotalPkr: serverSubtotalPkr,
        deliveryFeePkr: serverDeliveryFeePkr,
        totalPkr: serverTotalPkr,
        items: normalizedItems,
      }
    );

    res.status(201).json({ order: formatOrderResponse(created) });
  } catch (error) {
    console.error('Error in POST /api/orders:', error);
    res.status(500).json({
      error:
        error instanceof Error ? error.message : 'Failed to save order.',
    });
  }
});

app.use('/api/*', (_req, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

async function startServer() {
  const distPath = path.resolve(__dirname, 'dist');
  const hasBuiltDist = fs.existsSync(path.join(distPath, 'index.html'));
  const isTsxRuntime = process.execArgv.some((arg) => arg.includes('tsx'));
  const useViteDev =
    process.env.NODE_ENV !== 'production' && (isTsxRuntime || !hasBuiltDist);

  if (useViteDev) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distIndexPath = path.join(distPath, 'index.html');
    const cachedTemplateHtml = fs.existsSync(distIndexPath)
      ? fs.readFileSync(distIndexPath, 'utf-8')
      : '';

    const escapeAttr = (val: string) =>
      val
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

    app.use(
      express.static(distPath, {
        index: false,
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          } else if (
            filePath.includes(`${path.sep}assets${path.sep}`) ||
            /\.(webp|jpg|jpeg|png|svg|ico|woff2|js|css)$/i.test(filePath)
          ) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          }
        },
      })
    );
    app.get('*', (req, res) => {
      res.setHeader('Cache-Control', 'no-cache');
      if (!cachedTemplateHtml) {
        return res.sendFile(distIndexPath);
      }

      const baseUrl = resolveSiteBaseUrl(req);
      const pathname = req.path || '/';
      const canonicalUrl = `${baseUrl}${pathname === '/' ? '/' : pathname}`;
      const meta = resolveSeoMetadata(pathname);
      const imageUrl = meta.imagePath.startsWith('http')
        ? meta.imagePath
        : `${baseUrl}${meta.imagePath}`;
      const ldJson = JSON.stringify(
        buildStructuredDataObject(canonicalUrl, imageUrl, meta)
      ).replace(/</g, '\\u003c');

      const gaId = (process.env.VITE_GA_MEASUREMENT_ID || process.env.GA_MEASUREMENT_ID || '').trim();
      const gscToken = (process.env.VITE_GSC_VERIFICATION || process.env.GSC_VERIFICATION || '').trim();

      const extraHeadTags = [
        `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`,
        `<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`,
        gscToken ? `<meta name="google-site-verification" content="${escapeAttr(gscToken)}" />` : '',
        `<script id="pak-flowers-dynamic-ld" type="application/ld+json">${ldJson}</script>`,
        gaId && /^G-[A-Z0-9]+$/i.test(gaId)
          ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${escapeAttr(gaId)}');</script>`
          : '',
      ]
        .filter(Boolean)
        .join('\n    ');

      const html = cachedTemplateHtml
        .replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escapeAttr(meta.title)}</title>`)
        .replace(
          /<meta\b[^>]*name=["']description["'][^>]*>/i,
          () => `<meta name="description" content="${escapeAttr(meta.description)}" />`
        )
        .replace(
          /<meta\b[^>]*property=["']og:title["'][^>]*>/i,
          () => `<meta property="og:title" content="${escapeAttr(meta.title)}" />`
        )
        .replace(
          /<meta\b[^>]*property=["']og:description["'][^>]*>/i,
          () => `<meta property="og:description" content="${escapeAttr(meta.description)}" />`
        )
        .replace(
          /<meta\b[^>]*property=["']og:image["'][^>]*>/i,
          () => `<meta property="og:image" content="${escapeAttr(imageUrl)}" />`
        )
        .replace(
          /<meta\b[^>]*name=["']twitter:title["'][^>]*>/i,
          () => `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`
        )
        .replace(
          /<meta\b[^>]*name=["']twitter:description["'][^>]*>/i,
          () => `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`
        )
        .replace(
          /<meta\b[^>]*name=["']twitter:image["'][^>]*>/i,
          () => `<meta name="twitter:image" content="${escapeAttr(imageUrl)}" />`
        )
        .replace('</head>', () => `    ${extraHeadTags}\n  </head>`);

      return res.type('html').send(html);
    });
  }

  const httpServer = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Pak Flowers server listening on port ${PORT}`);
    setTimeout(() => {
      void getBackendDeps().catch((err) => {
        console.error('Background backend initialization error:', err);
      });
    }, 500);
  });

  httpServer.on('error', (err) => {
    console.error('HTTP server failed to bind port:', err);
    process.exit(1);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
