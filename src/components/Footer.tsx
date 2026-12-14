import { JosasLogo } from './JosasLogo';
import { Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0b1728] text-white pt-16 pb-12 relative" id="contatti">
      <div className="max-w-[1240px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start mb-14">
          <div className="md:col-span-5 flex items-center">
            <JosasLogo variant="white" className="h-10 sm:h-12" />
          </div>

          <div className="md:col-span-7 flex flex-col text-left">
            <h4 className="font-montserrat font-bold text-[18px] sm:text-[20px] text-white mb-5">
              Contatti Agenzia
            </h4>
            <div className="flex flex-col gap-3.5 font-montserrat text-[15px] sm:text-[16px] text-white/95">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[#A8834C] flex-shrink-0" />
                <span>Via della Fontanella di Borghese, 35 — 00186 Roma</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#A8834C] flex-shrink-0" />
                <a href="tel:+390683778299" className="hover:text-[#A8834C] transition-colors">
                  +39 06 83778299
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#A8834C] flex-shrink-0" />
                <a href="mailto:info@josasimmobiliare.com" className="hover:text-[#A8834C] transition-colors">
                  info@josasimmobiliare.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="relative border-t border-[#1e2f47] mb-8">
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Torna in alto"
            className="absolute -top-7 right-0 text-[#A8834C] hover:text-[#c4a472] transition-colors p-1 cursor-pointer flex items-center justify-center focus:outline-none"
          >
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18" />
            </svg>
          </button>
        </div>

        <div className="flex flex-col items-center justify-center text-center gap-3">
          <p className="font-montserrat text-[14px] text-[#7e8fa6]">
            © {new Date().getFullYear()} Josas Immobiliare srl. P.IVA 12314171005. Tutti i diritti riservati
          </p>
          <div className="flex items-center justify-center gap-10 font-montserrat text-[14px] text-[#7e8fa6]">
            <a
              href="https://www.iubenda.com/privacy-policy/27936706"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#A8834C] transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="https://www.iubenda.com/privacy-policy/27936706/cookie-policy"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#A8834C] transition-colors"
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
