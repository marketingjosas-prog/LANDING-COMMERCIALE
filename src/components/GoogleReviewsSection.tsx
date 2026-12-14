import { Star } from 'lucide-react';
import { CarouselControls } from './CarouselControls';
import { useInfiniteCarousel } from '../hooks/useInfiniteCarousel';

const GOOGLE_REVIEWS_URL = 'https://share.google/PtsLVRmp58hjaD0To';

/**
 * Anteprime da profilo Google Josas (testi reali).
 * Esclusa Valentina Russo (attico/superattico = residenziale).
 * Nessuna data. Singole: 5 stelle. Scheda: 4,3 / 57.
 */
const reviews = [
  {
    author: 'veraluxury',
    rating: 5,
    text: 'Anna Claudia Settimi ha seguito varie trattative per la nostra società su Roma e Campania. Una garanzia per il fiuto negli affari, la preparazione tecnica e l’impegno che ci ha sempre dedicato come clienti. Unica!',
  },
  {
    author: 'Alessandro Gabsu',
    rating: 5,
    text: 'Professionali, attenti ai dettagli e supervonodcitori della materia immobiliare, insomma il top sul mercato. La Dottoressa Dalia Di Veroli, agente immobiliare facente parte dello staff é la punta di diamante della società, gentile, educata e molto disponibile nei confronti dei clienti, soprattutto quelli molto esigenti, come il sottoscritto. Felice di avervi conosciuto',
  },
  {
    author: 'claudia alessandro',
    rating: 5,
    text: 'Esperienza di eccellenza. Cortesia, garbo, professionalità, competenza, cura del cliente e attenzione sotto ogni profilo, mirabili qualità umane hanno contraddistinto il mio mandato a Josas immobiliare. Ho realizzato la vendita del mio immobile in tempi brevissimi e con ottimi risultati. Assolutamente consigliati!',
  },
  {
    author: 'Ilaria Campagna',
    rating: 5,
    text: 'Ho venduto con questa agenzia il mio immobile e sono stati precisissimi e serissimi nell’aiutarmi a raccogliere tutta la documentazione necessaria, dimostrando, di conseguenza, grande serietà anche nei confronti di chi acquistava. Dalia che mi ha seguito nella vendita è stata sempre super disponibile e preziosa in tutte le fasi. Team competente e umano. Consigliatissimi!!',
  },
  {
    author: 'Marcello Barba',
    rating: 5,
    text: 'Mi sono rivolto a questa Agenzia per vendere un immobile a Roma e non avrei potuto scegliere di meglio! Cortesi, professionali, disponibili e soprattutto chiari sin dall’inizio. Nessuna supervalutazione e risultato sperato ottenuto in tempi brevissimi. Si sono occupati di tutte le pratiche necessarie. Ottima esperienza!',
  },
  {
    author: 'Natascke De Pace',
    rating: 5,
    text: 'Professionalità, disponibilità e cordialità eccelsa. Ho avuto due esperienze con loro. Una relativa ad un acquisto di un immobile ed un’altra relativa ad una vendita. Entrambe le operazioni sono state positive: hanno individuato subito le caratteristiche dell’immobile e gli acquirenti, con una velocità unica. Consiglio questa agenzia.',
  },
] as const;

type Review = (typeof reviews)[number];

const reviewPairs: Review[][] = [];
for (let i = 0; i < reviews.length; i += 2) {
  reviewPairs.push(reviews.slice(i, i + 2) as Review[]);
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function GoogleMark({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function Stars({ count, size = 14 }: { count: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} su 5 stelle`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          style={{ width: size, height: size }}
          className={i < count ? 'text-[#F4B400] fill-[#F4B400]' : 'text-[#e2e4ea] fill-[#e2e4ea]'}
        />
      ))}
    </div>
  );
}

function ReviewCard({ review, compact = false }: { review: Review; compact?: boolean }) {
  return (
    <article
      className={`group relative flex h-full flex-col justify-between rounded-2xl bg-white shadow-[0_8px_24px_rgba(3,28,66,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(3,28,66,0.14)] ${
        compact
          ? 'gap-3 border border-[#031c42]/22 px-3 py-3.5 active:border-[#A8834C]'
          : 'gap-4 border border-[#031c42]/12 px-4 py-4 hover:border-[#A8834C] active:border-[#A8834C] sm:px-5 sm:py-5'
      }`}
    >
      {!compact && (
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[3px] rounded-t-2xl bg-gradient-to-r from-[#A8834C]/0 via-[#A8834C]/80 to-[#A8834C]/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-active:opacity-100" />
      )}

      <div>
        <div className={`flex items-center justify-between gap-1.5 ${compact ? 'mb-2' : 'mb-3'}`}>
          <Stars count={review.rating} size={compact ? 11 : 13} />
          <GoogleMark className={compact ? 'h-3.5 w-3.5 opacity-70' : 'h-4 w-4 opacity-70'} />
        </div>
        <p
          className={`font-montserrat leading-[1.55] text-[#2a2d33] ${
            compact
              ? 'text-[11px] line-clamp-6'
              : 'text-[12.5px] leading-[1.65] line-clamp-5 sm:text-[13.5px] sm:line-clamp-6'
          }`}
        >
          “{review.text}”
        </p>
      </div>

      <footer className={`flex items-center border-t border-[#031c42]/08 ${compact ? 'gap-2 pt-2.5' : 'gap-2.5 pt-3'}`}>
        <span
          className={`flex items-center justify-center rounded-full bg-[#031c42] font-montserrat font-bold text-white ring-2 ring-[#A8834C]/25 transition-shadow duration-300 group-hover:ring-[#A8834C]/55 ${
            compact ? 'h-7 w-7 text-[10px]' : 'h-8 w-8 text-[11px]'
          }`}
          aria-hidden
        >
          {initials(review.author)}
        </span>
        <div className="min-w-0">
          <p
            className={`truncate font-montserrat font-semibold text-[#031c42] ${
              compact ? 'text-[11px]' : 'text-[12.5px] sm:text-[13px]'
            }`}
          >
            {review.author}
          </p>
          <p className={`font-montserrat text-[#6b6f78] ${compact ? 'text-[9.5px]' : 'text-[10.5px] sm:text-[11px]'}`}>
            Recensione Google
          </p>
        </div>
      </footer>
    </article>
  );
}

export function GoogleReviewsSection() {
  const slides = [...reviewPairs, ...reviewPairs, ...reviewPairs];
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
  } = useInfiniteCarousel({ total: reviewPairs.length, desktopMinWidth: 1024 });

  return (
    <section className="relative overflow-hidden bg-[#f7f8fa] py-12 sm:py-16 lg:py-24" id="recensioni">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 70% 50% at 10% 0%, rgba(168,131,76,0.10), transparent 55%), radial-gradient(ellipse 60% 45% at 90% 100%, rgba(3,28,66,0.06), transparent 50%)',
        }}
      />

      <div className="relative mx-auto w-full min-w-0 max-w-[1120px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
          <div className="max-w-xl">
            <p className="mb-2 font-montserrat text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A8834C] sm:text-[13px]">
              Recensioni Google
            </p>
            <h2 className="font-montserrat text-[22px] font-bold leading-[1.2] tracking-tight text-[#031c42] sm:text-[32px] lg:text-[40px]">
              La fiducia di chi ha già scelto Josas
            </h2>
            <p className="mt-2.5 font-montserrat text-[13px] leading-[1.6] text-[#44474e] sm:mt-3 sm:text-[15px]">
              Valutazioni reali dei clienti sul profilo Google di Josas Immobiliare.
            </p>
          </div>

          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 self-start rounded-xl border border-[#031c42]/12 bg-white px-3.5 py-2.5 shadow-[0_6px_20px_rgba(3,28,66,0.07)] transition-all duration-300 hover:border-[#A8834C] hover:shadow-[0_12px_30px_rgba(3,28,66,0.12)] sm:px-4 sm:py-3"
          >
            <GoogleMark className="h-7 w-7 flex-shrink-0 sm:h-8 sm:w-8" />
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-1.5">
                <span className="font-montserrat text-[18px] font-extrabold leading-none text-[#031c42] sm:text-[20px]">
                  4,3
                </span>
                <Star className="h-3.5 w-3.5 fill-[#F4B400] text-[#F4B400] sm:h-4 sm:w-4" />
              </div>
              <span className="font-montserrat text-[11px] text-[#44474e] sm:text-[12px]">
                <span className="font-semibold text-[#031c42]">57</span> recensioni
                <span className="ml-1 text-[#A8834C] group-hover:underline">· Vedi tutte</span>
              </span>
            </div>
          </a>
        </div>

        {/* Desktop: griglia 3 colonne */}
        <div className="hidden gap-5 lg:grid lg:grid-cols-3">
          {reviews.map((review) => (
            <ReviewCard key={review.author} review={review} />
          ))}
        </div>

        {/* Mobile / tablet: swiper — 2 card affiancate per pagina */}
        <div className="lg:hidden">
          <div
            className="relative w-full min-w-0 select-none overflow-hidden"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            <div
              className={`flex ${isTransitioning ? 'transition-transform duration-500 ease-out' : ''}`}
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              onTransitionEnd={handleTransitionEnd}
            >
              {slides.map((pair, idx) => (
                <div key={`review-pair-${idx}`} className="w-full min-w-full shrink-0 px-0.5">
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                    {pair.map((review) => (
                      <ReviewCard key={`${review.author}-${idx}`} review={review} compact />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <CarouselControls
            total={reviewPairs.length}
            activeIndex={activeOriginalIndex}
            onDot={handleDotClick}
            onPrev={handlePrev}
            onNext={handleNext}
            dotLabel={(idx) => `Vai alle recensioni ${idx * 2 + 1}–${idx * 2 + 2}`}
            prevLabel="Recensioni precedenti"
            nextLabel="Recensioni successive"
          />
        </div>

        <div className="mt-7 text-center sm:mt-10">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border-b border-[#A8834C]/80 pb-0.5 font-montserrat text-[13px] font-semibold text-[#031c42] transition-opacity hover:opacity-70 sm:text-[14px]"
          >
            Leggi tutte le recensioni su Google
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
