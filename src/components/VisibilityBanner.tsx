import visibilitaBg from '../assets/stock/visibilita.jpg';

export function VisibilityBanner() {
  return (
    <section
      className="relative w-full overflow-hidden min-h-[240px] sm:min-h-[300px] lg:min-h-[340px] flex items-center justify-center py-14 sm:py-16"
      id="visibilita"
    >
      <img
        src={visibilitaBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-[#A8834C]/85 mix-blend-multiply" />
      <div className="absolute inset-0 bg-[#A8834C]/50" />

      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-6 flex items-center justify-center text-center">
        <h2 className="font-montserrat font-bold text-[32px] sm:text-[42px] lg:text-[50px] leading-[1.18] text-white tracking-tight drop-shadow-sm">
          La visibilità<br />
          che il tuo spazio commerciale merita
        </h2>
      </div>
    </section>
  );
}
