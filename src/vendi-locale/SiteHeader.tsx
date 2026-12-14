import { useEffect, useState } from 'react';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { JosasLogo } from '../components/JosasLogo';
import { navItems, searchHref } from './siteNav';

const itemClass = 'font-montserrat text-[14px] font-medium text-[#1d3258] hover:text-[#A8834C] whitespace-nowrap';

export function SiteHeader({ onOpenForm }: { onOpenForm: () => void }) {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    if (!open && !mobile) return;
    const close = () => {
      setOpen(null);
      setMobile(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    const onClick = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest('header')) close();
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('click', onClick);
    };
  }, [open, mobile]);

  const openForm = () => {
    setOpen(null);
    setMobile(false);
    onOpenForm();
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white border-b border-black/10">
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 h-[72px] flex items-center justify-between gap-4">
        <a href="#top" aria-label="Josas Immobiliare" className="shrink-0">
          <JosasLogo variant="blue" className="h-8" />
        </a>

        <nav className="hidden min-[1240px]:flex items-center gap-5 2xl:gap-8" aria-label="Menu principale">
          {navItems.map((item) =>
            item.links ? (
              <div key={item.label} className="relative">
                <button
                  type="button"
                  aria-expanded={open === item.label}
                  onClick={() => setOpen(open === item.label ? null : item.label)}
                  className={`${itemClass} flex items-center gap-1.5 cursor-pointer`}
                >
                  {item.label}
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open === item.label ? 'rotate-180' : ''}`} />
                </button>
                {open === item.label && (
                  <div className="absolute left-1/2 top-[calc(100%+24px)] -translate-x-1/2 w-64 bg-white rounded-xl shadow-[0_18px_50px_rgba(3,28,66,0.16)] border border-black/5 py-2">
                    {item.links.map((link) => (
                      <a key={link.label} href={link.href} className={`${itemClass} block px-4 py-2.5 hover:bg-[#f6f5f2]`}>
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <a key={item.label} href={item.href} className={itemClass}>
                {item.label}
              </a>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={searchHref}
            aria-label="Cerca"
            className="hidden sm:flex w-11 h-11 items-center justify-center rounded-full border border-black/15 text-[#1d3258]"
          >
            <Search className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={openForm}
            className="jsi-btn hidden sm:inline-flex !min-h-[44px] whitespace-nowrap bg-[#1d3258] hover:bg-[#152238] text-white"
          >
            Valuta il tuo immobile
          </button>
          <button
            type="button"
            className="min-[1240px]:hidden w-11 h-11 flex items-center justify-center text-[#1d3258] cursor-pointer"
            aria-label={mobile ? 'Chiudi menu' : 'Apri menu'}
            aria-expanded={mobile}
            onClick={() => setMobile((value) => !value)}
          >
            {mobile ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobile && (
        <div className="min-[1240px]:hidden bg-white border-t border-black/5 max-h-[calc(100svh-72px)] overflow-y-auto no-scrollbar px-5 py-3">
          {navItems.map((item) =>
            item.links ? (
              <details key={item.label} className="border-b border-black/5">
                <summary className={`${itemClass} flex justify-between py-3 cursor-pointer list-none`}>
                  {item.label}
                  <ChevronDown className="w-4 h-4" />
                </summary>
                {item.links.map((link) => (
                  <a key={link.label} href={link.href} className={`${itemClass} block py-2 pl-3`}>
                    {link.label}
                  </a>
                ))}
              </details>
            ) : (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobile(false)}
                className={`${itemClass} block py-3 border-b border-black/5`}
              >
                {item.label}
              </a>
            ),
          )}
          <button type="button" onClick={openForm} className="jsi-btn w-full my-3 bg-[#1d3258] text-white">
            Valuta il tuo immobile
          </button>
        </div>
      )}
    </header>
  );
}
