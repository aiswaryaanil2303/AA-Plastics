import { useState, type MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

export interface AccordionGalleryItem {
  id: string;
  number: string;
  image: string;
  alt: string;
  label: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface AccordionGalleryProps {
  items: AccordionGalleryItem[];
  defaultIndex?: number;
  expandRatio?: number;
  trigger?: 'hover' | 'click';
  grayscale?: boolean;
  showLabels?: boolean;
  duration?: number;
  parallax?: number;
  tilt?: number;
  height?: number;
  gap?: number;
  radius?: number;
  overlayColor?: string;
}

export function AccordionGallery({
  items,
  defaultIndex = 0,
  expandRatio = 0.52,
  trigger = 'hover',
  grayscale = true,
  showLabels = true,
  duration = 0.6,
  parallax = 0.5,
  tilt = 8,
  height = 460,
  gap = 10,
  radius = 16,
  overlayColor = '#232222',
}: AccordionGalleryProps) {
  const safeDefault = Math.max(0, Math.min(defaultIndex, items.length - 1));
  const [activeIndex, setActiveIndex] = useState<number>(safeDefault);
  const [pointerOffset, setPointerOffset] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });

  const inactiveCount = Math.max(1, items.length - 1);
  // Convert expandRatio (e.g. 0.52) into flex-grow weights so active panel occupies ~52% of the row
  const activeFlex = expandRatio * inactiveCount;
  const inactiveFlex = 1 - expandRatio;

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handleMouseMove = (idx: number, e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || idx !== activeIndex) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointerOffset({ x: nx, y: ny });
  };

  const handleMouseLeave = () => {
    setPointerOffset({ x: 0, y: 0 });
  };

  return (
    <>
      {/* Desktop Horizontal Expanding Accordion */}
      <div
        className="hidden lg:flex w-full items-stretch"
        style={{ height: `${height}px`, gap: `${gap}px` }}
        onMouseLeave={handleMouseLeave}
      >
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          const rotY = isActive && !prefersReducedMotion ? pointerOffset.x * tilt : 0;
          const rotX = isActive && !prefersReducedMotion ? pointerOffset.y * -tilt : 0;
          const imgTranslateX =
            isActive && !prefersReducedMotion ? pointerOffset.x * -24 * parallax : 0;
          const imgTranslateY =
            isActive && !prefersReducedMotion ? pointerOffset.y * -24 * parallax : 0;

          return (
            <div
              key={item.id}
              role="region"
              aria-label={item.label}
              tabIndex={0}
              onMouseEnter={() => {
                if (trigger === 'hover') {
                  setActiveIndex(idx);
                }
              }}
              onFocus={() => setActiveIndex(idx)}
              onClick={() => setActiveIndex(idx)}
              onMouseMove={(e) => handleMouseMove(idx, e)}
              style={{
                flexGrow: isActive ? activeFlex : inactiveFlex,
                flexBasis: 0,
                borderRadius: `${radius}px`,
                transitionProperty: 'flex-grow, transform, box-shadow',
                transitionDuration: prefersReducedMotion ? '0ms' : `${duration}s`,
                transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                transform: isActive
                  ? `perspective(1200px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`
                  : 'perspective(1200px) rotateX(0deg) rotateY(0deg)',
              }}
              className={`relative overflow-hidden cursor-pointer select-none border ${
                isActive
                  ? 'border-[#9C2327]/50 shadow-[0_24px_48px_-16px_rgba(35,34,34,0.38)]'
                  : 'border-pgp-border shadow-none'
              }`}
            >
              {/* Background Image with Grayscale + Parallax */}
              <div
                aria-hidden="true"
                style={{
                  transform: `scale(${isActive ? 1.07 : 1.02}) translate3d(${imgTranslateX.toFixed(1)}px, ${imgTranslateY.toFixed(1)}px, 0)`,
                  transition: prefersReducedMotion
                    ? 'none'
                    : `transform ${duration}s cubic-bezier(0.22, 1, 0.36, 1), filter ${duration}s cubic-bezier(0.22, 1, 0.36, 1)`,
                  filter: grayscale && !isActive ? 'grayscale(100%)' : 'grayscale(0%)',
                }}
                className="absolute inset-0"
              >
                <ResilientImage
                  src={item.image}
                  alt={item.alt}
                  fallbackLabel={item.label}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Scrim Overlay */}
              <div
                aria-hidden="true"
                style={{
                  background: isActive
                    ? `linear-gradient(to top, ${overlayColor}f0 0%, ${overlayColor}99 42%, ${overlayColor}26 100%)`
                    : `${overlayColor}9e`,
                  transition: prefersReducedMotion ? 'none' : `background ${duration}s ease`,
                }}
                className="absolute inset-0"
              />

              {/* Crimson Top Edge Indicator on Active Panel */}
              <div
                aria-hidden="true"
                className={`absolute top-0 inset-x-0 h-1 bg-pgp-orange transition-opacity duration-300 ${
                  isActive ? 'opacity-100' : 'opacity-0'
                }`}
              />

              {showLabels && (
                <div className="relative z-10 h-full p-6 flex flex-col justify-between text-white">
                  {/* Top Index */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-xs tabular-nums transition-colors ${
                        isActive ? 'text-[#F2F1EF]' : 'text-white/75'
                      }`}
                    >
                      {item.number}
                    </span>
                  </div>

                  {/* Collapsed Vertical Label vs Expanded Details */}
                  {!isActive ? (
                    <div className="flex-1 flex items-end justify-center pb-2">
                      <span
                        className="font-serif text-lg tracking-wide text-white/95 whitespace-nowrap"
                        style={{
                          writingMode: 'vertical-rl',
                          transform: 'rotate(180deg)',
                        }}
                      >
                        {item.label}
                      </span>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3 max-w-md">
                      <h3 className="font-serif font-normal text-3xl text-white leading-tight">
                        {item.label}
                      </h3>
                      <p className="text-sm text-[#F2F1EF]/90 leading-relaxed">
                        {item.description}
                      </p>
                      {item.onAction && (
                        <div className="pt-1">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              item.onAction?.();
                            }}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-pgp-orange text-white text-xs font-medium uppercase tracking-wider hover:bg-pgp-orange-dark transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <span>{item.actionLabel || 'Learn More'}</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile & Tablet Vertical Accordion Stack */}
      <div className="flex lg:hidden flex-col" style={{ gap: `${gap}px` }}>
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={item.id}
              style={{
                borderRadius: `${radius}px`,
              }}
              className={`relative overflow-hidden border transition-all duration-300 ${
                isActive ? 'border-pgp-orange/60' : 'border-pgp-border'
              }`}
            >
              <button
                type="button"
                aria-expanded={isActive}
                onClick={() => setActiveIndex(idx)}
                className="relative w-full text-left overflow-hidden cursor-pointer block"
              >
                <div
                  aria-hidden="true"
                  style={{
                    filter: grayscale && !isActive ? 'grayscale(100%)' : 'grayscale(0%)',
                  }}
                  className="absolute inset-0 transition-all duration-500"
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.alt}
                    fallbackLabel={item.label}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div
                  aria-hidden="true"
                  style={{
                    background: isActive
                      ? `linear-gradient(to top, ${overlayColor}f2 0%, ${overlayColor}a6 60%, ${overlayColor}59 100%)`
                      : `${overlayColor}ba`,
                  }}
                  className="absolute inset-0"
                />

                <div
                  className={`relative z-10 p-5 flex flex-col justify-end text-white transition-all duration-300 ${
                    isActive ? 'min-h-[240px] gap-2.5' : 'min-h-[76px] justify-center'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-white/80 tabular-nums">
                      {item.number}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl text-white">
                      {item.label}
                    </h3>
                  </div>

                  {isActive && (
                    <div className="flex flex-col gap-3 pt-1">
                      <p className="text-sm text-[#F2F1EF]/90 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  )}
                </div>
              </button>

              {isActive && item.onAction && (
                <div className="relative z-10 bg-[#232222] px-5 pb-5">
                  <button
                    type="button"
                    onClick={item.onAction}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-pgp-orange text-white text-xs font-medium uppercase tracking-wider hover:bg-pgp-orange-dark transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{item.actionLabel || 'Learn More'}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
