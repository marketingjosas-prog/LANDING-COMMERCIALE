import { useEffect, useState, type MouseEvent } from 'react';
import { JosasLogo } from './JosasLogo';

interface HeaderProps {
  onCtaClick: () => void;
}

export function Header({ onCtaClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-sm border-b border-black/5 shadow-[0_8px_24px_rgba(3,28,66,0.06)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="w-full max-w-full min-w-0 px-4 sm:px-8 md:px-12 h-[4.25rem] sm:h-20 flex justify-between items-center gap-2 sm:gap-4">
        <a
          href="#top"
          onClick={scrollToTop}
          className={`flex items-center shrink-0 min-w-0 focus:outline-none focus-visible:ring-2 rounded-md py-1 ${
            scrolled ? 'focus-visible:ring-[#031c42]/20' : 'focus-visible:ring-white/40'
          }`}
          aria-label="Josas Immobiliare, torna all'inizio"
        >
          <JosasLogo variant={scrolled ? 'blue' : 'white'} className="h-7 sm:h-8 md:h-10 max-w-[120px] sm:max-w-none" />
        </a>

        <button
          type="button"
          onClick={onCtaClick}
          className="shrink-0 bg-[#1D3258] hover:bg-[#162848] text-white font-montserrat font-semibold text-[12px] sm:text-sm md:text-[15px] px-3 sm:px-6 py-2 sm:py-2.5 md:py-3 rounded transition-all duration-200 shadow-sm hover:shadow active:scale-[0.98] cursor-pointer whitespace-nowrap"
        >
          Richiedi consulenza
        </button>
      </div>
    </header>
  );
}
