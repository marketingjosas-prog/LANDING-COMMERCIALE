export interface ValuationFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  zona: string;
  tipologia: string;
  obiettivo: string;
  privacyConsent: boolean;
}

export type PropertyType =
  | 'Negozio'
  | 'Showroom'
  | 'Ristorazione'
  | 'Logistica'
  | 'Altro';

export type SaleGoal =
  | 'Voglio vendere un immobile commerciale'
  | 'Voglio acquistare un immobile commerciale'
  | 'Voglio affittare un immobile commerciale'
  | "Voglio acquistare un'attività commerciale"
  | 'Voglio cedere la mia attività commerciale';
