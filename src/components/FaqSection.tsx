import { ChevronDown } from 'lucide-react';
import { CarouselControls } from './CarouselControls';
import { useInfiniteCarousel } from '../hooks/useInfiniteCarousel';

const faqsLeft = [
  {
    q: 'Come funziona la consulenza Josas?',
    a: 'Compili il form indicando il tuo obiettivo (vendita, acquisto, locazione, ricerca spazi o cessione attività). Un consulente specializzato Josas analizzerà il tuo progetto e ti ricontatterà entro 24 ore per una consulenza personalizzata e senza impegno.',
  },
  {
    q: 'A chi si rivolge il vostro servizio?',
    a: 'Ci rivolgiamo a proprietari (valorizzazione e tutela dell’asset), ad aziende e brand (ricerca location e sviluppo rete) e a investitori (scouting, analisi opportunità e due diligence).',
  },
  {
    q: 'Quali tipologie di immobili trattate?',
    a: 'Siamo specializzati nel Commercial Real Estate su quattro aree: Retail, Capital Market, Corporate e Hospitality — dalla high street agli asset a reddito, dagli uffici alle strutture ricettive.',
  },
  {
    q: 'Operate solo a Roma o su tutto il territorio?',
    a: 'Josas ha un forte radicamento a Roma e una solida presenza operativa su tutto il territorio nazionale e su mercati esteri selezionati, grazie a una rete consolidata di brand, conduttori e investitori istituzionali.',
  },
  {
    q: 'Supportate anche brand in cerca di nuove location?',
    a: 'Certamente. Affianchiamo catene retail, brand e imprenditori nell’analisi delle migliori high street e vie commerciali, valutando footfall, target di clientela, sostenibilità dei canoni e contratti di locazione.',
  },
];

const faqsRight = [
  {
    q: 'Vi occupate anche di cessione di attività commerciali?',
    a: 'Sì. Gestiamo con la massima riservatezza la cessione di rami d’azienda, licenze e attività commerciali, valutando avviamento, posizione e prospettive reddituali per connetterti con acquirenti qualificati.',
  },
  {
    q: 'Come viene calcolato il valore di uno spazio commerciale?',
    a: 'Non utilizziamo stime approssimative: analizziamo flussi, comparabili reali di mercato, canoni sostenibili per il settore merceologico, rendimento (yield) e potenzialità di crescita dell’immobile.',
  },
  {
    q: 'Come garantite la riservatezza delle operazioni?',
    a: 'Trattiamo ogni operazione con protocolli rigorosi di riservatezza, accordi di non divulgazione (NDA) e marketing mirato off-market verso investitori e operatori pre-qualificati.',
  },
  {
    q: 'Quali verifiche e documenti sono necessari?',
    a: 'Supportiamo i clienti nell’analisi completa di documentazione catastale, urbanistica, agibilità, impiantistica e contratti di locazione in essere, prevenendo criticità prima della trattativa.',
  },
  {
    q: 'Come posso richiedere una consulenza?',
    a: 'Compila il form in questa pagina: un nostro esperto ti ricontatterà entro 24 ore. In alternativa puoi contattarci al +39 06 83778299 o via email a info@josasimmobiliare.com.',
  },
];

const faqGroups = [faqsLeft, faqsRight];

function FaqItem({ q, a }: { q: string; a: string }) {
  return (
    <details className="bg-white rounded-lg border border-[#c5c6cf]/30 group overflow-hidden shadow-sm">
      <summary className="flex items-center justify-between cursor-pointer min-h-[76px] px-5 sm:px-6 py-4 font-montserrat font-bold text-[15px] leading-[1.35] text-[#031c42] select-none hover:bg-gray-50/50 list-none [&::-webkit-details-marker]:hidden">
        <span className="pr-4">{q}</span>
        <ChevronDown className="w-5 h-5 text-[#031c42] transition-transform duration-300 group-open:rotate-180 flex-shrink-0" />
      </summary>
      <div className="px-5 sm:px-6 pb-5 font-montserrat text-[15px] leading-[1.6] text-[#44474e] border-t border-gray-100 pt-4">
        {a}
      </div>
    </details>
  );
}

export function FaqSection() {
  const slides = [...faqGroups, ...faqGroups, ...faqGroups];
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
  } = useInfiniteCarousel({ total: faqGroups.length, desktopMinWidth: 1024 });

  return (
    <section className="py-[80px] bg-[#eeeeee]" id="faq">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-montserrat font-semibold text-[32px] leading-[1.3] text-[#031c42] mb-1">FAQ</h2>
          <h3 className="font-montserrat font-semibold text-[22px] leading-[1.4] text-[#44474e] mb-3">
            Domande frequenti sull’immobiliare commerciale
          </h3>
          <p className="font-montserrat text-[15px] leading-[1.6] text-[#44474e] max-w-2xl mx-auto">
            Tutto quello che c’è da sapere per valorizzare, locare, acquisire o cedere uno spazio o un’attività commerciale con Josas.
          </p>
        </div>

        {/* Desktop: due colonne da 5 */}
        <div className="hidden lg:grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-3">
            {faqsLeft.map((faq) => (
              <FaqItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>
          <div className="flex flex-col gap-3">
            {faqsRight.map((faq) => (
              <FaqItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>

        {/* Mobile / tablet: carousel a scorrimento (5 FAQ per slide) */}
        <div className="lg:hidden">
          <div
            className="relative w-full overflow-hidden select-none"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            <div
              className={`flex ${isTransitioning ? 'transition-transform duration-500 ease-out' : ''}`}
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              onTransitionEnd={handleTransitionEnd}
            >
              {slides.map((group, idx) => (
                <div key={`faq-group-${idx}`} className="w-full min-w-full shrink-0 px-0.5">
                  <div className="flex flex-col gap-3">
                    {group.map((faq) => (
                      <FaqItem key={`${faq.q}-${idx}`} q={faq.q} a={faq.a} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <CarouselControls
            total={faqGroups.length}
            activeIndex={activeOriginalIndex}
            onDot={handleDotClick}
            onPrev={handlePrev}
            onNext={handleNext}
            dotLabel={(idx) => `Vai al gruppo di domande ${idx + 1}`}
            prevLabel="Precedente"
            nextLabel="Successivo"
          />
        </div>
      </div>
    </section>
  );
}
