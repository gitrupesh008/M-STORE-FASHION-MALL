import { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/store';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  onNavigateSection: (sectionId: string) => void;
}

export function Header({ onNavigateSection }: HeaderProps) {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-[var(--bg-canvas)]/95 backdrop-blur-md border-b border-[var(--border-hairline)]">
      {/* Slim dismissible announcement bar (<= 32px) */}
      {bannerVisible && (
        <div className="bg-[var(--accent-primary)] text-[var(--accent-ink)]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between gap-3 text-xs">
            <p className="truncate">
              Open daily 9:00 AM – 10:00 PM · Building No. 3-718, Nagiri Street, Srikalahasti · 4 floors of family fashion
            </p>
            <button
              type="button"
              onClick={() => setBannerVisible(false)}
              className="p-1 -mr-1 opacity-85 hover:opacity-100 transition-opacity shrink-0"
              aria-label="Dismiss announcement"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Strict 3-zone Top Bar Contract */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('top');
          }}
          className="inline-flex items-center shrink-0 focus-visible:rounded-sm"
          aria-label="M Store Fashion Mall home"
        >
          <BrandLogo variant="horizontal" />
        </a>

        {/* Zone 2: 4 clean single-line text nav links */}
        <nav
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--ink-secondary)]"
          aria-label="Primary navigation"
        >
          <a
            href="#floor-map"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('floor-map');
            }}
            className="hover:text-[var(--ink-primary)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Floor Map
          </a>
          <a
            href="#collections"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('collections');
            }}
            className="hover:text-[var(--ink-primary)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Collections
          </a>
          <a
            href="#reviews"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('reviews');
            }}
            className="hover:text-[var(--ink-primary)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Reviews
          </a>
          <a
            href="#visit-store"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('visit-store');
            }}
            className="hover:text-[var(--ink-primary)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Visit Store
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={BUSINESS_INFO.phoneTel}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-[var(--ink-primary)] text-[var(--bg-canvas)] hover:bg-[var(--accent-primary)] hover:text-[var(--accent-ink)] transition-colors rounded-sm whitespace-nowrap shrink-0 min-h-[40px] tabular-nums"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" />
            <span>Call Store</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)] rounded-sm transition-colors"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation dropdown */}
      {mobileMenuOpen && (
        <nav
          className="md:hidden border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 flex flex-col gap-1"
          aria-label="Mobile navigation"
        >
          {[
            { label: 'Interactive Floor Map', section: 'floor-map' },
            { label: 'In-Store Collections', section: 'collections' },
            { label: 'Customer Reviews', section: 'reviews' },
            { label: 'Visit Store & Directions', section: 'visit-store' },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item.section)}
              className="text-left px-3 py-3 text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)] rounded-sm transition-colors min-h-[44px]"
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
