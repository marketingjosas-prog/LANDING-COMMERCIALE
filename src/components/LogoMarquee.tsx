import { CLIENT_LOGOS } from '../data/clientLogos';

const logoModules = import.meta.glob('../assets/loghi/*.{webp,png}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

function logoSrc(file: string) {
  const entry = Object.entries(logoModules).find(([path]) => path.endsWith(`/${file}`));
  if (!entry) {
    throw new Error(`Logo mancante: ${file}`);
  }
  return entry[1];
}

const logos = CLIENT_LOGOS.map((logo) => ({
  ...logo,
  src: logoSrc(logo.file),
}));

export function LogoMarquee({ embedded = false }: { embedded?: boolean }) {
  const track = [...logos, ...logos];
  const fade = embedded ? 'from-[#152238]' : 'from-[#0b2144]';

  return (
    <section
      className={`logo-marquee overflow-hidden w-full max-w-full min-w-0 ${
        embedded ? 'bg-transparent py-8' : 'bg-[#0b2144] py-5 lg:py-[25px]'
      }`}
      aria-label="Brand e clienti Josas"
    >
      <div className="relative w-full max-w-full min-w-0 overflow-hidden flex items-center">
        <div className={`absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r ${fade} to-transparent z-10 pointer-events-none`} />
        <div className="animate-marquee flex items-center gap-14 sm:gap-24">
          {track.map((logo, idx) => (
            <div
              key={`${logo.file}-${idx}`}
              className="flex items-center justify-center flex-shrink-0 h-14 w-[140px] sm:h-16 sm:w-[180px]"
              title={logo.alt}
            >
              <img
                src={logo.src}
                alt={idx < logos.length ? logo.alt : ''}
                className={`h-full w-full object-contain ${
                  logo.forceLight ? 'brightness-0 invert opacity-90' : 'mix-blend-screen'
                }`}
                loading="lazy"
                draggable={false}
              />
            </div>
          ))}
        </div>
        <div className={`absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l ${fade} to-transparent z-10 pointer-events-none`} />
      </div>
    </section>
  );
}
