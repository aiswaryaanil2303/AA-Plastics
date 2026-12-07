import { ArrowRight } from 'lucide-react';
import { HERO_POSTER_SRC, WHY_CHOOSE_US } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <section id="about" className="bg-white border-b border-pgp-border">
      {/* Top 2-Column Split: About A.A. Plastics */}
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left: Two Decades of Excellence */}
          <div className="lg:col-span-6 flex flex-col justify-center gap-6">
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-pgp-orange" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-widest text-pgp-orange">
                About A.A. Plastics
              </span>
            </div>

            <h2 className="font-serif font-normal text-4xl sm:text-5xl text-pgp-ink leading-tight text-balance">
              Two Decades of Excellence
            </h2>

            <div className="flex flex-col gap-4 text-base text-pgp-muted leading-relaxed max-w-2xl">
              <p>
                Established in 2005, A.A. Plastics has been a trusted name in the plastic
                manufacturing industry for nearly two decades, delivering exceptional quality and
                innovative solutions to businesses worldwide.
              </p>
              <p>
                Our growth has been nothing short of phenomenal, driven by our commitment to
                precision engineering, sustainable practices, and customer satisfaction. We&apos;ve
                built lasting partnerships with leading brands across industries.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 py-4 border-y border-pgp-border max-w-lg">
              <div>
                <div className="font-serif text-3xl text-pgp-ink tabular-nums">15+</div>
                <div className="font-mono text-xs text-pgp-muted uppercase tracking-wider mt-1">
                  Years of Excellence
                </div>
              </div>
              <div>
                <div className="font-serif text-3xl text-pgp-ink tabular-nums">500+</div>
                <div className="font-mono text-xs text-pgp-muted uppercase tracking-wider mt-1">
                  Global Clients
                </div>
              </div>
            </div>

            <div className="pt-1">
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-pgp-dark text-white text-xs font-medium uppercase tracking-wider hover:bg-pgp-orange transition-colors whitespace-nowrap"
              >
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Factory Showcase Visual */}
          <div className="lg:col-span-6">
            <div className="h-full min-h-[360px] rounded-2xl overflow-hidden border border-pgp-border bg-pgp-dark">
              <ResilientImage
                src={HERO_POSTER_SRC}
                alt="A.A. Plastics automated PET blow molding facility in Attingal"
                fallbackLabel="A.A. Plastics Manufacturing Facility"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us — Excellence in Every Detail */}
      <div className="bg-pgp-soft border-t border-pgp-border py-16">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-pgp-orange">
                Why Choose Us
              </span>
              <h3 className="font-serif font-normal text-3xl sm:text-4xl text-pgp-ink mt-1">
                Excellence in Every Detail
              </h3>
            </div>
            <p className="text-sm text-pgp-muted max-w-md leading-relaxed">
              We go beyond plastic manufacturing — we deliver innovation, reliability, and value
              that drives your business forward.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHY_CHOOSE_US.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-pgp-border rounded-2xl p-6 flex flex-col gap-3"
              >
                <div className="font-mono text-xs text-pgp-muted">
                  <span className="text-pgp-orange font-medium">{item.number}</span>{' '}
                  <span>{item.kicker}</span>
                </div>
                <h4 className="font-serif font-normal text-2xl text-pgp-ink">
                  {item.title}
                </h4>
                <p className="text-sm text-pgp-muted leading-relaxed">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
