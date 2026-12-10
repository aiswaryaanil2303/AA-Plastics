import { BRAND_INFO } from '../data/catalog';
import { BrandLogo } from './BrandLogo';

const QUICK_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="bg-pgp-darker text-stone-300 pt-16 pb-10">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <a
              href="#top"
              aria-label="A.A. Plastics Home"
              className="inline-flex items-center w-fit"
            >
              <BrandLogo variant="dark" />
            </a>
            <p className="text-sm text-stone-400 max-w-sm leading-relaxed">
              {BRAND_INFO.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-white">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2 text-sm text-stone-400">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-white">
              Contact
            </h3>
            <div className="flex flex-col gap-2 text-sm text-stone-400">
              <a
                href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                className="hover:text-white transition-colors tabular-nums"
              >
                Phone: {BRAND_INFO.phone}
              </a>
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="hover:text-white transition-colors"
              >
                Email: {BRAND_INFO.email}
              </a>
              <address className="not-italic leading-relaxed text-xs font-mono text-stone-400 pt-1">
                {BRAND_INFO.address}
              </address>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-stone-400">
          <div>&copy; {new Date().getFullYear()} AA Plastics. All rights reserved.</div>
          <div>{BRAND_INFO.designedBy}</div>
        </div>
      </div>
    </footer>
  );
}
