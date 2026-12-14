import { type ReactNode } from 'react';
import { CarouselControls } from './CarouselControls';
import { useInfiniteCarousel } from '../hooks/useInfiniteCarousel';
import imgValutazione from '../assets/stock/process-valutazione.jpg';
import imgPrezzo from '../assets/stock/process-prezzo.jpg';
import imgValorizzazione from '../assets/stock/process-valorizzazione.jpg';
import imgContatti from '../assets/stock/process-contatti.jpg';
import imgFirma from '../assets/stock/process-firma.jpg';

interface ProcessSectionProps {
  onCtaClick: () => void;
}

interface StepItem {
  id: string;
  title: string;
  description: string;
  imgSrc: string;
  icon: ReactNode;
}

export function ProcessSection({ onCtaClick }: ProcessSectionProps) {
  const steps: StepItem[] = [
    {
      id: 'analisi-cliente',
      title: 'Analisi del cliente',
      description:
        'Partiamo dagli obiettivi, dalle esigenze di business e dalle caratteristiche dell’asset per definire priorità, tempi e strategia dell’incarico.',
      imgSrc: imgValutazione,
      icon: (
        <svg className="w-12 h-12 text-white" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="24" cy="16" r="7" />
          <path d="M10 40C10 32.3 16.3 26 24 26C31.7 26 38 32.3 38 40" />
          <path d="M34 14H42M38 10V18" stroke="#ffffff" strokeWidth="1.8" />
        </svg>
      ),
    },
    {
      id: 'analisi-mercato',
      title: 'Analisi di mercato e flussi',
      description:
        'Studiamo mercato, domanda, benchmark e bacini d’utenza per valutare il posizionamento dell’asset, individuare le opportunità e ridurre i rischi.',
      imgSrc: imgPrezzo,
      icon: (
        <svg className="w-12 h-12 text-white" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 40H42" />
          <path d="M8 32L18 22L28 28L40 12" />
          <path d="M30 12H40V22" />
          <circle cx="18" cy="22" r="2.5" fill="#ffffff" stroke="none" />
          <circle cx="28" cy="28" r="2.5" fill="#ffffff" stroke="none" />
          <circle cx="40" cy="12" r="2.5" fill="#ffffff" stroke="none" />
        </svg>
      ),
    },
    {
      id: 'strategia-ricerca',
      title: 'Strategia e ricerca',
      description:
        'Definiamo la strategia di valorizzazione e di ricerca, attivando scouting, database proprietari, networking e canali selezionati in funzione dell’obiettivo.',
      imgSrc: imgValorizzazione,
      icon: (
        <svg className="w-12 h-12 text-white" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="20" cy="20" r="10" />
          <path d="M28 28L40 40" strokeWidth="2.2" />
          <path d="M16 20H24M20 16V24" stroke="#ffffff" strokeWidth="1.8" />
        </svg>
      ),
    },
    {
      id: 'trattativa-verifica',
      title: 'Trattativa e verifica',
      description:
        'Selezioniamo le migliori opportunità e accompagniamo il cliente nelle fasi di valutazione, negoziazione e nelle verifiche tecniche e documentali.',
      imgSrc: imgContatti,
      icon: (
        <svg className="w-12 h-12 text-white" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8H32C34.2 8 36 9.8 36 12V18C36 20.2 34.2 22 32 22H27L24 25L21 22H16C13.8 22 12 20.2 12 18V12C12 9.8 13.8 8 16 8Z" />
          <path d="M24 12V18M21 15H27" stroke="#ffffff" strokeWidth="1.8" />
          <circle cx="24" cy="30" r="4" stroke="#ffffff" strokeWidth="1.8" />
          <path d="M16 42C16 38 19.5 36 24 36C28.5 36 32 38 32 42" stroke="#ffffff" strokeWidth="1.8" />
        </svg>
      ),
    },
    {
      id: 'closing-followup',
      title: 'Closing e follow-up',
      description:
        'Coordiniamo le parti fino alla contrattualizzazione e presidiamo tutte le fasi necessarie alla conclusione dell’operazione e al successivo follow-up.',
      imgSrc: imgFirma,
      icon: (
        <svg className="w-12 h-12 text-white" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 8C10 6.89543 10.8954 6 12 6H30L38 14V40C38 41.1046 37.1046 42 36 42H12C10.8954 42 10 41.1046 10 40V8Z" />
          <path d="M30 6V14H38" />
          <path d="M16 22H32" stroke="#ffffff" strokeWidth="1.8" />
          <path d="M16 28H28" stroke="#ffffff" strokeWidth="1.8" />
          <path d="M16 34L20 37L32 32" stroke="#ffffff" strokeWidth="1.8" />
        </svg>
      ),
    },
  ];

  const totalSteps = steps.length;
  const slides = [...steps, ...steps, ...steps];
  const {
    currentIndex,
    isTransitioning,
    isDesktop,
    handlePrev,
    handleNext,
    handleDotClick,
    handleTransitionEnd,
    onTouchStart,
    onTouchMove,
    onTouchEnd,
    activeOriginalIndex,
  } = useInfiniteCarousel({ total: totalSteps });

  return (
    <section className="py-[60px] lg:py-[100px] bg-white overflow-hidden" id="come-lavoriamo">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
          <div className="lg:col-span-5 flex flex-col justify-center text-left w-full min-w-0">
            <h2 className="w-full font-['Montserrat'] font-bold text-[30px] sm:text-[38px] lg:text-[44px] leading-[1.18] text-[#031c42] mb-5 tracking-tight">
              Il nostro approccio:<br className="hidden sm:inline" /> un metodo per creare valore
            </h2>
            <p className="w-full font-['Montserrat'] text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.65] text-[#44474e] mb-8 font-normal">
              Un modello consulenziale in cinque fasi, costruito su competenza, riservatezza e visione strategica: dallo studio degli obiettivi del cliente fino al closing e al follow-up.
            </p>
            <div className="w-full">
              <button
                id="btn-process-valutazione"
                onClick={onCtaClick}
                className="bg-[#A8834C] hover:bg-[#8f7040] active:scale-[0.98] text-white font-['Montserrat'] font-bold text-[14px] tracking-[0.05em] uppercase py-3.5 px-8 rounded-[4px] shadow-sm transition-all cursor-pointer inline-flex items-center justify-center text-center w-full sm:w-auto"
              >
                RICHIEDI UNA CONSULENZA
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col w-full min-w-0">
            <div
              className="relative w-full overflow-hidden"
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
            >
              <div
                className={`flex ${isTransitioning ? 'transition-transform duration-500 ease-out' : ''}`}
                style={{
                  transform: `translateX(-${currentIndex * (isDesktop ? 50 : 100)}%)`,
                }}
                onTransitionEnd={handleTransitionEnd}
              >
                {slides.map((step, idx) => (
                  <div
                    key={`${step.id}-${idx}`}
                    className="w-full lg:w-1/2 flex-shrink-0 px-2.5 sm:px-3"
                  >
                    <div className="bg-[#1c3258] rounded-[16px] overflow-hidden shadow-lg flex flex-col h-[460px] sm:h-[480px] w-full border border-[#1c3258]">
                      <div className="h-[220px] sm:h-[230px] px-5 sm:px-7 pt-5 pb-4 sm:pt-6 sm:pb-5 flex flex-col items-center text-center justify-center flex-shrink-0">
                        <div className="h-11 w-11 mb-2.5 flex items-center justify-center shrink-0">
                          {step.icon}
                        </div>
                        <h3 className="font-['Montserrat'] font-bold text-[19px] sm:text-[21px] text-white mb-2 tracking-tight leading-[1.2] min-h-[2.4em] flex items-center justify-center">
                          {step.title}
                        </h3>
                        <p className="font-['Montserrat'] text-[13px] sm:text-[13.5px] leading-[1.5] text-white/90 font-normal max-w-[320px] mx-auto">
                          {step.description}
                        </p>
                      </div>

                      <div className="h-[240px] sm:h-[250px] w-full overflow-hidden relative flex-shrink-0 bg-slate-800">
                        <img
                          src={step.imgSrc}
                          alt={step.title}
                          className="w-full h-full object-cover object-center block"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <CarouselControls
              total={totalSteps}
              activeIndex={activeOriginalIndex}
              onDot={handleDotClick}
              onPrev={handlePrev}
              onNext={handleNext}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
