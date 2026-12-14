import { CarouselControls } from './CarouselControls';
import { useInfiniteCarousel } from '../hooks/useInfiniteCarousel';
import mariaTeresa from '../assets/agenti/maria-teresa-dacunzo.png';
import seanLadkani from '../assets/agenti/sean-ladkani.webp';
import joshuaSasson from '../assets/agenti/joshua-sasson.webp';
import cesareDiporto from '../assets/agenti/cesare-diporto.webp';
import giorgioGasponi from '../assets/agenti/giorgio-gasponi.webp';
import davidNahum from '../assets/agenti/david-nahum.webp';

const consultants = [
  {
    name: 'MARIA TERESA\nD’ACUNZO',
    specialty: 'in retail e location di brand',
    imgSrc: mariaTeresa,
  },
  {
    name: 'SEAN\nLADKANI',
    specialty: 'in retail e trattative commerciali',
    imgSrc: seanLadkani,
  },
  {
    name: 'JOSHUA\nSASSON',
    specialty: 'in retail e sviluppo location',
    imgSrc: joshuaSasson,
  },
  {
    name: 'CESARE\nDIPORTO',
    specialty: 'in retail e immobili a reddito',
    imgSrc: cesareDiporto,
  },
  {
    name: 'GIORGIO\nGASPONI',
    specialty: 'in retail e immobili commerciali',
    imgSrc: giorgioGasponi,
  },
  {
    name: 'DAVID\nNAHUM',
    specialty: 'in retail e network di brand',
    imgSrc: davidNahum,
  },
];

export function ConsultantsSection() {
  const slides = [...consultants, ...consultants, ...consultants];
  const {
    currentIndex,
    isTransitioning,
    handlePrev,
    handleNext,
    handleDotClick,
    handleTransitionEnd,
    onTouchStart,
    onTouchMove,
    onTouchEnd,
    activeOriginalIndex,
  } = useInfiniteCarousel({ total: consultants.length });

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white" id="consulenti">
      <div className="max-w-[1240px] mx-auto px-6 sm:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="font-['Montserrat'] font-bold text-[32px] sm:text-[40px] lg:text-[46px] leading-[1.18] text-[#031c42]">
            I Consulenti Josas<br />per l’immobiliare commerciale
          </h2>
        </div>

        <div
          className="relative w-full overflow-hidden rounded-[16px] shadow-lg select-none h-[540px] sm:h-[560px] md:h-[500px] lg:h-[560px]"
          style={{
            background:
              'linear-gradient(98deg, #D8BC8A 0%, #C4A06A 28%, #A8834C 62%, #5C4726 100%)',
          }}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div
            className={`relative z-10 w-full h-full flex ${isTransitioning ? 'transition-transform duration-500 ease-out' : ''}`}
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            onTransitionEnd={handleTransitionEnd}
          >
            {slides.map((agent, idx) => (
              <article
                key={`${agent.imgSrc}-${idx}`}
                className="w-full min-w-full h-full shrink-0 relative flex flex-col md:block"
              >
                <div className="relative z-20 shrink-0 px-8 sm:px-12 md:px-16 lg:pl-20 lg:pr-8 pt-5 sm:pt-7 md:pt-12 pb-2 md:pb-12 md:absolute md:inset-y-0 md:left-0 md:w-[56%] lg:w-[54%] md:flex md:flex-col md:justify-between">
                  <h3 className="font-['Montserrat'] font-extrabold text-[32px] sm:text-[40px] lg:text-[50px] leading-[1.05] tracking-tight text-white uppercase whitespace-pre-line">
                    {agent.name}
                  </h3>

                  <p className="mt-2.5 md:mt-0 font-['Montserrat'] text-[17px] sm:text-[22px] lg:text-[26px] leading-[1.3] text-[#031c42] font-normal">
                    Agente <strong className="font-extrabold">JOSAS</strong> specializzato<br className="hidden sm:block" />{' '}
                    {agent.specialty}
                  </p>

                  <p className="mt-2 md:mt-0 font-['Montserrat'] text-[17px] sm:text-[20px] lg:text-[24px] leading-[1.2] text-[#031c42]">
                    <strong className="font-extrabold">Retail Dept.</strong>
                  </p>
                </div>

                <div className="relative z-10 flex-1 min-h-0 md:absolute md:inset-y-0 md:right-0 md:w-[46%] lg:w-[48%] flex items-end justify-center md:justify-end pointer-events-none pr-1 md:pr-4">
                  <img
                    src={agent.imgSrc}
                    alt={agent.name.replace('\n', ' ')}
                    className="h-[100%] sm:h-[100%] md:h-[90%] w-auto max-w-full max-h-full object-contain object-bottom"
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                </div>
              </article>
            ))}
          </div>
        </div>

        <CarouselControls
          total={consultants.length}
          activeIndex={activeOriginalIndex}
          onDot={handleDotClick}
          onPrev={handlePrev}
          onNext={handleNext}
          dotLabel={(idx) => `Vai al consulente ${idx + 1}`}
          prevLabel="Precedente consulente"
          nextLabel="Prossimo consulente"
        />
      </div>
    </section>
  );
}
