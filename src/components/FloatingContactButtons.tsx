import { Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/catalog';

export function FloatingContactButtons() {
  const digits = BRAND_INFO.phone.replace(/\D/g, '');

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex flex-col items-center gap-3">
      <a
        href={`https://wa.me/${digits}?text=Hello%20A.A.%20Plastics%2C%20I%20would%20like%20to%20inquire%20about%20your%20bottles.`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title={`WhatsApp ${BRAND_INFO.phone}`}
        className="floating-zoom-btn w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white flex items-center justify-center shadow-[0_10px_28px_rgba(37,211,102,0.42)] ring-4 ring-white/80"
      >
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .1 5.37.1 11.96c0 2.11.55 4.17 1.6 5.98L0 24l6.23-1.63a11.93 11.93 0 0 0 5.83 1.49h.01c6.59 0 11.96-5.37 11.96-11.96 0-3.2-1.25-6.2-3.51-8.42zm-8.46 18.36h-.01a9.92 9.92 0 0 1-5.05-1.38l-.36-.22-3.7.97.99-3.61-.24-.37a9.9 9.9 0 0 1-1.52-5.27c0-5.48 4.46-9.94 9.95-9.94 2.66 0 5.15 1.04 7.03 2.92a9.88 9.88 0 0 1 2.91 7.03c0 5.49-4.46 9.94-9.95 9.94zm5.45-7.45c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
        </svg>
      </a>

      <a
        href={`tel:+${digits}`}
        aria-label="Call A.A. Plastics"
        title={`Call ${BRAND_INFO.phone}`}
        className="floating-zoom-btn floating-zoom-btn-delay w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-pgp-orange hover:bg-pgp-orange-dark text-white flex items-center justify-center shadow-[0_10px_28px_rgba(156,35,39,0.42)] ring-4 ring-white/80"
      >
        <Phone className="w-6 h-6" aria-hidden="true" />
      </a>
    </div>
  );
}
