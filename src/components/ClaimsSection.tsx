export function ClaimsSection() {
  const stats = [
    {
      value: '+841 M€',
      label: 'Operazioni gestite',
    },
    {
      value: '+550',
      label: 'Clienti',
    },
    {
      value: '120 gg',
      label: 'Tempo medio di closing',
    },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white" id="risultati">
      <div className="max-w-[1240px] mx-auto px-6 sm:px-8">
        <div className="text-center mb-10 sm:mb-14 max-w-3xl mx-auto">
          <p className="font-montserrat font-semibold text-[13px] sm:text-[14px] tracking-[0.12em] uppercase text-[#A8834C] mb-3">
            Real Estate per il tuo business
          </p>
          <h2 className="font-montserrat font-bold text-[30px] sm:text-[40px] lg:text-[46px] leading-[1.15] text-[#031c42] mb-5 tracking-tight">
            Solidità, relazioni e track record<br className="hidden sm:inline" /> nel Commercial Real Estate
          </h2>
          <p className="font-montserrat text-[15px] sm:text-[17px] leading-[1.7] text-[#44474e]">
            Nel Commercial Real Estate il valore nasce da posizione, destinazione d’uso e visione strategica. Con metodo, riservatezza e relazioni qualificate trasformiamo ogni operazione in un’opportunità concreta di crescita.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#031c42] rounded-[16px] shadow-md px-6 py-8 sm:py-10 text-center border-t-4 border-[#A8834C]"
            >
              <p className="font-montserrat font-extrabold text-[36px] sm:text-[40px] lg:text-[44px] leading-none text-white tracking-tight mb-3">
                {stat.value}
              </p>
              <p className="font-montserrat font-semibold text-[14px] sm:text-[15px] text-[#A8834C]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-10 sm:mt-12 text-center font-montserrat text-[15px] sm:text-[16px] leading-[1.6] text-[#031c42]/80 max-w-2xl mx-auto">
          Off-market solutions: selezione, valorizzazione, visibilità e discrezione — per proprietà, brand, aziende e investitori.
        </p>
      </div>
    </section>
  );
}
