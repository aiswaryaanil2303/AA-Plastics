interface BrandLogoProps {
  variant?: 'light' | 'dark';
}

export function BrandLogo({ variant = 'light' }: BrandLogoProps) {
  if (variant === 'dark') {
    return (
      <span className="inline-flex items-center bg-white rounded-xl px-3.5 py-2 shadow-sm select-none">
        <img
          src="/assets/aa-plastics-logo.png"
          alt="A.A. Plastics — Crafted for Brands. Trusted for Quality"
          className="h-14 sm:h-16 w-auto object-contain"
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center select-none">
      <img
        src="/assets/aa-plastics-logo.png"
        alt="A.A. Plastics — Crafted for Brands. Trusted for Quality"
        className="h-14 sm:h-16 md:h-[74px] w-auto object-contain"
      />
    </span>
  );
}
