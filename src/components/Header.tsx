import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

const NAV_ITEMS = [
  { id: 'top', label: 'Home', href: '#top' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'products', label: 'Products', href: '#products' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('top');

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const offsets = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        return { id: item.id, top: el.getBoundingClientRect().top };
      });

      const current = offsets
        .filter((o) => o.top <= 160)
        .sort((a, b) => b.top - a.top)[0];
      if (current) {
        setActiveSection(current.id);
      } else {
        setActiveSection('top');
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      id="pgp-header"
      className={`sticky top-0 z-40 transition-all duration-300 rounded-b-2xl ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_8px_28px_-10px_rgba(22,21,20,0.16)] border-b border-pgp-border'
          : 'bg-white shadow-[0_6px_24px_-8px_rgba(0,0,0,0.25)]'
      }`}
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="h-20 md:h-24 flex items-center justify-between gap-8">
          <a
            href="#top"
            aria-label="A.A. Plastics Home"
            className="flex items-center shrink-0 transition-transform duration-300 hover:scale-[1.02]"
          >
            <BrandLogo variant="light" />
          </a>

          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-8 xl:gap-12 text-base font-medium text-pgp-ink"
          >
            {NAV_ITEMS.map((item) => {
              const isCurrent = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`pgp-nav-link whitespace-nowrap shrink-0 transition-colors ${
                    isCurrent
                      ? 'text-pgp-orange font-medium'
                      : 'hover:text-pgp-orange'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-pgp-dark text-white text-[13px] font-semibold uppercase tracking-wider hover:bg-pgp-orange transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
            <button
              type="button"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
              aria-controls="pgp-mobile-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-pgp-border text-pgp-ink hover:border-pgp-ink transition-colors"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="pgp-mobile-drawer"
          className="lg:hidden border-t border-pgp-border bg-white px-4 py-4 rounded-b-2xl"
        >
          <nav aria-label="Mobile Primary" className="flex flex-col gap-1 text-base font-medium">
            {NAV_ITEMS.map((item) => {
              const isCurrent = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={handleNavClick}
                  className={`px-3 py-2.5 rounded-lg transition-colors ${
                    isCurrent
                      ? 'bg-[#9C2327]/10 text-pgp-orange font-semibold'
                      : 'text-pgp-ink hover:bg-pgp-soft'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={handleNavClick}
              className="px-3 py-2.5 rounded-lg text-pgp-ink hover:bg-pgp-soft transition-colors"
            >
              Contact
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
