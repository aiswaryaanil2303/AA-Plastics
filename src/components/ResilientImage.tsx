import { useState, type ImgHTMLAttributes } from 'react';
import { Package } from 'lucide-react';

interface ResilientImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackLabel?: string;
  fallbackClassName?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackLabel,
  fallbackClassName = '',
  className = '',
  ...rest
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-pgp-soft via-white to-pgp-border/50 text-pgp-muted p-4 text-center ${className} ${fallbackClassName}`}
      >
        <Package className="w-7 h-7 text-pgp-orange/70" aria-hidden="true" />
        <span className="font-mono text-[11px] uppercase tracking-wider text-pgp-muted">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      {...rest}
    />
  );
}
