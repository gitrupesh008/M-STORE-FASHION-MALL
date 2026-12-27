import { useEffect, useState } from 'react';
import { ExternalLink, Layers, Phone, X } from 'lucide-react';
import { BUSINESS_INFO, CollectionItem, FloorKey } from '../data/store';
import { TextileSwatchArt } from './TextileSwatchArt';

interface StyleDetailModalProps {
  item: CollectionItem | null;
  onClose: () => void;
  onLocateOnMap: (floorKey: FloorKey) => void;
}

export function StyleDetailModal({
  item,
  onClose,
  onLocateOnMap,
}: StyleDetailModalProps) {
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (item) {
      setSelectedColorIdx(0);
      setImgError(false);
    }
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const selectedColor = item.colors[selectedColorIdx] ?? item.colors[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-[2px] p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="style-detail-title"
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[var(--bg-surface)] text-[var(--ink-primary)] border border-[var(--border-hairline)] shadow-2xl rounded-t-md sm:rounded-sm"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-3.5 bg-[var(--bg-surface)]/95 backdrop-blur border-b border-[var(--border-hairline)]">
          <p className="text-xs text-[var(--ink-muted)] truncate">
            {item.departmentFloor}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 inline-flex items-center justify-center text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)] rounded-sm transition-colors"
            aria-label="Close style details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 items-stretch">
          <div className="bg-[var(--bg-subtle)] flex flex-col">
            <div className="aspect-[4/3] md:aspect-auto md:flex-1 relative overflow-hidden">
              {item.image && !imgError ? (
                <img
                  src={item.image}
                  alt={item.imageAlt ?? item.name}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <TextileSwatchArt item={item} selectedColor={selectedColor} />
              )}
            </div>
            <div className="px-5 py-3.5 border-t border-[var(--border-hairline)] text-xs text-[var(--ink-secondary)] flex items-center justify-between gap-4">
              <span>{item.fabric}</span>
              <span className="shrink-0 text-[var(--ink-muted)]">In-Store Exclusive</span>
            </div>
          </div>

          <div className="p-5 sm:p-7 flex flex-col gap-5">
            <div>
              <p className="text-xs font-medium text-[var(--accent-primary)]">
                {item.occasion}
              </p>
              <h2
                id="style-detail-title"
                className="font-display text-2xl sm:text-[28px] leading-tight font-semibold text-[var(--ink-primary)] mt-1"
              >
                {item.name}
              </h2>
            </div>

            <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
              {item.description}
            </p>

            {/* Colorway preview */}
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-medium text-[var(--ink-primary)]">Available Shades</span>
                <span className="text-[var(--ink-muted)]">{selectedColor.name}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {item.colors.map((color, idx) => {
                  const active = idx === selectedColorIdx;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColorIdx(idx)}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs rounded-sm border transition-colors min-h-[38px] ${
                        active
                          ? 'border-[var(--ink-primary)] bg-[var(--bg-subtle)] text-[var(--ink-primary)] font-medium'
                          : 'border-[var(--border-hairline)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span className="whitespace-nowrap">{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* In-store sizes */}
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-[var(--ink-primary)]">
                Sizes Carried in Store
              </p>
              <p className="text-sm text-[var(--ink-secondary)]">
                {item.sizesAvailable.join(' · ')}
              </p>
              <p className="text-xs text-[var(--ink-muted)] pt-1">
                Care: {item.care}
              </p>
            </div>

            {/* Showroom Actions */}
            <div className="mt-auto pt-4 border-t border-[var(--border-hairline)] flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onLocateOnMap(item.floorKey);
                }}
                className="w-full h-11 px-4 inline-flex items-center justify-center gap-2 text-sm font-medium bg-[var(--accent-primary)] text-[var(--accent-ink)] hover:bg-[var(--accent-primary-hover)] transition-colors rounded-sm whitespace-nowrap"
              >
                <Layers className="w-4 h-4" />
                <span>Locate on {item.departmentFloor.split(' · ')[0]} Map</span>
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={BUSINESS_INFO.phoneTel}
                  className="h-11 px-4 inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-medium border border-[var(--ink-primary)] text-[var(--ink-primary)] hover:bg-[var(--ink-primary)] hover:text-[var(--bg-canvas)] transition-colors rounded-sm whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call to Inquire</span>
                </a>
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-4 inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-medium border border-[var(--border-strong)] text-[var(--ink-primary)] hover:border-[var(--ink-primary)] transition-colors rounded-sm whitespace-nowrap"
                >
                  <span>Store Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
