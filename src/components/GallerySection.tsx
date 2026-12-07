import { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedItem: GalleryItem | null =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  const handlePrev = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  };

  const handleNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length);
  };

  return (
    <section
      id="gallery"
      className="bg-pgp-soft py-20 border-b border-pgp-border"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-pgp-orange">
              Facility &amp; Tooling Gallery
            </span>
            <h2 className="font-serif font-normal text-3xl sm:text-4xl text-pgp-ink mt-1">
              Inside A.A. Plastics
            </h2>
          </div>
          <p className="text-sm text-pgp-muted max-w-md leading-relaxed">
            A closer look at our stretch blow-molding bays, CNC cavity tooling, and inline quality
            testing in Attingal.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group text-left bg-white border border-pgp-border rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:shadow-[0_20px_40px_-16px_rgba(22,21,20,0.14)] cursor-pointer"
            >
              <div className="h-56 w-full overflow-hidden bg-pgp-dark">
                <ResilientImage
                  src={item.img}
                  alt={item.alt}
                  fallbackLabel={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5 flex flex-col gap-1.5">
                <h3 className="font-serif font-normal text-xl text-pgp-ink group-hover:text-pgp-orange transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-pgp-muted leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Preview */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="bg-pgp-darker border border-white/15 rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <div className="font-mono text-xs text-stone-300">
                <span className="text-pgp-accent tabular-nums">
                  {String((selectedIndex ?? 0) + 1).padStart(2, '0')} /{' '}
                  {String(GALLERY_ITEMS.length).padStart(2, '0')}
                </span>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span id="gallery-lightbox-title">{selectedItem.title}</span>
              </div>
              <button
                type="button"
                aria-label="Close gallery preview"
                onClick={() => setSelectedIndex(null)}
                className="w-8 h-8 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-video bg-black">
              <ResilientImage
                src={selectedItem.img}
                alt={selectedItem.alt}
                fallbackLabel={selectedItem.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="px-5 py-4 flex items-center justify-between gap-4 border-t border-white/10">
              <p className="text-sm text-stone-300">{selectedItem.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={handlePrev}
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={handleNext}
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
