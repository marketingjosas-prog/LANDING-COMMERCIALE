import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { VendiLocaleForm } from './VendiLocaleForm';

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenPrivacyModal: () => void;
  /** true quando sopra è aperta l'informativa: Esc deve chiudere solo quella */
  escapeDisabled: boolean;
}

export function LeadModal({ isOpen, onClose, onOpenPrivacyModal, escapeDisabled }: LeadModalProps) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    root.style.overflow = 'hidden';
    panel.current?.focus();
    return () => {
      root.style.overflow = '';
      // aspetta che la pagina torni attiva prima di ridare il focus al pulsante
      requestAnimationFrame(() => opener?.focus({ preventScroll: true }));
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || escapeDisabled) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, escapeDisabled, onClose]);

  // resta montato anche da chiuso, così i dati già scritti non si perdono
  return (
    <div
      className={`fixed inset-0 z-[100] overflow-y-auto no-scrollbar bg-[#0c1730]/45 backdrop-blur-md ${isOpen ? '' : 'hidden'}`}
    >
      <div
        className="min-h-full flex items-center justify-center p-3 sm:p-6"
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div
          ref={panel}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label="Richiedi una consulenza"
          className="relative w-full max-w-[460px] md:max-w-[880px] outline-none"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi"
            className="absolute right-4 top-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-[#f3f2ef] text-[#031c42] hover:bg-[#e8e6e0] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <VendiLocaleForm idPrefix="popup-" wide onOpenPrivacyModal={onOpenPrivacyModal} />
        </div>
      </div>
    </div>
  );
}
