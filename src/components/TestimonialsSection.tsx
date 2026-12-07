import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/catalog';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => {
    setActiveIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const next = () => {
    setActiveIndex((i) => (i + 1) % TESTIMONIALS.length);
  };

  const visibleItems = [
    TESTIMONIALS[activeIndex % TESTIMONIALS.length],
    TESTIMONIALS[(activeIndex + 1) % TESTIMONIALS.length],
    TESTIMONIALS[(activeIndex + 2) % TESTIMONIALS.length],
  ];

  return (
    <section
      id="testimonials"
      className="bg-white py-20 border-b border-pgp-border"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-pgp-orange">
              Client Stories
            </span>
            <h2 className="font-serif font-normal text-3xl sm:text-5xl text-pgp-ink mt-1">
              What Our Clients Say
            </h2>
            <p className="text-sm sm:text-base text-pgp-muted mt-3 max-w-xl">
              Discover why leading brands trust A.A. Plastics for their packaging solutions.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous client testimonials"
              onClick={prev}
              className="w-10 h-10 rounded-full border border-pgp-border bg-white text-pgp-ink flex items-center justify-center hover:border-pgp-ink hover:text-pgp-orange transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <span className="font-mono text-xs text-pgp-muted tabular-nums min-w-12 text-center">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(TESTIMONIALS.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              aria-label="Next client testimonials"
              onClick={next}
              className="w-10 h-10 rounded-full border border-pgp-border bg-white text-pgp-ink flex items-center justify-center hover:border-pgp-ink hover:text-pgp-orange transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="bg-pgp-soft border border-pgp-border rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <blockquote className="font-serif text-lg sm:text-xl text-pgp-ink leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </blockquote>

              <div className="pt-4 border-t border-pgp-border flex flex-col gap-0.5">
                <div className="font-medium text-sm text-pgp-ink">{item.name}</div>
                <div className="font-mono text-xs text-pgp-muted">
                  {item.role}, {item.company}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
