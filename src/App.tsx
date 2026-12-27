import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  Layers,
  Palette,
  Phone,
  Search,
} from 'lucide-react';
import { BrandLogo } from './components/BrandLogo';
import { Header } from './components/Header';
import { InteractiveFloorMap } from './components/InteractiveFloorMap';
import { StoreShowcase } from './components/StoreShowcase';
import { StyleDetailModal } from './components/StyleDetailModal';
import { TextileSwatchArt } from './components/TextileSwatchArt';
import {
  BUSINESS_INFO,
  CATEGORIES,
  CategoryKey,
  CollectionItem,
  COLLECTIONS,
  FLOOR_PLANS,
  FloorKey,
  ThemeMode,
} from './data/store';

const STORAGE_THEME = 'mstore_theme_v1';

function loadTheme(): ThemeMode {
  try {
    const raw = localStorage.getItem(STORAGE_THEME);
    if (!raw) return 'porcelain';
    const parsed = JSON.parse(raw);
    if (parsed === 'porcelain' || parsed === 'silk' || parsed === 'obsidian') {
      return parsed;
    }
    return 'porcelain';
  } catch {
    return 'porcelain';
  }
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(loadTheme);
  const [activeFloorKey, setActiveFloorKey] = useState<FloorKey>('ground');
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cardColorMap, setCardColorMap] = useState<Record<string, number>>({});
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [activeItem, setActiveItem] = useState<CollectionItem | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'theme-silk');
    if (theme === 'obsidian') {
      root.classList.add('dark');
    } else if (theme === 'silk') {
      root.classList.add('theme-silk');
    }
    try {
      localStorage.setItem(STORAGE_THEME, JSON.stringify(theme));
    } catch {
      // ignore storage quota errors
    }
  }, [theme]);

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleLocateOnMap = (floorKey: FloorKey) => {
    setActiveFloorKey(floorKey);
    scrollToSection('floor-map');
  };

  const handleBrowseFromMap = (category: CategoryKey) => {
    setSelectedCategory(category);
    scrollToSection('collections');
  };

  const filteredCollections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COLLECTIONS.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.fabric.toLowerCase().includes(q) ||
        item.occasion.toLowerCase().includes(q) ||
        item.departmentFloor.toLowerCase().includes(q) ||
        item.colors.some((c) => c.name.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div
      id="top"
      className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
    >
      <Header onNavigateSection={scrollToSection} />

      <main className="flex-1">
        {/* Section 1: Editorial Digital Showroom Hero */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-12 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center gap-6 py-2">
              <p className="text-xs font-medium tracking-wide text-[var(--accent-primary)]">
                Nagiri Street, Srikalahasti · Tirupati District
              </p>

              <h1
                className="font-display font-semibold tracking-tight text-[var(--ink-primary)] leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)' }}
              >
                Four floors of family fashion, all under one roof
              </h1>

              <p className="text-base leading-relaxed text-[var(--ink-secondary)] max-w-[46ch]">
                Discover Kanchipuram pure silk sarees, refined womenswear, breathable menswear, and kids festive apparel at M Store Fashion Mall—your trusted local destination in Srikalahasti.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToSection('floor-map')}
                  className="inline-flex items-center gap-2 px-6 h-12 text-sm font-medium bg-[var(--accent-primary)] text-[var(--accent-ink)] hover:bg-[var(--accent-primary-hover)] rounded-sm transition-colors whitespace-nowrap"
                >
                  <Layers className="w-4 h-4" />
                  <span>Explore Floor Map</span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('collections')}
                  className="inline-flex items-center gap-2 px-6 h-12 text-sm font-medium border border-[var(--border-strong)] text-[var(--ink-primary)] hover:border-[var(--ink-primary)] rounded-sm transition-colors whitespace-nowrap"
                >
                  <span>View Lookbook</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 relative rounded-sm overflow-hidden bg-[var(--bg-subtle)] aspect-[16/10] lg:aspect-auto lg:min-h-[470px]">
              <img
                src={BUSINESS_INFO.heroImage}
                alt="Couple dressed in burgundy Kanchipuram silk saree and tailored charcoal blazer inside M Store Fashion Mall"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top lg:object-center"
              />
            </div>
          </div>

          {/* 4-column flagship floor & trust strip */}
          <div className="mt-10 pt-8 border-t border-[var(--border-hairline)] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 text-sm">
            <div>
              <p className="font-semibold text-[var(--ink-primary)] tabular-nums">
                {BUSINESS_INFO.rating} / 5 Rated
              </p>
              <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                Trusted by local families
              </p>
            </div>
            <div>
              <p className="font-semibold text-[var(--ink-primary)]">
                4 Dedicated Floors
              </p>
              <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                Silks, women, men &amp; kids
              </p>
            </div>
            <div>
              <p className="font-semibold text-[var(--ink-primary)] tabular-nums">
                Open 9 AM – 10 PM
              </p>
              <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                All seven days of the week
              </p>
            </div>
            <div>
              <p className="font-semibold text-[var(--ink-primary)]">
                Nagiri Street, 517644
              </p>
              <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                Building No. 3-718, Srikalahasti
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Interactive 4-Floor Mall Map */}
        <InteractiveFloorMap
          activeFloorKey={activeFloorKey}
          onSelectFloor={setActiveFloorKey}
          onBrowseCategory={handleBrowseFromMap}
        />

        {/* Section 3: In-Store Collections Lookbook (No e-commerce) */}
        <section
          id="collections"
          className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] scroll-mt-20"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div>
                <p className="text-xs font-medium tracking-wide text-[var(--accent-primary)]">
                  In-Store Lookbook
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ink-primary)] mt-1">
                  Signature collections
                </h2>
              </div>

              {/* Theme Switcher */}
              <div className="flex items-center gap-2 self-start lg:self-auto">
                <Palette className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
                <div
                  className="inline-flex items-center p-1 bg-[var(--bg-subtle)] rounded-sm border border-[var(--border-hairline)]"
                  role="group"
                  aria-label="Website visual theme"
                >
                  {(
                    [
                      { id: 'porcelain', label: 'Porcelain' },
                      { id: 'silk', label: 'Silk' },
                      { id: 'obsidian', label: 'Dark' },
                    ] as const
                  ).map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setTheme(mode.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap ${
                        theme === mode.id
                          ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-sm'
                          : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Category & Search Toolbar */}
            <div className="pb-6 mb-8 border-b border-[var(--border-hairline)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div
                className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0"
                role="tablist"
                aria-label="Filter lookbook by department"
              >
                {CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat.key;
                  return (
                    <button
                      key={cat.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(cat.key)}
                      className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                        active
                          ? 'bg-[var(--ink-primary)] text-[var(--bg-canvas)]'
                          : 'bg-[var(--bg-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:w-72">
                <Search className="w-4 h-4 text-[var(--ink-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search silk sarees, linen, kids..."
                  aria-label="Search in-store collections"
                  className="w-full h-10 pl-9 pr-3 text-sm bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
                />
              </div>
            </div>

            {/* Lookbook Grid (3 columns desktop, uniform 4:3 frames) */}
            {filteredCollections.length === 0 ? (
              <div className="py-16 text-center space-y-3 border border-[var(--border-hairline)] rounded-sm bg-[var(--bg-surface)]">
                <p className="font-display text-xl text-[var(--ink-primary)]">
                  No collections match your filter
                </p>
                <p className="text-sm text-[var(--ink-muted)]">
                  Clear your search to browse styles across all four floors.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                  }}
                  className="mt-2 px-5 py-2.5 text-sm font-medium bg-[var(--ink-primary)] text-[var(--bg-canvas)] rounded-sm hover:bg-[var(--accent-primary)] hover:text-[var(--accent-ink)] transition-colors"
                >
                  Show All Collections
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
                {filteredCollections.map((item) => {
                  const colorIdx = cardColorMap[item.id] ?? 0;
                  const activeColor = item.colors[colorIdx] ?? item.colors[0];
                  const showPhoto = Boolean(item.image && !brokenImages[item.id]);

                  return (
                    <article
                      key={item.id}
                      className="group flex flex-col bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-sm overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveItem(item)}
                        className="relative aspect-[4/3] bg-[var(--bg-subtle)] overflow-hidden block text-left"
                        aria-label={`View ${item.name} details`}
                      >
                        {showPhoto ? (
                          <img
                            src={item.image}
                            alt={item.imageAlt ?? item.name}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setBrokenImages((prev) => ({
                                ...prev,
                                [item.id]: true,
                              }))
                            }
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <TextileSwatchArt item={item} selectedColor={activeColor} />
                        )}
                      </button>

                      <div className="p-5 flex-1 flex flex-col gap-3">
                        <p className="text-xs text-[var(--ink-muted)] truncate">
                          {item.departmentFloor}
                          {item.featuredNote ? ` · ${item.featuredNote}` : ''}
                        </p>

                        <button
                          type="button"
                          onClick={() => setActiveItem(item)}
                          className="text-left"
                        >
                          <h3 className="font-sans text-base font-semibold leading-snug text-[var(--ink-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                            {item.name}
                          </h3>
                        </button>

                        <p className="text-xs text-[var(--ink-secondary)] line-clamp-2 leading-relaxed">
                          {item.fabric} · {item.occasion}
                        </p>

                        <div className="flex items-center gap-2 pt-0.5">
                          {item.colors.map((color, idx) => (
                            <button
                              key={color.name}
                              type="button"
                              onClick={() =>
                                setCardColorMap((prev) => ({
                                  ...prev,
                                  [item.id]: idx,
                                }))
                              }
                              title={color.name}
                              aria-label={`Preview shade ${color.name}`}
                              className={`w-5 h-5 rounded-full border transition-transform ${
                                idx === colorIdx
                                  ? 'border-[var(--ink-primary)] scale-110 ring-1 ring-[var(--ink-primary)] ring-offset-1 ring-offset-[var(--bg-surface)]'
                                  : 'border-black/20 hover:scale-105'
                              }`}
                              style={{ backgroundColor: color.hex }}
                            />
                          ))}
                          <span className="text-xs text-[var(--ink-muted)] truncate ml-1">
                            {activeColor.name}
                          </span>
                        </div>

                        <div className="mt-auto pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => handleLocateOnMap(item.floorKey)}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-primary)] hover:underline underline-offset-4 whitespace-nowrap"
                          >
                            <Layers className="w-3.5 h-3.5" />
                            <span>Find on Map</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setActiveItem(item)}
                            className="px-3.5 h-9 text-xs font-medium border border-[var(--border-strong)] text-[var(--ink-primary)] hover:bg-[var(--ink-primary)] hover:text-[var(--bg-canvas)] hover:border-[var(--ink-primary)] rounded-sm transition-colors whitespace-nowrap"
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            <p className="mt-8 text-xs text-[var(--ink-muted)]">
              All styles shown above are available to explore and try on in person at Building No. 3-718, Nagiri Street, Srikalahasti. Call {BUSINESS_INFO.phoneDisplay} to check current stock before visiting.
            </p>
          </div>
        </section>

        {/* Section 4: Customer Reviews & Visit Store */}
        <StoreShowcase />
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[var(--border-hairline)] text-sm">
            <div className="md:col-span-5 space-y-3">
              <BrandLogo variant="stacked" />
              <p className="text-[var(--ink-secondary)] leading-relaxed max-w-sm">
                {BUSINESS_INFO.fullAddress}
              </p>
              <a
                href={BUSINESS_INFO.phoneTel}
                className="inline-flex items-center gap-2 text-[var(--ink-primary)] font-medium hover:text-[var(--accent-primary)] transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5" />
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>

            <div className="md:col-span-3 space-y-2.5">
              <p className="font-medium text-[var(--ink-primary)]">Store Floors</p>
              <ul className="space-y-2 text-[var(--ink-secondary)]">
                {FLOOR_PLANS.map((floor) => (
                  <li key={floor.key}>
                    <button
                      type="button"
                      onClick={() => handleLocateOnMap(floor.key)}
                      className="hover:text-[var(--ink-primary)] transition-colors text-left"
                    >
                      {floor.label} · {floor.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5">
              <p className="font-medium text-[var(--ink-primary)]">Connect &amp; Visit</p>
              <ul className="space-y-2 text-[var(--ink-secondary)]">
                <li>
                  <a
                    href={BUSINESS_INFO.gbpUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[var(--ink-primary)] transition-colors"
                  >
                    <span>Google Business Profile</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={BUSINESS_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[var(--ink-primary)] transition-colors"
                  >
                    <span>Get Google Maps Directions</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={BUSINESS_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[var(--ink-primary)] transition-colors"
                  >
                    <span>Message on WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li className="text-[var(--ink-muted)]">
                  Hours: {BUSINESS_INFO.hoursShort} daily
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[var(--ink-muted)]">
            <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}, Srikalahasti. All rights reserved.</p>
            <p>Four-floor family fashion mall · Nagiri Street, Tirupati District</p>
          </div>
        </div>
      </footer>

      {/* In-store style detail modal */}
      <StyleDetailModal
        item={activeItem}
        onClose={() => setActiveItem(null)}
        onLocateOnMap={handleLocateOnMap}
      />
    </div>
  );
}
