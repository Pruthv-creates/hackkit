'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { cn } from '../../utils/cn';
import { usePrimaryColorFilter } from './usePrimaryColorFilter';

interface LogoProps {
  className?: string;
  size?: number;
  variant?: 'small' | 'med' | 'big';
  showText?: boolean;
  href?: string;
  logoPath?: string;
  /**
   * When true, the logo image (which must be a black shape on a transparent
   * background) will be dynamically tinted to the current --primary CSS
   * variable color. Reacts to theme changes in real-time.
   */
  colorize?: boolean;
}

const VARIANT_SIZES = {
  small: 36,
  med: 60,
  big: 84,
};

export const Logo: React.FC<LogoProps> = ({
  className,
  size,
  variant = 'med',
  showText = false,
  href = '/',
  logoPath,
  colorize = false,
}) => {
  const effectiveSize = size || VARIANT_SIZES[variant];
  const primaryFilter = usePrimaryColorFilter();

  // While the solver computes (~async), use a simple invert as interim so the
  // logo is never invisible. The real precision filter replaces it immediately.
  // We prepend brightness(0) to ensure the starting point is always black, 
  // allowing us to tint ANY image as long as it has a clear alpha channel.
  const imgStyle: React.CSSProperties = colorize
    ? { filter: `brightness(0) ${primaryFilter || 'invert(1) sepia(1) saturate(5) hue-rotate(175deg)'}` }
    : {};

  const renderImage = (src: string, alt: string, extraClassName?: string) => (
    <Image
      src={src}
      alt={alt}
      width={effectiveSize}
      height={effectiveSize}
      className={cn(
        'h-full w-auto object-contain transition-all duration-300',
        extraClassName,
      )}
      style={imgStyle}
      priority
    />
  );

  return (
    <Link
      href={href}
      className={cn('flex items-center gap-2 group select-none outline-none', className)}
    >
      <div
        className="relative flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
        style={{ height: effectiveSize }}
      >
        {/* Custom logoPath: just render it with optional colorize */}
        {logoPath ? (
          renderImage(logoPath, 'Logo')
        ) : colorize ? (
          /* Single image tinted to primary — works for black-on-transparent logos */
          renderImage('/logo_lightmode.png', 'Logo')
        ) : (
          /* Default: show light/dark variants */
          <>
            {renderImage('/logo_lightmode.png', 'Logo Light', 'dark:hidden')}
            {renderImage('/logo_darkmode.png', 'Logo Dark', 'hidden dark:block')}
          </>
        )}
      </div>

      {showText && (
        <span className="font-heading text-xl tracking-tighter text-foreground whitespace-nowrap">
          HACKATHON<span className="text-primary">KIT</span>
        </span>
      )}
    </Link>
  );
};
