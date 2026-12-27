import { CollectionItem, ColorOption } from '../data/store';

interface TextileSwatchArtProps {
  item: CollectionItem;
  selectedColor: ColorOption;
  compact?: boolean;
}

export function TextileSwatchArt({ item, selectedColor, compact = false }: TextileSwatchArtProps) {
  const base = selectedColor.hex;
  const accent = selectedColor.accentHex ?? '#C9A255';
  const patternId = `weave-${item.id}-${base.replace('#', '')}`;

  return (
    <div
      className="relative w-full h-full overflow-hidden select-none"
      style={{ backgroundColor: base }}
      role="img"
      aria-label={`${item.name} in ${selectedColor.name} fabric weave preview`}
    >
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
      >
        <defs>
          <pattern
            id={patternId}
            width="12"
            height="12"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 6h12M6 0v12"
              stroke="#FFFFFF"
              strokeOpacity="0.09"
              strokeWidth="0.7"
            />
          </pattern>
          <linearGradient id={`${patternId}-shade`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.16" />
            <stop offset="48%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        <rect width="400" height="300" fill={base} />
        <rect width="400" height="300" fill={`url(#${patternId})`} />

        <path
          d="M0,0 C110,90 140,210 210,300 L0,300 Z"
          fill="#000000"
          fillOpacity="0.14"
        />
        <path
          d="M170,0 C230,100 280,190 400,260 L400,0 Z"
          fill="#FFFFFF"
          fillOpacity="0.08"
        />

        {(item.weaveVariant === 'banarasi' || item.weaveVariant === 'pavadai') && (
          <>
            <rect x="0" y="226" width="400" height="74" fill={accent} fillOpacity="0.22" />
            <line x1="0" y1="226" x2="400" y2="226" stroke={accent} strokeWidth="2.5" strokeOpacity="0.88" />
            <line x1="0" y1="236" x2="400" y2="236" stroke={accent} strokeWidth="1" strokeOpacity="0.7" />
            <line x1="0" y1="286" x2="400" y2="286" stroke={accent} strokeWidth="1.5" strokeOpacity="0.8" />
            {Array.from({ length: 10 }).map((_, idx) => {
              const cx = 20 + idx * 40;
              return (
                <g key={idx} transform={`translate(${cx}, 261)`}>
                  <polygon
                    points="0,-13 11,0 0,13 -11,0"
                    fill="none"
                    stroke={accent}
                    strokeWidth="1.2"
                    strokeOpacity="0.9"
                  />
                  <circle cx="0" cy="0" r="2.2" fill={accent} fillOpacity="0.85" />
                </g>
              );
            })}
            {[
              [70, 68], [160, 56], [250, 74], [335, 62],
              [110, 128], [205, 118], [295, 134],
              [65, 178], [165, 172], [255, 184], [345, 174],
            ].map(([bx, by], i) => (
              <g key={i} transform={`translate(${bx}, ${by})`}>
                <circle r="3.5" fill={accent} fillOpacity="0.7" />
                <circle r="8" fill="none" stroke={accent} strokeWidth="0.7" strokeOpacity="0.45" />
              </g>
            ))}
          </>
        )}

        {item.weaveVariant === 'oxford' && (
          <>
            {[
              [80, 70], [185, 70], [290, 70],
              [132, 145], [237, 145], [342, 145],
              [80, 220], [185, 220], [290, 220],
            ].map(([x, y], idx) => (
              <g key={idx} transform={`translate(${x}, ${y})`} stroke={accent} strokeOpacity="0.52" fill="none" strokeWidth="1.2">
                <path d="M0,-16 C10,-6 10,6 0,16 C-10,6 -10,-6 0,-16 Z" />
                <line x1="-10" y1="0" x2="10" y2="0" />
                <circle r="2.2" fill={accent} fillOpacity="0.5" stroke="none" />
              </g>
            ))}
          </>
        )}

        {item.weaveVariant === 'denim' && (
          <>
            <line x1="0" y1="220" x2="400" y2="220" stroke={accent} strokeWidth="1.8" strokeDasharray="8 6" strokeOpacity="0.78" />
            <line x1="0" y1="228" x2="400" y2="228" stroke={accent} strokeWidth="1.8" strokeDasharray="8 6" strokeOpacity="0.78" />
            <path d="M295,0 L295,300" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.16" />
            <path d="M300,0 L300,300" stroke={accent} strokeWidth="2.5" strokeOpacity="0.75" />
            <path d="M305,0 L305,300" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.16" />
            <circle cx="300" cy="224" r="5" fill={accent} fillOpacity="0.9" />
          </>
        )}

        <rect width="400" height="300" fill={`url(#${patternId}-shade)`} />
      </svg>

      {!compact && (
        <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end justify-between text-white">
          <div className="min-w-0">
            <p className="text-[11px] tracking-wide text-white/80 truncate">{item.fabric.split(' with ')[0]}</p>
            <p className="text-sm font-medium text-white truncate">{selectedColor.name}</p>
          </div>
          <span className="text-[11px] tracking-wide text-white/80 whitespace-nowrap shrink-0 ml-3">
            In-Store Swatch
          </span>
        </div>
      )}
    </div>
  );
}
