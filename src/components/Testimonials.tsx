import { Star } from 'lucide-react';

const reviews = [
  {
    text: `"Ho venduto con questa agenzia il mio immobile e sono stati precisissimi e serissimi nell'aiutarmi a raccogliere tutta la documentazione necessaria... Consigliatissimi!!"`,
    author: 'Ilaria Campagna',
  },
  {
    text: `"Agenzia Immobiliare seria ed affidabile. Sempre presente ed attenta ad ogni esigenza. Claudia, oltre alle qualità umane, è stata insostituibile. Consiglio vivamente questa agenzia."`,
    author: 'Valeria Fabriano',
  },
  {
    text: `"Ho venduto con loro come agenzia più immobili di vario tipo sia garage che abitazioni signorili... Umani, onesti e professionali. Consiglio questa agenzia a 4 mani."`,
    author: 'Maria Luisa',
  },
];

export function Testimonials() {
  return (
    <section className="py-[80px] bg-[#031c42] text-white" id="dicono-di-noi">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-montserrat font-bold text-[32px] sm:text-[38px] leading-[1.3] text-white mb-3">
            Dicono di noi
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <article
              key={review.author}
              className="bg-[#0a2656] p-7 rounded-xl shadow-md border border-white/10 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-[#f89b38] mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="font-montserrat text-[15px] leading-[1.6] text-white/90 mb-6 italic">{review.text}</p>
              </div>
              <p className="font-montserrat font-bold text-[14px] tracking-wide text-[#f89b38]">{review.author}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
