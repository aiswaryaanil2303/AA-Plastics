import { useState, type MouseEvent } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { BOTTLE_PRODUCTS, type BottleProduct } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface BottleLineupProps {
  activeCategory: 'all' | 'pet' | 'hdpe' | 'jar';
  onCategoryChange: (cat: 'all' | 'pet' | 'hdpe' | 'jar') => void;
  onRequestSample: (topic: string) => void;
}

const FILTER_OPTIONS: { id: 'all' | 'pet' | 'hdpe' | 'jar'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'pet', label: 'PET Bottles' },
  { id: 'hdpe', label: 'HDPE Bottles' },
  { id: 'jar', label: 'PET Jars' },
];

function BottleCard({
  product,
  onSelect,
}: {
  product: BottleProduct;
  onSelect: (product: BottleProduct) => void;
}) {
  const [transformStyle, setTransformStyle] = useState<string>('');

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -6;
    setTransformStyle(
      `perspective(900px) rotateX(${y.toFixed(2)}deg) rotateY(${x.toFixed(2)}deg) translateY(-2px)`
    );
  };

  const handleMouseLeave = () => {
    setTransformStyle('');
  };

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={transformStyle ? { transform: transformStyle } : undefined}
      className="bg-pgp-soft border border-pgp-border rounded-2xl p-4 flex flex-col gap-3 transition-all duration-200 hover:shadow-[0_22px_44px_-16px_rgba(22,21,20,0.14)]"
    >
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="text-left flex flex-col gap-3 w-full cursor-pointer group"
      >
        <div className="aspect-[3/2] w-full rounded-xl bg-white overflow-hidden">
          <ResilientImage
            src={product.img}
            alt={product.alt}
            fallbackLabel={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
          />
        </div>
        <h3 className="font-serif font-semibold text-lg text-pgp-ink group-hover:text-pgp-orange transition-colors">
          {product.name}
        </h3>
      </button>
    </article>
  );
}

export function BottleLineup({
  activeCategory,
  onCategoryChange,
  onRequestSample,
}: BottleLineupProps) {
  const [selectedBottle, setSelectedBottle] = useState<BottleProduct | null>(null);
  const [zoomScale, setZoomScale] = useState(1);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });

  const openBottle = (bottle: BottleProduct) => {
    setZoomScale(1);
    setZoomOrigin({ x: 50, y: 50 });
    setSelectedBottle(bottle);
  };

  const closeBottle = () => {
    setZoomScale(1);
    setZoomOrigin({ x: 50, y: 50 });
    setSelectedBottle(null);
  };

  const visibleProducts = BOTTLE_PRODUCTS.filter(
    (item) => activeCategory === 'all' || item.category === activeCategory
  );

  const handleSampleRequest = (product: BottleProduct) => {
    setSelectedBottle(null);
    onRequestSample(`${product.name} (${product.categoryLabel})`);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="products"
      className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-20 border-b border-pgp-border"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-pgp-orange">
            PRODUCT RANGE
          </span>
          <h2 className="font-serif font-medium text-3xl sm:text-4xl text-pgp-ink mt-1">
            Our Signature Bottles
          </h2>
        </div>

        {BOTTLE_PRODUCTS.length > 0 && (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by resin type">
            {FILTER_OPTIONS.map((opt) => {
              const isSelected = activeCategory === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onCategoryChange(opt.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-mono transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-pgp-dark text-white'
                      : 'border border-pgp-border bg-white text-pgp-ink hover:border-pgp-ink'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {BOTTLE_PRODUCTS.length === 0 ? (
        <div className="bg-white border border-pgp-border rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-xl">
            <h3 className="font-serif text-2xl text-pgp-ink">
              Official Product Catalog
            </h3>
            <p className="text-sm text-pgp-muted leading-relaxed">
              Our PET bottles, HDPE containers, and custom plastic packaging lineup can be
              requested directly from our Attingal team for samples, neck specifications, and bulk
              pricing.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onRequestSample('Product Catalog & Sample Request');
              const contactEl = document.getElementById('contact');
              if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-pgp-dark text-white text-xs font-medium uppercase tracking-wider hover:bg-pgp-orange transition-colors cursor-pointer whitespace-nowrap shrink-0 w-fit"
          >
            <span>Request Catalog</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleProducts.map((product) => (
            <BottleCard
              key={product.id}
              product={product}
              onSelect={openBottle}
            />
          ))}
        </div>
      )}

      {/* Bottle Technical Spec & Zoom Modal */}
      {selectedBottle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="bottle-modal-title"
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={closeBottle}
        >
          <div
            className="bg-white border border-pgp-border rounded-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-pgp-border bg-pgp-soft">
              <div className="flex items-center gap-2 text-xs font-mono text-pgp-muted">
                <span className="text-pgp-orange font-medium">
                  {selectedBottle.categoryLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>Design &amp; Specification Inspector</span>
              </div>
              <button
                type="button"
                aria-label="Close specification sheet"
                onClick={closeBottle}
                className="w-8 h-8 rounded-full border border-pgp-border bg-white flex items-center justify-center text-pgp-ink hover:border-pgp-ink transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-6 flex flex-col gap-3">
                <div
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
                    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
                    if (zoomScale > 1) {
                      setZoomScale(1);
                      setZoomOrigin({ x: 50, y: 50 });
                    } else {
                      setZoomOrigin({ x, y });
                      setZoomScale(2.25);
                    }
                  }}
                  onMouseMove={(e) => {
                    if (zoomScale <= 1) return;
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
                    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
                    setZoomOrigin({ x, y });
                  }}
                  className={`relative aspect-[3/2] w-full rounded-xl bg-pgp-soft border border-pgp-border overflow-hidden select-none ${
                    zoomScale > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'
                  }`}
                >
                  <div
                    style={{
                      transform: `scale(${zoomScale})`,
                      transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                      transition: 'transform 0.2s ease-out',
                    }}
                    className="w-full h-full pointer-events-none"
                  >
                    <ResilientImage
                      src={selectedBottle.img}
                      alt={selectedBottle.alt}
                      fallbackLabel={selectedBottle.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-xs text-white font-mono text-[11px] tabular-nums pointer-events-none">
                    {Math.round(zoomScale * 100)}%
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 bg-pgp-soft border border-pgp-border rounded-xl px-3.5 py-2">
                  <span className="font-mono text-[11px] text-pgp-muted">
                    Click to zoom · Move cursor to inspect
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Zoom out"
                      onClick={() => {
                        const next = Math.max(1, zoomScale - 0.5);
                        setZoomScale(next);
                        if (next === 1) setZoomOrigin({ x: 50, y: 50 });
                      }}
                      className="w-7 h-7 rounded-full border border-pgp-border bg-white text-pgp-ink font-mono text-sm flex items-center justify-center hover:border-pgp-ink transition-colors cursor-pointer"
                    >
                      −
                    </button>
                    <button
                      type="button"
                      aria-label="Zoom in"
                      onClick={() => setZoomScale((s) => Math.min(3.5, s + 0.5))}
                      className="w-7 h-7 rounded-full border border-pgp-border bg-white text-pgp-ink font-mono text-sm flex items-center justify-center hover:border-pgp-ink transition-colors cursor-pointer"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setZoomScale(1);
                        setZoomOrigin({ x: 50, y: 50 });
                      }}
                      className="px-2.5 h-7 rounded-full border border-pgp-border bg-white text-pgp-ink font-mono text-[11px] hover:border-pgp-ink transition-colors cursor-pointer"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <h3
                    id="bottle-modal-title"
                    className="font-serif font-normal text-2xl sm:text-3xl text-pgp-ink"
                  >
                    {selectedBottle.name}
                  </h3>
                  <p className="text-sm text-pgp-muted leading-relaxed">
                    {selectedBottle.summary}
                  </p>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-pgp-border text-xs">
                  <div className="bg-pgp-soft rounded-xl p-3">
                    <dt className="font-mono uppercase tracking-wider text-pgp-muted">
                      Capacities
                    </dt>
                    <dd className="text-pgp-ink font-medium mt-1 tabular-nums">
                      {selectedBottle.capacities}
                    </dd>
                  </div>
                  <div className="bg-pgp-soft rounded-xl p-3">
                    <dt className="font-mono uppercase tracking-wider text-pgp-muted">
                      Neck Finish
                    </dt>
                    <dd className="text-pgp-ink font-medium mt-1 tabular-nums">
                      {selectedBottle.neckFinish}
                    </dd>
                  </div>
                  <div className="bg-pgp-soft rounded-xl p-3">
                    <dt className="font-mono uppercase tracking-wider text-pgp-muted">
                      Resin Compliance
                    </dt>
                    <dd className="text-pgp-ink font-medium mt-1">
                      {selectedBottle.resinGrade}
                    </dd>
                  </div>
                  <div className="bg-pgp-soft rounded-xl p-3">
                    <dt className="font-mono uppercase tracking-wider text-pgp-muted">
                      Dispatch Lead Time
                    </dt>
                    <dd className="text-pgp-ink font-medium mt-1 tabular-nums">
                      {selectedBottle.leadTime}
                    </dd>
                  </div>
                </dl>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={closeBottle}
                    className="px-4 py-2.5 rounded-full border border-pgp-border text-xs font-mono text-pgp-ink hover:border-pgp-ink transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSampleRequest(selectedBottle)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-pgp-orange text-white text-xs font-medium uppercase tracking-wider hover:bg-pgp-orange-dark transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Request Sample</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
