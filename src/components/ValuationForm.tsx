import { useState, type ChangeEvent, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Loader2 } from 'lucide-react';
import type { ValuationFormData } from '../types';
import { submitToElementor } from '../lib/elementorForm';

interface ValuationFormProps {
  onOpenPrivacyModal: () => void;
}

const emptyForm: ValuationFormData = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  zona: '',
  tipologia: 'Negozio',
  obiettivo: 'Voglio vendere un immobile commerciale',
  privacyConsent: false,
};

const inputClass = (hasError: boolean) =>
  `w-full bg-white border ${
    hasError ? 'border-red-400 focus:border-red-500' : 'border-[#c5c6cf] focus:border-[#031c42]'
  } rounded-[6px] px-3 py-2 text-[14px] text-[#1a1c1c] focus:outline-none focus:ring-1 focus:ring-[#031c42] transition-all font-montserrat`;

export function ValuationForm({ onOpenPrivacyModal }: ValuationFormProps) {
  const [formData, setFormData] = useState<ValuationFormData>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof ValuationFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
      if (name === 'privacyConsent' && checked) {
        setErrors((prev) => ({ ...prev, privacyConsent: undefined }));
      }
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ValuationFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = () => {
    const next: Partial<Record<keyof ValuationFormData, string>> = {};
    if (!formData.firstName.trim()) next.firstName = 'Il nome è obbligatorio';
    if (!formData.lastName.trim()) next.lastName = 'Il cognome è obbligatorio';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      next.email = 'Inserisci un indirizzo email valido';
    }
    if (!formData.phone.trim() || !/^[\d\s+().-]{8,}$/.test(formData.phone.trim())) {
      next.phone = 'Inserisci un numero di telefono valido';
    }
    if (!formData.zona.trim()) next.zona = 'Indica la zona o l’indirizzo';
    if (!formData.privacyConsent) {
      next.privacyConsent = "È necessario accettare l'informativa sulla privacy";
    }
    setErrors(next);
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    const next = validate();
    const firstError = (
      ['firstName', 'lastName', 'email', 'phone', 'zona', 'privacyConsent'] as const
    ).find((key) => next[key]);
    if (firstError) {
      document.getElementById(firstError)?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      if (import.meta.env.DEV) {
        setSubmitError(
          'In anteprima locale il form non invia i lead. Funziona solo una volta pubblicata su soluzioni.josasimmobiliare.com.'
        );
        return;
      }
      const thankYouUrl = await submitToElementor(formData);
      window.location.assign(thankYouUrl);
    } catch {
      setSubmitError('Invio non riuscito. Riprova tra poco o scrivi a privacy@josasimmobiliare.com');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full" id="valutazione-form">
      <div className="bg-white rounded-t-lg p-4 sm:p-8 shadow-2xl text-[#1a1c1c]">
        <h3 className="font-montserrat font-bold text-[16px] sm:text-[18px] leading-[1.35] text-[#1D3258] mb-1">
          Richiedi ora la tua consulenza gratuita!
        </h3>
        <p className="font-montserrat text-[13px] sm:text-[14px] text-[#44474e] mb-5">
          Racconta il tuo progetto: un esperto Josas ti ricontatterà entro 24h.
        </p>

        <motion.form
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onSubmit={handleSubmit}
          className="flex flex-col gap-3"
          noValidate
        >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label htmlFor="firstName" className="font-montserrat text-[12px] font-semibold text-[#44474e]">
                    Nome <span className="text-[#A8834C]">*</span>
                  </label>
                  <input
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className={inputClass(Boolean(errors.firstName))}
                    required
                    type="text"
                    autoComplete="given-name"
                  />
                  {errors.firstName && <p className="text-red-500 text-xs">{errors.firstName}</p>}
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="lastName" className="font-montserrat text-[12px] font-semibold text-[#44474e]">
                    Cognome <span className="text-[#A8834C]">*</span>
                  </label>
                  <input
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className={inputClass(Boolean(errors.lastName))}
                    required
                    type="text"
                    autoComplete="family-name"
                  />
                  {errors.lastName && <p className="text-red-500 text-xs">{errors.lastName}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label htmlFor="email" className="font-montserrat text-[12px] font-semibold text-[#44474e]">
                    Email <span className="text-[#A8834C]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={inputClass(Boolean(errors.email))}
                    required
                    type="email"
                    autoComplete="email"
                  />
                  {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="phone" className="font-montserrat text-[12px] font-semibold text-[#44474e]">
                    Telefono <span className="text-[#A8834C]">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={inputClass(Boolean(errors.phone))}
                    required
                    type="tel"
                    autoComplete="tel"
                  />
                  {errors.phone && <p className="text-red-500 text-xs">{errors.phone}</p>}
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="zona" className="font-montserrat text-[12px] font-semibold text-[#44474e]">
                  Zona o indirizzo <span className="text-[#A8834C]">*</span>
                </label>
                <input
                  id="zona"
                  name="zona"
                  value={formData.zona}
                  onChange={handleChange}
                  className={inputClass(Boolean(errors.zona))}
                  type="text"
                  required
                />
                {errors.zona && <p className="text-red-500 text-xs">{errors.zona}</p>}
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="tipologia" className="font-montserrat text-[12px] font-semibold text-[#44474e]">
                  Tipologia
                </label>
                <div className="relative">
                  <select
                    id="tipologia"
                    name="tipologia"
                    value={formData.tipologia}
                    onChange={handleChange}
                    className={`${inputClass(false)} appearance-none cursor-pointer pr-10 py-2.5`}
                  >
                    <option value="Negozio">Negozio / Retail</option>
                    <option value="Showroom">Showroom</option>
                    <option value="Ristorazione">Ristorazione</option>
                    <option value="Logistica">Logistica / Industriale</option>
                    <option value="Shopping mall">Shopping mall</option>
                    <option value="Hospitality">Hospitality</option>
                    <option value="Altro">Altro</option>
                  </select>
                  <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#031c42]" />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="obiettivo" className="font-montserrat text-[12px] font-semibold text-[#44474e]">
                  Obiettivo
                </label>
                <div className="relative">
                  <select
                    id="obiettivo"
                    name="obiettivo"
                    value={formData.obiettivo}
                    onChange={handleChange}
                    className={`${inputClass(false)} appearance-none cursor-pointer pr-10 py-2.5`}
                  >
                    <option value="Voglio vendere un immobile commerciale">Voglio vendere un immobile commerciale</option>
                    <option value="Voglio acquistare un immobile commerciale">Voglio acquistare un immobile commerciale</option>
                    <option value="Voglio affittare un immobile commerciale">Voglio affittare un immobile commerciale</option>
                    <option value="Voglio acquistare un'attività commerciale">Voglio acquistare un'attività commerciale</option>
                    <option value="Voglio cedere la mia attività commerciale">Voglio cedere la mia attività commerciale</option>
                  </select>
                  <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#031c42]" />
                </div>
              </div>

              <div className="flex items-start gap-2 pt-1">
                <input
                  id="privacyConsent"
                  name="privacyConsent"
                  checked={formData.privacyConsent}
                  onChange={handleChange}
                  className="mt-1 w-4 h-4 rounded border-gray-300 text-[#A8834C] focus:ring-[#A8834C] cursor-pointer"
                  type="checkbox"
                />
                <span className="font-montserrat text-[11px] sm:text-[12px] leading-[1.4] text-[#44474e]">
                  Ho letto l'
                  <button
                    type="button"
                    onClick={onOpenPrivacyModal}
                    className="underline hover:text-[#031c42] cursor-pointer"
                  >
                    informativa privacy
                  </button>
                  . {errors.privacyConsent && <span className="text-red-500">{errors.privacyConsent}</span>}
                </span>
              </div>

              {submitError && (
                <p className="text-red-600 text-sm text-center" role="alert">
                  {submitError}
                </p>
              )}

              <button
                className="w-full bg-[#A8834C] hover:bg-[#8f7040] active:scale-[0.99] text-white font-montserrat font-bold text-[14px] tracking-[0.04em] uppercase py-3.5 rounded-[6px] transition-all shadow-md mt-2 cursor-pointer text-center disabled:opacity-75 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Invio in corso...
                  </>
                ) : (
                  'RICHIEDI UNA CONSULENZA'
                )}
              </button>
        </motion.form>
      </div>

      <div className="bg-[#1D3258] p-4 sm:px-8 rounded-b-lg text-center">
        <p className="font-montserrat text-[12px] sm:text-[13px] leading-[1.45] text-white font-normal">
          Un esperto Josas ti ricontatta entro 24h.
        </p>
      </div>
    </div>
  );
}
