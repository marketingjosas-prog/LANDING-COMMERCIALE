import { useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="privacy-modal-title"
        className="bg-white w-full max-w-2xl max-h-[85vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-[#f9f9f9]">
          <div className="flex items-center gap-2 text-[#031c42]">
            <ShieldCheck className="w-5 h-5" />
            <h3 id="privacy-modal-title" className="font-montserrat font-bold text-base md:text-lg text-[#031c42]">
              Informativa sul Trattamento dei Dati Personali
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 p-1.5 rounded-lg hover:bg-gray-200/60 transition-colors cursor-pointer"
            aria-label="Chiudi informativa"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4 font-montserrat text-sm text-[#44474e] leading-relaxed">
          <p className="font-medium text-[#1a1c1c]">
            Ai sensi dell'art. 13 del Regolamento UE 2016/679 (GDPR), Josas Immobiliare (Soluzioni Josas S.r.l., Via della Fontanella di Borghese 35, 00186 Roma) informa che i dati personali forniti mediante la compilazione del presente modulo saranno trattati con la massima riservatezza e conformità normativa.
          </p>

          <div>
            <h4 className="font-bold text-[#031c42] mb-1">1. Finalità del trattamento</h4>
            <p>
              I dati raccolti (nome, recapiti e informazioni sull'immobile o sull'attività) saranno utilizzati esclusivamente per fornire una consulenza riservata sull'immobiliare commerciale e ricontattare l'interessato.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-[#031c42] mb-1">2. Base giuridica</h4>
            <p>
              Il trattamento è necessario per l'esecuzione di misure precontrattuali adottate su richiesta dell'interessato (art. 6, par. 1, lett. b GDPR) e per il consenso prestato.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-[#031c42] mb-1">3. Modalità e Conservazione</h4>
            <p>
              I dati saranno trattati con strumenti digitali e manuali ad opera di personale autorizzato, e conservati per il tempo strettamente necessario alla gestione della richiesta e agli obblighi di legge.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-[#031c42] mb-1">4. Diritti dell'interessato</h4>
            <p>
              L'interessato può in ogni momento esercitare i diritti di accesso, rettifica, cancellazione, limitazione e opposizione al trattamento inviando una comunicazione a privacy@josasimmobiliare.com o tramite raccomandata alla sede legale in Roma.
            </p>
          </div>
        </div>

        <div className="px-6 py-3.5 border-t border-gray-100 bg-[#f9f9f9] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="bg-[#031c42] hover:bg-[#1c3258] text-white font-montserrat font-semibold text-sm px-6 py-2.5 rounded transition-colors cursor-pointer"
          >
            Ho compreso
          </button>
        </div>
      </div>
    </div>
  );
}
