import { ValuationForm } from './ValuationForm';
import immobiliareItLogo from '../assets/hero/immobiliare-it.svg';
import googleReviewsLogo from '../assets/hero/google-reviews.webp';
import confindustriaLogo from '../assets/hero/confindustria.svg';

const heroBg = `${import.meta.env.BASE_URL}hero/hero-bg.webp`;
const heroBgMobile = `${import.meta.env.BASE_URL}hero/hero-bg-mobile.webp`;

interface HeroProps {
  onOpenPrivacyModal: () => void;
}

function CheckItem({ children }: { children: string }) {
  return (
    <li className="flex items-start gap-2.5 sm:gap-3 text-[#1D3258] font-montserrat text-[13px] sm:text-[16px] font-bold min-w-0 w-full">
      <span className="mt-0.5 w-4 h-4 sm:w-6 sm:h-6 rounded-full bg-white border border-black/80 flex items-center justify-center flex-shrink-0 shadow-sm">
        <svg className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-black stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
        </svg>
      </span>
      <span className="min-w-0 flex-1 leading-snug break-words">{children}</span>
    </li>
  );
}

export function Hero({ onOpenPrivacyModal }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative w-full max-w-full min-w-0 overflow-hidden bg-[#1D3258] min-h-[100svh] pt-[6.5rem] sm:pt-28 lg:pt-32 pb-12 sm:pb-16 lg:pb-24"
    >
      <picture>
        <source media="(min-width: 1024px)" srcSet={heroBg} />
        <img
          src={heroBgMobile}
          alt="Vetrina di negozio commerciale — boutique e spazi retail"
          className="absolute inset-0 w-full h-full object-cover object-[center_35%] lg:object-[center_30%]"
          width={1800}
          height={1012}
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      <div
        className="absolute inset-0 pointer-events-none bg-[linear-gradient(180deg,rgba(18,12,8,0.62)_0%,rgba(18,12,8,0.40)_40%,rgba(18,12,8,0.28)_100%)] lg:bg-[linear-gradient(105deg,rgba(18,12,8,0.72)_0%,rgba(18,12,8,0.46)_36%,rgba(18,12,8,0.18)_62%,rgba(18,12,8,0.06)_100%)]"
      />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:pl-[5%] lg:pr-[5%] relative z-10 h-full w-full min-w-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 xl:gap-20 items-end min-w-0">
          <div className="lg:col-span-7 flex flex-col justify-end text-white gap-4 sm:gap-6 lg:gap-8 min-w-0">
            <h1 className="font-montserrat font-bold text-[26px] sm:text-[42px] lg:text-[48px] leading-[1.18] text-white tracking-tight text-center lg:text-left [text-shadow:0_2px_18px_rgba(0,0,0,0.35)]">
              Ogni asset commerciale ha un potenziale.<br className="hidden sm:inline" /> Noi lo trasformiamo in valore.
            </h1>

            <p className="font-montserrat font-semibold text-[14px] sm:text-[18px] lg:text-[19px] leading-[1.5] text-white/95 max-w-2xl text-center lg:text-left mx-auto lg:mx-0 [text-shadow:0_2px_14px_rgba(0,0,0,0.32)]">
              Da più di 20 anni affianchiamo brand, imprenditori e investitori con un approccio verticale e strategico sul mercato degli immobili a uso commerciale.
            </p>

            <ul
              className="satin-glass-card flex flex-col gap-2.5 sm:gap-3.5 items-start w-full min-w-0 max-w-full mx-auto lg:mx-0 rounded-2xl sm:rounded-3xl px-3.5 py-3 sm:px-6 sm:py-5"
            >
              <CheckItem>Consulenza strategica senza impegno</CheckItem>
              <CheckItem>Per proprietari, aziende, brand e investitori</CheckItem>
              <CheckItem>Dall&apos;analisi di mercato e flussi fino al closing</CheckItem>
            </ul>

            <div className="w-full min-w-0 max-w-full bg-[#1D3258] rounded-lg px-2 py-3 sm:p-8 overflow-hidden">
              <div className="grid grid-cols-3 items-center justify-items-center gap-1 sm:gap-4 min-w-0">
                <img
                  src={immobiliareItLogo}
                  alt="immobiliare.it"
                  className="h-6 sm:h-10 lg:h-11 w-auto max-w-full object-contain"
                  draggable={false}
                />
                <img
                  src={googleReviewsLogo}
                  alt="Google 4,3/5 su 57 recensioni"
                  className="h-10 sm:h-16 lg:h-[4.5rem] w-auto max-w-full object-contain mix-blend-screen"
                  draggable={false}
                />
                <img
                  src={confindustriaLogo}
                  alt="Confindustria Assoimmobiliare"
                  className="h-7 sm:h-11 lg:h-12 w-auto max-w-full object-contain"
                  draggable={false}
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 w-full min-w-0 scroll-mt-24">
            <ValuationForm onOpenPrivacyModal={onOpenPrivacyModal} />
          </div>
        </div>
      </div>
    </section>
  );
}
