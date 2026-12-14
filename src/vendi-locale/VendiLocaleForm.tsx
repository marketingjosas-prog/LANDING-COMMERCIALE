import { useState, type ChangeEvent, type FormEvent } from 'react';
import { ChevronDown } from 'lucide-react';

const CARATTERISTICHE = [
  'Libero',
  'Locato',
  'Negozio su strada',
  'Grande superficie',
  'GDO',
  'Edificio intero',
] as const;

type Caratteristica = (typeof CARATTERISTICHE)[number];

type FormState = {
  address: string;
  surface: string;
  windows: string;
  floors: string;
  publicLand: string;
  impianti: Caratteristica[];
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  privacyConsent: boolean;
};

const emptyForm: FormState = {
  address: '',
  surface: '',
  windows: '',
  floors: '',
  publicLand: '',
  impianti: [],
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  privacyConsent: false,
};

const inputClass = (hasError: boolean) =>
  `w-full bg-white border ${
    hasError ? 'border-red-400 focus:border-red-500' : 'border-[#c5c6cf] focus:border-[#031c42]'
  } h-11 rounded-[8px] px-3 text-[16px] sm:text-[14px] text-[#1a1c1c] focus:outline-none focus:ring-1 focus:ring-[#031c42] transition-all font-montserrat`;

interface VendiLocaleFormProps {
  onOpenPrivacyModal: () => void;
  idPrefix?: string;
  showIntro?: boolean;
  tone?: 'hero' | 'light';
  /** Due colonne da tablet in su: usato nel popup, per non dover scorrere */
  wide?: boolean;
}

export function VendiLocaleForm({
  onOpenPrivacyModal,
  idPrefix = '',
  showIntro = true,
  tone = 'hero',
  wide = false,
}: VendiLocaleFormProps) {
  const fieldId = (name: string) => `${idPrefix}${name}`;
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [sent, setSent] = useState(false);

  const setField = (name: keyof FormState, value: string | boolean | Caratteristica[]) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox' && name === 'privacyConsent') {
      setField('privacyConsent', (e.target as HTMLInputElement).checked);
      return;
    }
    setField(name as keyof FormState, value);
  };

  const toggleImpianto = (item: Caratteristica) => {
    setForm((prev) => ({
      ...prev,
      impianti: prev.impianti.includes(item)
        ? prev.impianti.filter((value) => value !== item)
        : [...prev.impianti, item],
    }));
  };

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.address.trim() || !/\d/.test(form.address)) {
      next.address = 'Indica via e numero civico';
    }
    if (!form.surface.trim() || Number(form.surface) <= 0) {
      next.surface = 'Indica la superficie in mq';
    }
    if (form.windows.trim() && !(Number(form.windows) >= 0)) {
      next.windows = 'Indica il numero di vetrine';
    }
    if (!form.publicLand) next.publicLand = 'Seleziona un’opzione';
    if (!form.firstName.trim()) next.firstName = 'Il nome è obbligatorio';
    if (!form.lastName.trim()) next.lastName = 'Il cognome è obbligatorio';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Inserisci un’email valida';
    }
    if (!form.phone.trim() || !/^[\d\s+().-]{8,}$/.test(form.phone.trim())) {
      next.phone = 'Inserisci un numero di telefono valido';
    }
    if (!form.privacyConsent) next.privacyConsent = 'È necessario accettare l’informativa';
    setErrors(next);
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next = validate();
    const first = (
      ['address', 'surface', 'windows', 'publicLand', 'firstName', 'lastName', 'email', 'phone', 'privacyConsent'] as const
    ).find((key) => next[key]);
    if (first) {
      document.getElementById(fieldId(first))?.focus();
      return;
    }
    setSent(true);
  };

  const cardClass = `bg-white rounded-[24px] p-6 sm:p-8 text-[#1a1c1c] ${
    tone === 'light'
      ? 'shadow-[0_18px_50px_rgba(3,28,66,0.08)]'
      : 'shadow-[0_24px_60px_rgba(3,28,66,0.28)]'
  }`;

  if (sent) {
    return (
      <div id={fieldId('form')} className={`${cardClass} scroll-mt-28`}>
        <h3 className="jsi-h3 text-[#031c42]">
          Grazie! La tua richiesta è arrivata: ti ricontatteremo in tempi rapidi.
        </h3>
      </div>
    );
  }

  return (
      <div id={fieldId('form')} className={`${cardClass} scroll-mt-28`}>
      {showIntro && (
        <>
          <h2 className="jsi-h3 text-[#031c42]">Richiedi una consulenza</h2>
          <p className="font-montserrat text-[14px] leading-relaxed text-[#44474e] mt-2 mb-5">
            Descrivi l’immobile commerciale che vuoi vendere o affittare : un consulente dedicato ti ricontatterà in tempi rapidi.
          </p>
        </>
      )}

      <form
        onSubmit={handleSubmit}
        className={wide ? 'grid gap-x-8 gap-y-3.5 md:grid-cols-2 items-start' : 'flex flex-col gap-3.5'}
        noValidate
      >
        <fieldset className="flex flex-col gap-3">
          <legend className="font-montserrat text-[11px] font-bold tracking-[0.14em] uppercase text-[#A8834C] mb-1">
            L’immobile
          </legend>

          <div className="flex flex-col gap-1">
            <label htmlFor={fieldId('address')} className="font-montserrat text-[12px] font-semibold text-[#44474e]">
              Indirizzo e numero civico <span className="text-[#A8834C]">*</span>
            </label>
            <input
              id={fieldId('address')}
              name="address"
              value={form.address}
              onChange={handleChange}
              className={inputClass(Boolean(errors.address))}
              placeholder="Es. Via del Corso 120, Roma"
              autoComplete="street-address"
              required
            />
            {errors.address && <p className="text-red-500 text-xs">{errors.address}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label htmlFor={fieldId('surface')} className="font-montserrat text-[12px] font-semibold text-[#44474e]">
                Superficie (mq) <span className="text-[#A8834C]">*</span>
              </label>
              <input
                id={fieldId('surface')}
                name="surface"
                value={form.surface}
                onChange={handleChange}
                className={inputClass(Boolean(errors.surface))}
                inputMode="decimal"
                placeholder="Es. 80"
                required
              />
              {errors.surface && <p className="text-red-500 text-xs">{errors.surface}</p>}
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor={fieldId('windows')} className="font-montserrat text-[12px] font-semibold text-[#44474e]">
                Vetrine
              </label>
              <input
                id={fieldId('windows')}
                name="windows"
                value={form.windows}
                onChange={handleChange}
                className={inputClass(Boolean(errors.windows))}
                inputMode="numeric"
                placeholder="Es. 2"
              />
              {errors.windows && <p className="text-red-500 text-xs">{errors.windows}</p>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label htmlFor={fieldId('floors')} className="font-montserrat text-[12px] font-semibold text-[#44474e]">
                Piani
              </label>
              <div className="relative">
                <select
                  id={fieldId('floors')}
                  name="floors"
                  value={form.floors}
                  onChange={handleChange}
                  className={`${inputClass(Boolean(errors.floors))} appearance-none pr-9`}
                >
                  <option value="">Seleziona</option>
                  <option value="uno">Un solo piano</option>
                  <option value="piu">Più piani</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#44474e]" />
              </div>
              {errors.floors && <p className="text-red-500 text-xs">{errors.floors}</p>}
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor={fieldId('publicLand')} className="font-montserrat text-[12px] font-semibold text-[#44474e]">
                Suolo pubblico <span className="text-[#A8834C]">*</span>
              </label>
              <div className="relative">
                <select
                  id={fieldId('publicLand')}
                  name="publicLand"
                  value={form.publicLand}
                  onChange={handleChange}
                  className={`${inputClass(Boolean(errors.publicLand))} appearance-none pr-9`}
                  required
                >
                  <option value="">Seleziona</option>
                  <option value="si">Sì, in concessione</option>
                  <option value="no">No</option>
                  <option value="non-so">Non so</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#44474e]" />
              </div>
              {errors.publicLand && <p className="text-red-500 text-xs">{errors.publicLand}</p>}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="font-montserrat text-[12px] font-semibold text-[#44474e]">Situazione</span>
            <div className="flex flex-wrap gap-1.5">
              {CARATTERISTICHE.map((item) => {
                const active = form.impianti.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleImpianto(item)}
                    className={`font-montserrat text-[12px] font-semibold px-2.5 py-1.5 rounded-full border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#031c42] border-[#031c42] text-white'
                        : 'bg-white border-[#c5c6cf] text-[#1D3258] hover:border-[#031c42]'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-3">
          <legend className="font-montserrat text-[11px] font-bold tracking-[0.14em] uppercase text-[#A8834C] mb-1">
            I tuoi contatti
          </legend>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label htmlFor={fieldId('firstName')} className="font-montserrat text-[12px] font-semibold text-[#44474e]">
                Nome <span className="text-[#A8834C]">*</span>
              </label>
              <input
                id={fieldId('firstName')}
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                className={inputClass(Boolean(errors.firstName))}
                autoComplete="given-name"
                required
              />
              {errors.firstName && <p className="text-red-500 text-xs">{errors.firstName}</p>}
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor={fieldId('lastName')} className="font-montserrat text-[12px] font-semibold text-[#44474e]">
                Cognome <span className="text-[#A8834C]">*</span>
              </label>
              <input
                id={fieldId('lastName')}
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                className={inputClass(Boolean(errors.lastName))}
                autoComplete="family-name"
                required
              />
              {errors.lastName && <p className="text-red-500 text-xs">{errors.lastName}</p>}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label htmlFor={fieldId('email')} className="font-montserrat text-[12px] font-semibold text-[#44474e]">
                Email <span className="text-[#A8834C]">*</span>
              </label>
              <input
                id={fieldId('email')}
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                className={inputClass(Boolean(errors.email))}
                autoComplete="email"
                required
              />
              {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor={fieldId('phone')} className="font-montserrat text-[12px] font-semibold text-[#44474e]">
                Telefono <span className="text-[#A8834C]">*</span>
              </label>
              <input
                id={fieldId('phone')}
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                className={inputClass(Boolean(errors.phone))}
                autoComplete="tel"
                required
              />
              {errors.phone && <p className="text-red-500 text-xs">{errors.phone}</p>}
            </div>
          </div>
        </fieldset>

        <div className={`flex flex-col gap-1 ${wide ? 'md:col-span-2' : ''}`}>
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              id={fieldId('privacyConsent')}
              name="privacyConsent"
              type="checkbox"
              checked={form.privacyConsent}
              onChange={handleChange}
              className="mt-1 accent-[#031c42]"
              required
            />
            <span className="font-montserrat text-[12px] leading-snug text-[#44474e]">
              Ho letto e accetto l’
              <button type="button" onClick={onOpenPrivacyModal} className="underline text-[#1D3258] cursor-pointer">
                informativa privacy
              </button>
              .
            </span>
          </label>
          {errors.privacyConsent && <p className="text-red-500 text-xs">{errors.privacyConsent}</p>}
        </div>

        <button
          type="submit"
          className={`jsi-btn mt-1 w-full bg-[#A8834C] hover:bg-[#96723f] text-white ${wide ? 'md:col-span-2' : ''}`}
        >
          Richiedi una consulenza →
        </button>
      </form>
    </div>
  );
}
