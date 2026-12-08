import { DELIVERY_CITIES } from '../data/catalog.ts';
import type { DeliveryCity, Department } from '../types/store.ts';

export type AppPageRoute =
  | { kind: 'home' }
  | { kind: 'department'; department: Department; city?: DeliveryCity }
  | { kind: 'product'; slug: string }
  | { kind: 'about' }
  | { kind: 'refund' };

const VALID_DEPARTMENTS: Department[] = ['flowers', 'chocolates', 'cakes', 'fruits'];

export function cityToSlug(city: DeliveryCity): string {
  return city.toLowerCase().replace(/\s+/g, '-');
}

export function slugToCity(slug: string): DeliveryCity | undefined {
  const normalized = slug.toLowerCase().trim();
  const match = DELIVERY_CITIES.find((c) => cityToSlug(c.city) === normalized);
  return match?.city;
}

export function parsePathname(pathname: string): AppPageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/') return { kind: 'home' };
  if (clean === '/about') return { kind: 'about' };
  if (clean === '/refund-policy') return { kind: 'refund' };

  const segments = clean.split('/').filter(Boolean);
  if (segments[0] === 'product' && segments[1]) {
    return { kind: 'product', slug: segments[1] };
  }

  if (VALID_DEPARTMENTS.includes(segments[0] as Department)) {
    const department = segments[0] as Department;
    const city = segments[1] ? slugToCity(segments[1]) : undefined;
    return { kind: 'department', department, city };
  }

  return { kind: 'home' };
}

export function buildPathForRoute(route: AppPageRoute): string {
  switch (route.kind) {
    case 'home':
      return '/';
    case 'about':
      return '/about';
    case 'refund':
      return '/refund-policy';
    case 'product':
      return `/product/${route.slug}`;
    case 'department':
      return route.city
        ? `/${route.department}/${cityToSlug(route.city)}`
        : `/${route.department}`;
  }
}
