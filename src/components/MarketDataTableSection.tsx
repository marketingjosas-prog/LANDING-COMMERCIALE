import type { LucideIcon } from 'lucide-react';
import { Building2, Hotel, ShoppingBag, Landmark } from 'lucide-react';

interface MarketDataTableSectionProps {
  onCtaClick: () => void;
}

/** Allineato a Company Profile 2026 — Specializzazioni */
const sectors: {
  name: string;
  focus: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    name: 'Retail',
    focus: 'High street, parchi commerciali, espansione punti vendita e rinegoziazioni.',
    description:
      'Location esclusive e immobili di pregio per brand e proprietà: dalla ricerca della location alla valorizzazione dell’investimento.',
    icon: ShoppingBag,
  },
  {
    name: 'Capital Market',
    focus: 'Acquisizione e dismissione di asset, immobili a reddito e interi edifici.',
    description:
      'Operazioni di investimento e dismissione per investitori istituzionali e privati: scouting, analisi dell’opportunità e accompagnamento fino al closing.',
    icon: Landmark,
  },
  {
    name: 'Corporate',
    focus: 'Uffici, sedi, spazi direzionali e immobili per attività terziarie.',
    description:
      'Soluzioni immobiliari per aziende in avvio o espansione: sedi e spazi direzionali coerenti con obiettivi, organizzazione e immagine.',
    icon: Building2,
  },
  {
    name: 'Hospitality',
    focus: 'Strutture ricettive, riconversioni e asset con vocazione turistica.',
    description:
      'Valorizzazione e intermediazione di strutture ricettive e asset hospitality, con lettura del potenziale turistico e commerciale.',
    icon: Hotel,
  },
];

export function MarketDataTableSection({ onCtaClick }: MarketDataTableSectionProps) {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#031c42] text-white" id="settori">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 w-full min-w-0">
        <div className="w-full text-center mb-10 sm:mb-14">
          <h2 className="w-full font-montserrat font-bold text-[26px] sm:text-[36px] lg:text-[42px] leading-[1.2] text-white mb-3 tracking-tight">
            Un unico metodo, competenze verticali
          </h2>
          <p className="w-full font-montserrat font-medium text-[14px] sm:text-[17px] text-[#A8834C] mb-4">
            Retail · Capital Market · Corporate · Hospitality
          </p>
          <p className="w-full max-w-3xl mx-auto font-montserrat text-[14px] sm:text-[16px] leading-[1.7] text-white/80">
            Specialisti nel Commercial Real Estate: gestiamo compravendite e locazioni e sviluppiamo strategie su misura per valorizzare asset, trovare location coerenti con gli obiettivi d’impresa e rendere più efficaci le operazioni immobiliari.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 lg:gap-5">
          {sectors.map((s) => {
            const Icon = s.icon;
            return (
              <article
                key={s.name}
                className="group flex flex-col gap-3 rounded-2xl border border-white/12 bg-white/[0.04] p-5 sm:p-6 transition-all duration-300 hover:border-[#A8834C]/70 hover:bg-white/[0.07]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#A8834C] text-white shadow-sm">
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </span>
                  <h3 className="font-montserrat font-bold text-[18px] sm:text-[20px] text-white tracking-tight">
                    {s.name}
                  </h3>
                </div>
                <p className="font-montserrat font-semibold text-[13px] sm:text-[14px] leading-[1.45] text-[#A8834C]">
                  {s.focus}
                </p>
                <p className="font-montserrat text-[13px] sm:text-[14px] leading-[1.6] text-white/80">
                  {s.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="text-center mt-10 sm:mt-12">
          <button
            type="button"
            onClick={onCtaClick}
            className="inline-block bg-[#A8834C] hover:bg-[#8f7040] text-white font-montserrat font-bold text-[13px] sm:text-[14px] tracking-[0.06em] uppercase py-3.5 px-8 sm:py-4 sm:px-10 rounded-[6px] transition-all shadow-md hover:shadow-lg cursor-pointer"
          >
            RICHIEDI UNA CONSULENZA
          </button>
        </div>
      </div>
    </section>
  );
}
