import { Building2, ChevronDown, Gem, Landmark, Layers, ShoppingCart, Store, TrendingUp, Utensils, Warehouse } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PrivacyModal } from '../components/PrivacyModal';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';
import { VendiLocaleForm } from './VendiLocaleForm';
import { LeadModal } from './LeadModal';

const asset = (file: string) => `${import.meta.env.BASE_URL}vendi-locale/${file}`;

const stats = [
  { value: '+850M €', label: 'Operazioni gestite' },
  { value: '+300', label: 'Brand affiancati' },
  { value: '120 gg', label: 'Per chiudere, in media' },
  { value: '13', label: 'Paesi presidiati' },
];

const brandLogos = [
  ['logo-acqua-e-sapone.webp', 'Acqua & Sapone'],
  ['logo-aesop.webp', 'Aēsop'],
  ['logo-ale-hop.webp', 'Ale-Hop'],
  ['logo-alice-pizza.webp', 'Alice Pizza'],
  ['logo-antica-enoteca-roma.webp', "L'Antica Enoteca"],
  ['logo-artknit-studios.webp', 'Artkit Studios'],
  ['logo-bottega-verde.webp', 'Bottega Verde'],
  ['logo-caffarel.webp', 'Caffarel'],
  ['logo-jimmy-fairly.webp', 'Jimmy Fairly'],
  ['logo-miin-korean-cosmetics.webp', 'MiiN Korean Cosmetics'],
  ['logo-natural-shoes.webp', 'Natural Shoes'],
  ['logo-naturasi.webp', 'NaturaSì'],
  ['logo-nishane.webp', 'Nishane'],
  ['logo-noga.webp', 'Noga'],
  ['logo-perdormire.webp', 'Perdormire'],
  ['logo-petstore-conad.webp', 'PetStore Conad'],
  ['logo-satur.webp', 'Satur'],
  ['logo-windtre.webp', 'WindTre'],
] as const;

const focusItems = [
  { icon: Store, label: 'Negozi su strada' },
  { icon: Warehouse, label: 'Grandi superfici' },
  { icon: ShoppingCart, label: 'Formato GDO' },
  { icon: Building2, label: 'Interi edifici' },
];

const retailIntro =
  'Catene e brand commerciali cercano posizioni precise, in base a passaggio, visibilità e bacino d’utenza. Conosciamo le loro esigenze, e sappiamo a chi proporre il tuo locale.';

const retailLines = [
  { icon: Utensils, title: 'Food', text: 'Ristoranti, bar e catene di ristorazione, alla ricerca di passaggio e di spazi per la cucina.' },
  { icon: ShoppingCart, title: 'GDO', text: 'Supermercati e grandi superfici, che cercano accessi, parcheggi e bacino d’utenza.' },
  { icon: Gem, title: 'Luxury', text: 'Brand di fascia alta, che vogliono vetrine e vie di prestigio.' },
  { icon: Store, title: 'Mass market', text: 'Catene ad alto passaggio, che puntano su visibilità e flusso pedonale.' },
];

const capitalIntro =
  'Investitori, banche e fondi valutano l’immobile commerciale come strumento di investimento, guardando soprattutto a canoni, contratti e flussi di cassa. Noi presentiamo il tuo immobile con i dati che servono a una valutazione solida.';

const capitalLines = [
  { icon: Landmark, title: 'Investitori', text: 'Fondi, banche e privati che cercano una rendita sicura.' },
  { icon: Building2, title: 'Asset', text: 'Immobili a reddito, portafogli e interi edifici.' },
  { icon: TrendingUp, title: 'Rendimento', text: 'Analizziamo canoni, contratti e flussi di cassa per mostrare il rendimento reale dell’immobile.' },
  { icon: Layers, title: 'Dismissione', text: 'Gestiamo la vendita con riservatezza, fino alla chiusura dell’operazione.' },
];

const steps = [
  { title: 'Ascolto', text: 'Partiamo dai tuoi obiettivi: tempi, priorità e risultato che vuoi ottenere dalla vendita del tuo immobile commerciale.' },
  { title: 'Analisi', text: 'Studiamo mercato, zona, domanda e flussi di cassa dell’immobile per fissare un prezzo realistico.' },
  { title: 'Strategia', text: 'Definiamo il piano di vendita e proponiamo l’immobile ai nostri investitori e brand, scegliendo i contatti più adatti.' },
  { title: 'Affiancamento', text: 'Seguiamo la trattativa e le verifiche documentali, passo dopo passo, fino alla chiusura dell’operazione.' },
];

const faqs = [
  {
    q: 'Come funziona la prima consulenza?',
    a: 'Compili il modulo e un consulente dedicato ti ricontatta in tempi rapidi. Nel primo confronto analizziamo il tuo immobile commerciale, i tuoi obiettivi e le reali tempistiche del progetto.',
  },
  {
    q: 'Quanto vale il mio immobile?',
    a: 'Lo stimiamo su dati reali: flussi di cassa generati, canoni, vendite comparabili, passaggio e domanda della zona.',
  },
  {
    q: 'Chi decide il prezzo?',
    a: 'Ti indichiamo il valore di mercato e la strategia di posizionamento più adatta: un prezzo troppo basso fa perdere valore, uno troppo alto allunga i tempi di vendita.',
  },
  {
    q: 'In quanto tempo si vende?',
    a: 'In Josas siamo in grado di venere il tuo immobile in 120 giorni. I tempi dipendono dal prezzo, dalla completezza dei documenti e dalla domanda per quel tipo di immobile e quella zona.',
  },
  {
    q: 'A chi proponete il mio immobile?',
    a: 'A investitori, imprese e brand selezionati in base alle caratteristiche dell’immobile, anche tra gli oltre 300 che già affianchiamo in Italia e all’estero.',
  },
  {
    q: 'La vendita resta riservata?',
    a: 'Sì. Usiamo accordi di riservatezza e proponiamo l’immobile solo a operatori selezionati, anche in modalità off-market.',
  },
  {
    q: 'Vendete anche l’attività?',
    a: 'Ti affianchiamo anche nella cessione dell’attività, che comprende licenze, avviamento e attrezzature, coordinando le due operazioni.',
  },
  {
    q: 'Quali documenti servono?',
    a: 'Servono i documenti catastali e urbanistici, l’agibilità, le certificazioni degli impianti e i contratti di locazione in corso.',
  },
];

function SectorBoard() {
  const [active, setActive] = useState<'retail' | 'capital'>('retail');
  const lines = active === 'retail' ? retailLines : capitalLines;

  return (
    <div className="mt-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {([
          ['retail', 'Retail', 'Food, GDO, luxury e mass market'],
          ['capital', 'Capital Market', 'Immobili a reddito, portafogli e interi edifici'],
        ] as const).map(([id, title, note]) => {
          const selected = active === id;
          return (
            <button
              key={id}
              type="button"
              aria-expanded={selected}
              onClick={() => setActive(id)}
              className={`text-left rounded-[24px] border px-6 py-6 cursor-pointer transition-colors ${
                selected
                  ? 'bg-[#152238] border-[#152238] text-white'
                  : 'bg-white border-[#031c42]/10 text-[#031c42] hover:border-[#A8834C]'
              }`}
            >
              <h3 className="jsi-h3">{title}</h3>
              <p className={`jsi-body mt-2 ${selected ? 'text-white/75' : 'text-[#44474e]'}`}>{note}</p>
            </button>
          );
        })}
      </div>
      <div className="mt-4 rounded-[24px] bg-[#f7f6f3] p-6 sm:p-8">
        <p className="jsi-body text-[#44474e] max-w-3xl mb-6">
          {active === 'capital' ? capitalIntro : retailIntro}
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {lines.map((line) => (
            <li key={line.title} className="flex gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#152238]">
                <line.icon className="w-5 h-5" aria-hidden />
              </span>
              <span>
                <span className="block font-montserrat font-semibold text-[15px] text-[#031c42]">{line.title}</span>
                <span className="block jsi-body text-[#44474e] mt-1">{line.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function SaleFaq({ q, a }: { q: string; a: string }) {
  return (
    <details className="group border-b border-white/15">
      <summary className="flex items-center justify-between gap-4 cursor-pointer py-5 font-montserrat font-semibold text-[15px] leading-snug text-white list-none [&::-webkit-details-marker]:hidden">
        <span>{q}</span>
        <ChevronDown className="w-5 h-5 shrink-0 text-[#C4A574] transition-transform duration-300 group-open:rotate-180" />
      </summary>
      <p className="jsi-body pb-5 text-white/75">{a}</p>
    </details>
  );
}

function Check({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <li className={`flex items-start gap-2.5 jsi-body ${light ? 'text-white' : 'text-[#3d4654]'}`}>
      <span className={`mt-0.5 ${light ? 'text-[#C4A574]' : 'text-[#A8834C]'}`} aria-hidden>✓</span>
      <span>{children}</span>
    </li>
  );
}

export function VendiLocalePage() {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const openForm = () => setFormOpen(true);

  useEffect(() => {
    document.title = 'Vendi il tuo immobile commerciale | Josas Immobiliare';
  }, []);

  return (
    <>
    <div id="top" className="bg-white text-[#1a1c1c]" inert={formOpen}>
      <SiteHeader onOpenForm={openForm} />

      <section className="relative overflow-hidden bg-[#152238] pt-[88px] pb-10 lg:pb-14">
        <img
          src={asset('hero-galleria.jpg')}
          alt="Galleria commerciale con vetrine e passaggio pedonale"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(10,22,46,0.88)_0%,rgba(10,22,46,0.62)_46%,rgba(10,22,46,0.32)_100%)]" />

        <div className="relative z-10 jsi-wrap pt-8 lg:pt-12 pb-2">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div className="lg:col-span-7 text-white">
              <div className="flex items-center gap-3">
                <span className="w-8 h-px bg-[#C4A574]" />
                <p className="jsi-eyebrow !text-[#C4A574]">Per proprietari di immobili commerciali</p>
              </div>
              <h1 className="jsi-h1 mt-4">
                Vendi o affitta il tuo locale commerciale.
              </h1>
              <p className="jsi-lead text-white/90">
                <strong className="font-semibold text-white">Valutiamo il tuo immobile commerciale</strong>, analizzandone le potenzialità in base al posizionamento e ai flussi di cassa che genera. Proponiamo il tuo locale ad acquirenti selezionati, affiancandoti in ogni fase fino alla chiusura dell’operazione.
              </p>
              <div className="mt-7 grid grid-cols-2 gap-3">
                {stats.map((stat) => (
                  <div
                    key={stat.value}
                    className="rounded-[18px] border border-white/45 bg-white/[0.08] backdrop-blur-md px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]"
                  >
                    <p className="font-display font-bold text-[34px] sm:text-[42px] leading-none text-[#C4A574]">{stat.value}</p>
                    <p className="font-montserrat text-[13px] leading-snug text-white/90 mt-2">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <VendiLocaleForm onOpenPrivacyModal={() => setPrivacyOpen(true)} />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white pt-14 lg:pt-16 pb-10 lg:pb-14" aria-label="I brand che hanno scelto Josas">
        <div className="jsi-wrap">
          <p className="jsi-eyebrow !text-[#5c6672] text-center">
            I brand che hanno scelto Josas
          </p>
        </div>
        <div className="relative mt-8 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent z-10" />
          <div className="animate-marquee items-center gap-12 sm:gap-16">
            {[...brandLogos, ...brandLogos].map(([file, name], index) => (
              <div key={`${file}-${index}`} className="flex items-center justify-center h-[72px] w-[144px] shrink-0">
                <img
                  src={asset(`brand/${file}`)}
                  alt={index < brandLogos.length ? name : ''}
                  className="max-h-full max-w-full object-contain grayscale opacity-60"
                  draggable={false}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="h-2.5 bg-[#1d3258]" aria-hidden />

      <section id="settori" className="jsi-sec bg-white">
        <div className="jsi-wrap">
          <p className="jsi-eyebrow">Specializzazioni e settori</p>
          <h2 className="jsi-h2 text-[#031c42] max-w-3xl">
            Un team dedicato per ogni tipo di operazione.
          </h2>
          <p className="jsi-lead text-[#44474e]">
            Siamo specializzati nella vendita delle mura di locali commerciali, grandi superfici e locali GDO, e quando serve ti affianchiamo anche nella cessione dell’attività. Un team dedicato segue ogni operazione, con le competenze giuste per ciascun tipo di immobile.
          </p>
          <ul className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {focusItems.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex flex-col items-center text-center gap-4 rounded-[24px] border border-[#031c42]/10 bg-white px-4 py-7"
              >
                <Icon className="h-9 w-9 text-[#152238]" strokeWidth={1.6} aria-hidden />
                <span className="font-montserrat font-semibold text-[15px] leading-snug text-[#031c42]">{label}</span>
              </li>
            ))}
          </ul>
          <SectorBoard />
        </div>
      </section>

      <section id="servizi" className="jsi-sec bg-[#f3f1ec]">
        <div className="jsi-wrap">
          <p className="jsi-eyebrow">
            Servizi per chi vende
          </p>
          <h2 className="jsi-h2 text-[#031c42] max-w-4xl">
            Dalla stima alla chiusura dell’operazione, un unico interlocutore.
          </h2>
          <p className="jsi-lead text-[#44474e]">
            Per vendere bene un immobile commerciale servono due cose: un prezzo corretto e l’acquirente giusto. Seguiamo entrambe le fasi con un unico interlocutore, dalla prima stima alla firma.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-10">
            <article className="bg-white rounded-[24px] p-6 sm:p-8 flex flex-col items-start">
              <h3 className="jsi-h3 text-[#031c42]">Valutazione e posizionamento</h3>
              <p className="jsi-body text-[#44474e] mt-4">
                Stimiamo il valore del tuo immobile commerciale partendo dai dati analizzati. Flussi di cassa, canoni, vendite comparabili e domanda reale della zona.
              </p>
              <ul className="mt-6 mb-8 flex flex-col gap-3">
                <Check>Studio dei flussi di cassa e dei canoni</Check>
                <Check>Confronto con vendite comparabili</Check>
                <Check>Analisi di posizione e passaggio</Check>
              </ul>
              <button
                type="button"
                onClick={openForm}
                className="jsi-btn mt-auto bg-[#152238] hover:bg-[#0e1a2e] text-white"
              >
                Richiedi una consulenza
              </button>
            </article>
            <article className="bg-white rounded-[24px] p-6 sm:p-8 flex flex-col items-start">
              <h3 className="jsi-h3 text-[#031c42]">Ricerca dell’acquirente e trattativa</h3>
              <p className="jsi-body text-[#44474e] mt-4">
                Proponiamo il tuo immobile a investitori, imprese e brand selezionati, scegliendo solo chi è realmente interessato.
              </p>
              <ul className="mt-6 mb-8 flex flex-col gap-3">
                <Check>Solo acquirenti realmente interessati</Check>
                <Check>Network di investitori, imprese e brand</Check>
                <Check>Trattativa e contratti gestiti da noi</Check>
              </ul>
              <button
                type="button"
                onClick={openForm}
                className="jsi-btn mt-auto bg-[#152238] hover:bg-[#0e1a2e] text-white"
              >
                Richiedi una consulenza
              </button>
            </article>
          </div>
        </div>
      </section>

      <section id="metodo" className="jsi-sec jsi-method text-white">
        <div className="jsi-wrap relative">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <p className="jsi-eyebrow">Il metodo Josas</p>
              <h2 className="jsi-h2 max-w-[620px]">Un approccio strutturato in 4 fasi: dall’analisi al closing.</h2>
            </div>
          </div>
          <ol className="jsi-phases">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className={`jsi-phase ${activeStep === index ? 'is-active' : ''}`}
                tabIndex={0}
                onMouseEnter={() => setActiveStep(index)}
                onFocus={() => setActiveStep(index)}
                onClick={() => setActiveStep(index)}
              >
                <span className="jsi-phase-num">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="faq" className="jsi-sec bg-[#0c1730] text-white">
        <div className="jsi-wrap">
          <p className="jsi-eyebrow !text-[#C4A574]">Domande frequenti</p>
          <h2 className="jsi-h2 max-w-3xl">
            Le domande che ci fanno più spesso.
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 mt-8">
            {faqs.map((item) => (
              <SaleFaq key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        </div>
      </section>

      <section id="contatto" className="jsi-sec bg-[#f3f2ef]">
        <div className="jsi-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <p className="jsi-eyebrow">Parliamone</p>
              <h2 className="jsi-h2 text-[#031c42] max-w-xl">La prossima scelta sul tuo immobile commerciale, facciamola insieme.</h2>
              <ul className="mt-8 flex flex-col gap-3">
                <Check>Primo confronto gratuito e riservato</Check>
                <Check>Valutazione basata su flussi di cassa e dati di mercato</Check>
                <Check>Un consulente dedicato fino alla chiusura dell’operazione</Check>
              </ul>
            </div>
            <div className="lg:col-span-5">
              <VendiLocaleForm
                idPrefix="fine-"
                showIntro={false}
                tone="light"
                onOpenPrivacyModal={() => setPrivacyOpen(true)}
              />
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
    <LeadModal
      isOpen={formOpen}
      onClose={() => setFormOpen(false)}
      onOpenPrivacyModal={() => setPrivacyOpen(true)}
      escapeDisabled={privacyOpen}
    />
    <PrivacyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </>
  );
}
