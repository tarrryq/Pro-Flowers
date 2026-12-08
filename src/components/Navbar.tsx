import React, { useState } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import { CustomerProfile, Department } from '../types/store';
import { PakFlowersLogo } from './PakFlowersLogo';

interface NavbarProps {
  cartCount: number;
  customer: CustomerProfile | null;
  onOpenCart: () => void;
  onOpenRegister: () => void;
  onSelectDepartment: (dept: Department | 'all') => void;
  onNavigateRoute: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  customer,
  onOpenCart,
  onOpenRegister,
  onSelectDepartment,
  onNavigateRoute,
}) => {
  const [bannerVisible, setBannerVisible] = useState(true);

  const handleNavDepartment = (e: React.MouseEvent<HTMLAnchorElement>, dept: Department) => {
    e.preventDefault();
    onSelectDepartment(dept);
    onNavigateRoute(`/${dept}`);
    const target = document.getElementById('storefront');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const firstName = customer ? customer.fullName.trim().split(/\s+/)[0] : '';
  const accountLabel = firstName || 'Account';

  return (
    <div className="sticky top-0 z-40 bg-[#FBF9F5]/95 backdrop-blur-sm">
      {bannerVisible && (
        <div className="h-8 px-4 bg-[#102138] text-[#FBF9F5] text-xs flex items-center justify-center relative border-b border-[#B08D57]/30">
          <p className="truncate pr-6">
            1. Christmas Deal (XMAS15/20) · 2. New Year Deal (NEWYEAR16/22) · 3. Valentine&apos;s (VALENTINE18/25) · Same-Day Cutoff 2 PM PKT
          </p>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss delivery notice"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#FBF9F5]/80 hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <header className="border-b border-[#132238]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-4 sm:gap-8">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onSelectDepartment('all');
              onNavigateRoute('/');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label="Pak Flowers Home"
            className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#162D4C] rounded-md"
          >
            <PakFlowersLogo size="nav" theme="light" />
          </a>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-5 lg:gap-6 text-sm font-medium text-[#4D5B6E]">
            <a
              href="/flowers"
              onClick={(e) => handleNavDepartment(e, 'flowers')}
              className="hover:text-[#132238] hover:underline decoration-[#B08D57] underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Flowers
            </a>
            <a
              href="/chocolates"
              onClick={(e) => handleNavDepartment(e, 'chocolates')}
              className="hover:text-[#132238] hover:underline decoration-[#B08D57] underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Chocolates
            </a>
            <a
              href="/cakes"
              onClick={(e) => handleNavDepartment(e, 'cakes')}
              className="hover:text-[#132238] hover:underline decoration-[#B08D57] underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Cakes
            </a>
            <a
              href="/fruits"
              onClick={(e) => handleNavDepartment(e, 'fruits')}
              className="hover:text-[#132238] hover:underline decoration-[#B08D57] underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Fruits
            </a>
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute('/about');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[#132238] hover:underline decoration-[#B08D57] underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              About
            </a>
            <button
              type="button"
              onClick={onOpenRegister}
              className="hover:text-[#132238] hover:underline decoration-[#B08D57] underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {customer ? `Account (${accountLabel})` : 'Register'}
            </button>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenRegister}
              className="md:hidden min-h-[44px] px-3.5 py-2.5 text-xs font-medium text-[#132238] bg-[#F3EFE6] border border-[#132238]/15 rounded-md whitespace-nowrap shrink-0"
            >
              {customer ? accountLabel : 'Register'}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-medium text-[#FBF9F5] bg-[#162D4C] hover:bg-[#0F1F36] border border-[#B08D57]/40 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#162D4C]"
            >
              <ShoppingBag className="w-4 h-4 text-[#D4B47C]" />
              <span className="tabular-price">Bag ({cartCount})</span>
            </button>
          </div>
        </div>
      </header>
    </div>
  );
};
