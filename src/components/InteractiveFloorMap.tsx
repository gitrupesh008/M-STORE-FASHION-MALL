import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Compass,
  ExternalLink,
  Layers,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  CategoryKey,
  FLOOR_PLANS,
  FloorKey,
  FloorZone,
} from '../data/store';

interface InteractiveFloorMapProps {
  activeFloorKey: FloorKey;
  onSelectFloor: (floorKey: FloorKey) => void;
  onBrowseCategory: (category: CategoryKey) => void;
}

export function InteractiveFloorMap({
  activeFloorKey,
  onSelectFloor,
  onBrowseCategory,
}: InteractiveFloorMapProps) {
  const floorOrder = [...FLOOR_PLANS].reverse(); // Top floor (3F) down to Ground (G)
  const activeFloor =
    FLOOR_PLANS.find((f) => f.key === activeFloorKey) ?? FLOOR_PLANS[0];

  const [selectedZoneId, setSelectedZoneId] = useState<string>(
    activeFloor.zones[0].id,
  );

  useEffect(() => {
    setSelectedZoneId(activeFloor.zones[0].id);
  }, [activeFloor.key, activeFloor.zones]);

  const activeZone: FloorZone =
    activeFloor.zones.find((z) => z.id === selectedZoneId) ??
    activeFloor.zones[0];

  return (
    <section
      id="floor-map"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)]/55 scroll-mt-20"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[var(--accent-primary)]">
              Interactive Mall Directory
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ink-primary)] mt-1">
              Explore all four floors before you visit
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
              Select a floor level to inspect department zones, trial suites, seating lounges, and elevator access inside our Nagiri Street showroom.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-[var(--ink-muted)] shrink-0">
            <Compass className="w-4 h-4 text-[var(--accent-primary)]" />
            <span>Nagiri Street Entrance · Facing East</span>
          </div>
        </div>

        {/* Main interactive floor explorer layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left column: Architectural 4-Floor Vertical Stack Selector */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-4">
            <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-sm p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between text-xs text-[var(--ink-muted)] pb-2 border-b border-[var(--border-hairline)]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[var(--ink-primary)]">
                  <Layers className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                  Building Elevation
                </span>
                <span>Tap a level</span>
              </div>

              <div
                className="flex flex-col gap-2.5"
                role="tablist"
                aria-label="Mall floors"
                aria-orientation="vertical"
              >
                {floorOrder.map((floor) => {
                  const isActive = floor.key === activeFloor.key;
                  return (
                    <button
                      key={floor.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => onSelectFloor(floor.key)}
                      className={`group w-full text-left p-4 rounded-sm border transition-all duration-150 flex items-center gap-4 min-h-[76px] ${
                        isActive
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-ink)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--border-strong)] hover:-translate-y-0.5'
                      }`}
                    >
                      <span
                        className={`w-11 h-11 rounded-sm flex items-center justify-center font-display text-lg font-semibold shrink-0 tabular-nums transition-colors ${
                          isActive
                            ? 'bg-white/15 text-[var(--accent-ink)]'
                            : 'bg-[var(--bg-subtle)] text-[var(--accent-primary)]'
                        }`}
                      >
                        {floor.levelCode}
                      </span>

                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-xs ${
                            isActive
                              ? 'text-[var(--accent-ink)]/80'
                              : 'text-[var(--ink-muted)]'
                          }`}
                        >
                          {floor.label}
                        </p>
                        <p className="font-sans text-base font-semibold truncate">
                          {floor.title}
                        </p>
                        <p
                          className={`text-xs truncate mt-0.5 ${
                            isActive
                              ? 'text-[var(--accent-ink)]/85'
                              : 'text-[var(--ink-secondary)]'
                          }`}
                        >
                          {floor.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <p className="pt-2 text-xs text-[var(--ink-muted)] border-t border-[var(--border-hairline)]">
                Elevator &amp; staircase connect Ground through 3rd Floor directly from the Nagiri Street entrance.
              </p>
            </div>

            {/* Active Floor Summary Card */}
            <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-sm p-5 space-y-3">
              <p className="text-xs text-[var(--ink-muted)]">
                {activeFloor.label} Overview
              </p>
              <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                {activeFloor.description}
              </p>
              <button
                type="button"
                onClick={() => onBrowseCategory(activeFloor.categoryKey)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-primary)] hover:underline underline-offset-4 pt-1"
              >
                <span>See {activeFloor.title} lookbook</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right column: Interactive Floor Plan Blueprint + Selected Zone Details */}
          <div className="lg:col-span-8 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-sm flex flex-col overflow-hidden">
            {/* Blueprint header */}
            <div className="px-5 sm:px-6 py-4 border-b border-[var(--border-hairline)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--ink-primary)]">
                  {activeFloor.label} · {activeFloor.title}
                </h3>
                <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                  {activeFloor.timingsNote}
                </p>
              </div>
              <span className="text-xs text-[var(--ink-muted)] whitespace-nowrap shrink-0">
                Click any section on the map
              </span>
            </div>

            {/* Interactive SVG Architectural Plan */}
            <div className="p-4 sm:p-6 bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)]">
              <div className="w-full overflow-x-auto">
                <svg
                  viewBox="0 0 600 338"
                  className="w-full h-auto min-w-[420px] block"
                  role="group"
                  aria-label={`${activeFloor.label} ${activeFloor.title} interactive floor map`}
                >
                  {/* Outer architectural floor plate */}
                  <rect
                    x="8"
                    y="8"
                    width="584"
                    height="322"
                    rx="4"
                    fill="var(--bg-surface)"
                    stroke="var(--border-strong)"
                    strokeWidth="1.5"
                  />

                  {/* Walkway grid guidelines */}
                  <line
                    x1="24"
                    y1="154"
                    x2="456"
                    y2="154"
                    stroke="var(--border-hairline)"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                  />
                  <line
                    x1="464"
                    y1="26"
                    x2="464"
                    y2="270"
                    stroke="var(--border-hairline)"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                  />

                  {/* Interactive Zones */}
                  {activeFloor.zones.map((zone) => {
                    const selected = zone.id === activeZone.id;
                    const isDept = zone.kind === 'department';
                    const isService = zone.kind === 'service';
                    const isEntry = zone.kind === 'entry';

                    let fill = 'var(--bg-subtle)';
                    let stroke = 'var(--border-strong)';
                    let textFill = 'var(--ink-primary)';
                    let subFill = 'var(--ink-muted)';

                    if (selected) {
                      fill = 'var(--accent-primary)';
                      stroke = 'var(--accent-primary)';
                      textFill = 'var(--accent-ink)';
                      subFill = 'var(--accent-ink)';
                    } else if (isDept) {
                      fill = 'var(--bg-subtle)';
                      stroke = 'var(--border-strong)';
                    } else if (isService) {
                      fill = 'var(--accent-soft)';
                      stroke = 'var(--border-strong)';
                    } else if (isEntry) {
                      fill = 'var(--bg-surface)';
                      stroke = 'var(--accent-gold)';
                    }

                    const cx = zone.x + zone.w / 2;
                    const cy = zone.y + zone.h / 2;

                    return (
                      <g
                        key={zone.id}
                        role="button"
                        tabIndex={0}
                        aria-pressed={selected}
                        aria-label={`${zone.name}: ${zone.summary}`}
                        onClick={() => setSelectedZoneId(zone.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedZoneId(zone.id);
                          }
                        }}
                        className="cursor-pointer focus:outline-none"
                      >
                        <rect
                          x={zone.x}
                          y={zone.y}
                          width={zone.w}
                          height={zone.h}
                          rx="3"
                          fill={fill}
                          stroke={stroke}
                          strokeWidth={selected ? 2.2 : 1.2}
                          className="transition-colors duration-150"
                        />

                        {isEntry ? (
                          <text
                            x={cx}
                            y={cy + 4}
                            textAnchor="middle"
                            fill={textFill}
                            fontSize="11.5"
                            fontWeight="600"
                            style={{ fontFamily: 'var(--font-sans)' }}
                          >
                            {zone.shortLabel}
                          </text>
                        ) : (
                          <>
                            <text
                              x={cx}
                              y={cy - (zone.h > 80 ? 4 : 0)}
                              textAnchor="middle"
                              fill={textFill}
                              fontSize={zone.w < 110 ? '10.5' : '13'}
                              fontWeight="600"
                              style={{ fontFamily: 'var(--font-sans)' }}
                            >
                              {zone.shortLabel}
                            </text>
                            <text
                              x={cx}
                              y={cy + 14}
                              textAnchor="middle"
                              fill={subFill}
                              fillOpacity={selected ? 0.85 : 1}
                              fontSize="10"
                              style={{ fontFamily: 'var(--font-sans)' }}
                            >
                              {zone.kind === 'department'
                                ? 'Department'
                                : zone.kind === 'service'
                                ? 'Service'
                                : 'Access'}
                            </text>
                          </>
                        )}
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Compact Legend */}
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--ink-muted)]">
                <span className="inline-flex items-center gap-2">
                  <span className="w-3 h-3 rounded-[2px] bg-[var(--accent-primary)]" />
                  Selected Section
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-3 h-3 rounded-[2px] bg-[var(--bg-subtle)] border border-[var(--border-strong)]" />
                  Apparel Department
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-3 h-3 rounded-[2px] bg-[var(--accent-soft)] border border-[var(--border-strong)]" />
                  Trials &amp; Lounges
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-3 h-3 rounded-[2px] bg-[var(--bg-surface)] border border-[var(--accent-gold)]" />
                  Entrance / Desk
                </span>
              </div>
            </div>

            {/* Selected Zone Readout */}
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <p className="text-xs font-medium text-[var(--accent-primary)]">
                  {activeFloor.label} · {activeZone.kind === 'department' ? 'Counter Details' : activeZone.kind === 'service' ? 'In-Store Service' : 'Mall Access'}
                </p>
                <h4 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                  {activeZone.name}
                </h4>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)] max-w-[65ch]">
                  {activeZone.summary}
                </p>

                <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[var(--ink-muted)]">
                  {activeZone.highlights.map((item, idx) => (
                    <span key={item} className="inline-flex items-center gap-3">
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[var(--ink-muted)] inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[var(--accent-primary)] shrink-0" />
                  <span>{BUSINESS_INFO.building}, {BUSINESS_INFO.street}</span>
                </p>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={BUSINESS_INFO.phoneTel}
                    className="inline-flex items-center gap-1.5 px-3.5 h-9 text-xs font-medium border border-[var(--border-strong)] text-[var(--ink-primary)] hover:border-[var(--ink-primary)] rounded-sm transition-colors whitespace-nowrap tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Floor Desk</span>
                  </a>
                  <a
                    href={BUSINESS_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 h-9 text-xs font-medium bg-[var(--ink-primary)] text-[var(--bg-canvas)] hover:bg-[var(--accent-primary)] hover:text-[var(--accent-ink)] rounded-sm transition-colors whitespace-nowrap"
                  >
                    <span>Directions</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
