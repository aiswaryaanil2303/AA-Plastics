import { useEffect, useState, type FormEvent } from 'react';
import { Check, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/catalog';

interface ContactSectionProps {
  selectedTopic: string;
  onClearTopic: () => void;
}

export function ContactSection({ selectedTopic, onClearTopic }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [companyVolume, setCompanyVolume] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedTopic) {
      setCompanyVolume((prev) => {
        if (!prev || prev.startsWith('Inquiry:')) {
          return `Inquiry: ${selectedTopic}`;
        }
        return prev;
      });
      setSubmitted(false);
    }
  }, [selectedTopic]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const digitsOnly = trimmedPhone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your name so our sales desk can address you.');
      return;
    }
    if (digitsOnly.length < 7) {
      setErrorMsg('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setErrorMsg('');
    setSubmitted(true);
    setName('');
    setPhone('');
    setEmail('');
    setCompanyVolume('');
    onClearTopic();
  };

  return (
    <section
      id="contact"
      className="bg-pgp-soft py-20"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-6 flex flex-col gap-5">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-pgp-orange">
              Ready to Get Started?
            </span>
            <h2 className="font-serif font-normal text-3xl sm:text-5xl text-pgp-ink mt-1 text-balance">
              Let&apos;s Create Something Amazing Together
            </h2>
          </div>

          <p className="text-sm sm:text-base text-pgp-muted max-w-2xl leading-relaxed">
            Transform your packaging vision into reality with our precision engineering, expert
            consultation, and dedicated service. Join hundreds of satisfied clients who trust
            A.A. Plastics.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-pgp-border">
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-pgp-orange shrink-0 mt-1" aria-hidden="true" />
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-pgp-muted">
                  Call Us
                </div>
                <a
                  href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                  className="text-sm font-medium text-pgp-ink hover:text-pgp-orange transition-colors tabular-nums"
                >
                  {BRAND_INFO.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-pgp-orange shrink-0 mt-1" aria-hidden="true" />
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-pgp-muted">
                  Email Us
                </div>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="text-sm font-medium text-pgp-ink hover:text-pgp-orange transition-colors"
                >
                  {BRAND_INFO.email}
                </a>
              </div>
            </div>

            <div className="sm:col-span-2 flex items-start gap-3">
              <MapPin className="w-4 h-4 text-pgp-orange shrink-0 mt-1" aria-hidden="true" />
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-pgp-muted">
                  Visit Us
                </div>
                <address className="not-italic text-sm text-pgp-ink leading-relaxed">
                  {BRAND_INFO.address}
                </address>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-6 bg-white border border-pgp-border rounded-2xl p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <div className="sm:col-span-2 pb-1">
            <h3 className="font-serif text-2xl text-pgp-ink">Get Free Quote</h3>
          </div>

          <div>
            <label htmlFor="contact-name" className="sr-only">
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder="Your Name"
              className="w-full rounded-xl border border-pgp-border px-3.5 py-2.5 text-sm text-pgp-ink placeholder:text-pgp-muted/70 focus:border-pgp-orange focus:outline-none focus:ring-1 focus:ring-pgp-orange"
            />
          </div>

          <div>
            <label htmlFor="contact-phone" className="sr-only">
              Phone / WhatsApp
            </label>
            <input
              id="contact-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder="Phone / WhatsApp"
              className="w-full rounded-xl border border-pgp-border px-3.5 py-2.5 text-sm text-pgp-ink placeholder:text-pgp-muted/70 focus:border-pgp-orange focus:outline-none focus:ring-1 focus:ring-pgp-orange tabular-nums"
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="contact-email" className="sr-only">
              Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder="Email Address (Optional)"
              className="w-full rounded-xl border border-pgp-border px-3.5 py-2.5 text-sm text-pgp-ink placeholder:text-pgp-muted/70 focus:border-pgp-orange focus:outline-none focus:ring-1 focus:ring-pgp-orange"
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="contact-company" className="sr-only">
              Company &amp; Monthly Volume
            </label>
            <input
              id="contact-company"
              type="text"
              value={companyVolume}
              onChange={(e) => {
                setCompanyVolume(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder="Company, Bottle Type & Monthly Volume"
              className="w-full rounded-xl border border-pgp-border px-3.5 py-2.5 text-sm text-pgp-ink placeholder:text-pgp-muted/70 focus:border-pgp-orange focus:outline-none focus:ring-1 focus:ring-pgp-orange"
            />
          </div>

          {errorMsg && (
            <p
              role="alert"
              className="sm:col-span-2 font-mono text-xs text-red-700"
            >
              {errorMsg}
            </p>
          )}

          <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-1">
            <button
              type="submit"
              className="px-6 py-3 rounded-full bg-pgp-orange text-white text-xs font-medium uppercase tracking-wider hover:bg-pgp-orange-dark transition-colors cursor-pointer whitespace-nowrap"
            >
              Get Free Quote
            </button>

            {submitted && (
              <span
                role="status"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-pgp-orange"
              >
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Thank you. Our Attingal team will call you shortly.</span>
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
