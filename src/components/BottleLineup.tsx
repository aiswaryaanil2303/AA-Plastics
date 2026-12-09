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
              onSelect={setSelectedBottle}
            />
          ))}
        </div>
      )}

      {/* Bottle Technical Spec Modal */}
      {selectedBottle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="bottle-modal-title"
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedBottle(null)}
        >
          <div
            className="bg-white border border-pgp-border rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-pgp-border bg-pgp-soft">
              <div className="flex items-center gap-2 text-xs font-mono text-pgp-muted">
                <span className="text-pgp-orange font-medium">
                  {selectedBottle.categoryLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>Specification Sheet</span>
              </div>
              <button
                type="button"
                aria-label="Close specification sheet"
                onClick={() => setSelectedBottle(null)}
                className="w-8 h-8 rounded-full border border-pgp-border bg-white flex items-center justify-center text-pgp-ink hover:border-pgp-ink transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                <div className="sm:col-span-5 h-44 rounded-xl bg-pgp-soft border border-pgp-border p-3 flex items-center justify-center">
                  <ResilientImage
                    src={selectedBottle.img}
                    alt={selectedBottle.alt}
                    fallbackLabel={selectedBottle.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="sm:col-span-7 flex flex-col gap-2">
                  <h3
                    id="bottle-modal-title"
                    className="font-serif font-semibold text-2xl text-pgp-ink"
                  >
                    {selectedBottle.name}
                  </h3>
                  <p className="text-sm text-pgp-muted leading-relaxed">
                    {selectedBottle.summary}
                  </p>
                </div>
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
                  onClick={() => setSelectedBottle(null)}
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
      )}
    </section>
  );
}
