import { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  Phone,
  Star,
} from 'lucide-react';
import { BUSINESS_INFO, TESTIMONIALS } from '../data/store';
import { BrandLogo } from './BrandLogo';

export function StoreShowcase() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="reviews"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)]/60 scroll-mt-20"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-20">
        {/* Customer Testimonials */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium tracking-wide text-[var(--accent-primary)]">
                Community Trust
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)] mt-1">
                Loved by families across Srikalahasti &amp; Tirupati
              </h2>
            </div>
            <div className="flex items-center gap-2 text-sm text-[var(--ink-secondary)] tabular-nums">
              <Star className="w-4 h-4 fill-current text-[var(--accent-gold)]" />
              <span className="font-semibold text-[var(--ink-primary)]">
                {BUSINESS_INFO.rating} / 5
              </span>
              <span className="text-[var(--ink-muted)]">· Local customer rating</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((review) => (
              <blockquote
                key={review.name}
                className="p-6 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-sm flex flex-col justify-between gap-5"
              >
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                  “{review.quote}”
                </p>
                <footer className="pt-4 border-t border-[var(--border-hairline)] flex items-baseline justify-between gap-2 text-xs">
                  <div>
                    <p className="font-semibold text-[var(--ink-primary)]">
                      {review.name}
                    </p>
                    <p className="text-[var(--ink-muted)]">{review.location}</p>
                  </div>
                  <span className="text-[var(--ink-muted)] whitespace-nowrap">
                    {review.category}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>

        {/* Principal Place of Business Contact Card */}
        <div
          id="visit-store"
          className="scroll-mt-24 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <BrandLogo variant="stacked" />
              <div>
                <p className="text-xs font-medium tracking-wide text-[var(--accent-primary)]">
                  Principal Place of Business
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)] mt-1">
                  Visit M Store Fashion Mall
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-1" />
                <div className="space-y-1">
                  <p className="font-medium text-[var(--ink-primary)]">Store Address</p>
                  <p className="text-[var(--ink-secondary)] leading-relaxed">
                    {BUSINESS_INFO.building}, {BUSINESS_INFO.street}, {BUSINESS_INFO.city}, {BUSINESS_INFO.statePin}
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[var(--ink-primary)]">Mobile &amp; Inquiries</p>
                    <a
                      href={BUSINESS_INFO.phoneTel}
                      className="text-[var(--ink-secondary)] hover:text-[var(--accent-primary)] tabular-nums transition-colors"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[var(--ink-primary)]">Opening Hours</p>
                    <p className="text-[var(--ink-secondary)]">
                      Monday – Sunday · {BUSINESS_INFO.hoursShort}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 h-11 text-sm font-medium bg-[var(--accent-primary)] text-[var(--accent-ink)] hover:bg-[var(--accent-primary-hover)] rounded-sm transition-colors whitespace-nowrap"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={BUSINESS_INFO.gbpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 h-11 text-sm font-medium bg-[var(--ink-primary)] text-[var(--bg-canvas)] hover:bg-[var(--accent-primary)] hover:text-[var(--accent-ink)] rounded-sm transition-colors whitespace-nowrap"
              >
                <span>Google Business Profile</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-2 px-5 h-11 text-sm font-medium border border-[var(--border-strong)] text-[var(--ink-primary)] hover:border-[var(--ink-primary)] rounded-sm transition-colors whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[var(--success-ink)]" />
                    <span>Address Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right visual architectural location panel */}
          <div className="lg:col-span-5 relative min-h-[260px] bg-[var(--bg-subtle)] border-t lg:border-t-0 lg:border-l border-[var(--border-hairline)] overflow-hidden">
            <img
              src={BUSINESS_INFO.heroImage}
              alt="Inside M Store Fashion Mall showroom on Nagiri Street, Srikalahasti"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent flex flex-col justify-end p-6 text-white">
              <p className="text-xs text-white/80">Revenue Ward No 3 · PIN 517644</p>
              <p className="font-display text-xl font-medium mt-1">
                Nagiri Street, Srikalahasti
              </p>
              <a
                href={BUSINESS_INFO.gbpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-white underline underline-offset-4 hover:opacity-85 w-fit"
              >
                <span>View photos &amp; updates on Google</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
