import storyAgenzia from '../assets/stock/story-agenzia.jpg';
import storyClienti from '../assets/stock/process-promozione.jpg';
import { Building2, Store, TrendingUp } from 'lucide-react';

const targets = [
  {
    title: 'Proprietari',
    description:
      'Valutazione, posizionamento, promozione, selezione degli interlocutori e tutela del valore dell’asset.',
    icon: Building2,
  },
  {
    title: 'Aziende e Brand',
    description:
      'Ricerca location, sviluppo della rete, rinegoziazione e supporto alle scelte immobiliari con impatto sul business.',
    icon: Store,
  },
  {
    title: 'Investitori',
    description:
      'Scouting, analisi dell’opportunità, gestione della trattativa e coordinamento della due diligence.',
    icon: TrendingUp,
  },
];

export function StorySection() {
  return (
    <div className="w-full bg-white flex flex-col gap-16 lg:gap-24 py-16 lg:py-24" id="chi-siamo">
      <div className="max-w-[1280px] mx-auto px-6 w-full flex flex-col gap-16 lg:gap-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          <div className="lg:col-span-6 flex flex-col justify-center text-left order-1">
            <h2 className="font-montserrat font-bold text-[30px] sm:text-[38px] lg:text-[44px] leading-[1.15] text-[#031c42] mb-6">
              Josas è l’agenzia di riferimento per il settore immobiliare commerciale
            </h2>
            <div className="flex flex-col gap-4 font-montserrat text-[15px] sm:text-[16px] leading-[1.7] text-[#44474e]">
              <p>
                Da più di 20 anni JOSAS affianca proprietà, brand e investitori nel valorizzare, individuare e negoziare spazi commerciali con un approccio strategico e su misura.
              </p>
              <p>
                Portare sul mercato un immobile commerciale non significa pubblicare un annuncio e attendere, ma intercettare l’interlocutore giusto: il brand, il conduttore affidabile o l’investitore davvero in linea con il bene. Per questo ogni incarico parte da un’analisi accurata dell’immobile e del suo contesto, da cui nascono il corretto posizionamento di prezzo e una strategia su misura.
              </p>
              <p>
                L’obiettivo è sempre lo stesso: il miglior risultato possibile per la proprietà, concreto e misurabile, riducendo i tempi di vendita e tutelando il valore dell’immobile in ogni fase, dalla valutazione alla firma.
              </p>
            </div>
          </div>
          <div className="lg:col-span-6 order-2">
            <div className="w-full h-[300px] sm:h-[380px] lg:h-[440px] rounded-[16px] overflow-hidden shadow-md">
              <img
                src={storyAgenzia}
                alt="Interno di centro commerciale con vetrine e negozi"
                className="w-full h-full object-cover object-center block hover:scale-[1.02] transition-transform duration-500"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start" id="a-chi-ci-rivolgiamo">
          <div className="lg:col-span-6 flex flex-col justify-center text-left order-1 lg:order-2">
            <h2 className="font-montserrat font-bold text-[30px] sm:text-[38px] lg:text-[44px] leading-[1.15] text-[#031c42] mb-4">
              A chi ci rivolgiamo
            </h2>
            <p className="font-montserrat text-[15px] sm:text-[16px] leading-[1.65] text-[#44474e] mb-6">
              Dalla proprietà alla domanda, allineiamo interessi e obiettivi. JOSAS offre soluzioni dedicate e personalizzate a:
            </p>

            <div className="flex flex-col gap-3.5 mb-6">
              {targets.map((target) => {
                const Icon = target.icon;
                return (
                  <div
                    key={target.title}
                    className="bg-[#031c42] rounded-[12px] p-5 sm:p-6 flex items-start gap-4 shadow-md"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#A8834C] text-white flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-montserrat font-bold text-[16px] sm:text-[17px] text-white mb-1">
                        {target.title}
                      </h4>
                      <p className="font-montserrat text-[14px] sm:text-[15px] leading-[1.55] text-white/90">
                        {target.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="font-montserrat text-[14px] sm:text-[15px] leading-[1.65] text-[#44474e]">
              Il team JOSAS supporta i clienti nella gestione di tutte le attività decisive: valutazione, posizionamento, marketing dell’immobile, selezione dei potenziali interlocutori e conduzione delle trattative. Un Sistema pensato per dare metodo, chiarezza e risultati.
            </p>
          </div>
          <div className="lg:col-span-6 order-2 lg:order-1 lg:sticky lg:top-28">
            <div className="w-full h-[300px] sm:h-[380px] lg:h-[520px] rounded-[16px] overflow-hidden shadow-md">
              <img
                src={storyClienti}
                alt="Vetrina di negozio commerciale su high street"
                className="w-full h-full object-cover object-[center_20%] block hover:scale-[1.02] transition-transform duration-500"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
