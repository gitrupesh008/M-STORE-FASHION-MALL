interface BrandLogoProps {
  variant?: 'horizontal' | 'stacked' | 'mark';
  className?: string;
}

const LOGO_SRC = '/assets/aistudio/image_03a31227.png';
// Original image dimensions: 680 x 340
// Full lockup (with subtle padding, excluding 1px gray edge): x=219..459 (240w), y=76..257 (181h)
// Bird mark: x=311..400 (89w), y=76..165 (89h)
// Wordmark:  x=219..459 (240w), y=163..256 (93h)

function CroppedRegion({
  cropX,
  cropY,
  cropW,
  cropH,
  displayHeight,
}: {
  cropX: number;
  cropY: number;
  cropW: number;
  cropH: number;
  displayHeight: number;
}) {
  const scale = displayHeight / cropH;
  const width = Math.round(cropW * scale);
  const imgWidth = 680 * scale;
  const imgHeight = 340 * scale;

  return (
    <span
      className="relative inline-block overflow-hidden shrink-0 select-none"
      style={{ width: `${width}px`, height: `${displayHeight}px` }}
      aria-hidden="true"
    >
      <img
        src={LOGO_SRC}
        alt=""
        className="max-w-none block mix-blend-multiply dark:mix-blend-normal"
        style={{
          position: 'absolute',
          width: `${imgWidth}px`,
          height: `${imgHeight}px`,
          left: `${-cropX * scale}px`,
          top: `${-cropY * scale}px`,
        }}
      />
    </span>
  );
}

export function BrandLogo({ variant = 'stacked', className = '' }: BrandLogoProps) {
  if (variant === 'mark') {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-sm bg-white p-1 border border-black/5 shrink-0 ${className}`}
        role="img"
        aria-label="M Store Fashion Mall"
      >
        <CroppedRegion cropX={311} cropY={76} cropW={89} cropH={89} displayHeight={34} />
      </span>
    );
  }

  if (variant === 'horizontal') {
    return (
      <span
        className={`inline-flex items-center gap-2 shrink-0 dark:bg-white dark:px-2 dark:py-1 dark:rounded-sm print:bg-transparent ${className}`}
        role="img"
        aria-label="M Store Fashion Mall"
      >
        <CroppedRegion cropX={311} cropY={76} cropW={89} cropH={89} displayHeight={38} />
        <CroppedRegion cropX={219} cropY={163} cropW={240} cropH={93} displayHeight={40} />
      </span>
    );
  }

  // Stacked full original lockup
  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 dark:bg-white dark:px-3 dark:py-2 dark:rounded-sm print:bg-white print:p-0 ${className}`}
      role="img"
      aria-label="M Store Fashion Mall"
    >
      <CroppedRegion cropX={219} cropY={76} cropW={240} cropH={181} displayHeight={82} />
    </span>
  );
}
