import { SERVICES } from '../data/catalog';
import { AccordionGallery, type AccordionGalleryItem } from './AccordionGallery';

interface ServicesSectionProps {
  onSelectTopic: (topic: string) => void;
}

export function ServicesSection({ onSelectTopic }: ServicesSectionProps) {
  const handleLearnMore = (topic: string) => {
    onSelectTopic(topic);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const galleryItems: AccordionGalleryItem[] = SERVICES.map((service) => ({
    id: service.id,
    number: service.number,
    image: service.img,
    alt: service.alt,
    label: service.title,
    description: service.description,
    actionLabel: 'Learn More',
    onAction: () => handleLearnMore(service.inquiryTopic),
  }));

  return (
    <section
      id="services"
      className="bg-white py-20 border-b border-pgp-border"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-pgp-orange">
              Our Services
            </span>
            <h2 className="font-serif font-normal text-3xl sm:text-5xl text-pgp-ink mt-1">
              What We Offer
            </h2>
          </div>
          <p className="text-sm sm:text-base text-pgp-muted max-w-md leading-relaxed">
            Delivering innovation in plastic manufacturing with precision, speed, and
            sustainability for businesses of all sizes.
          </p>
        </div>

        <AccordionGallery
          items={galleryItems}
          defaultIndex={1}
          expandRatio={0.52}
          trigger="hover"
          overlayColor="#232222"
          grayscale
          showLabels
          duration={0.6}
          parallax={0.5}
          tilt={8}
          height={460}
          gap={10}
          radius={16}
        />
      </div>
    </section>
  );
}
