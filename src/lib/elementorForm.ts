import type { ValuationFormData } from '../types';

export const ELEMENTOR_AJAX_URL =
  import.meta.env.VITE_ELEMENTOR_AJAX_URL ??
  'https://soluzioni.josasimmobiliare.com/wp-admin/admin-ajax.php';

export const THANK_YOU_URL = import.meta.env.VITE_THANK_YOU_URL ?? './grazie.html';

const ELEMENTOR_POST_ID = '5690';
const ELEMENTOR_FORM_ID = '9d10411';
const REFERER_TITLE = 'Agenzia Immobiliare Commerciale | JOSAS Immobiliare';

type ElementorFormResponse = {
  success?: boolean;
  data?: {
    message?: string;
    redirect_url?: string;
  };
};

export async function submitToElementor(formData: ValuationFormData): Promise<string> {
  const payload = new FormData();
  const fullName = `${formData.firstName.trim()} ${formData.lastName.trim()}`.trim();
  const extraNotes = `Tipologia: ${formData.tipologia}`;

  payload.append('action', 'elementor_pro_forms_send_form');
  payload.append('post_id', ELEMENTOR_POST_ID);
  payload.append('form_id', ELEMENTOR_FORM_ID);
  payload.append('queried_id', ELEMENTOR_POST_ID);
  payload.append('referer_title', REFERER_TITLE);
  payload.append('form_fields[name]', fullName);
  payload.append('form_fields[email]', formData.email.trim());
  payload.append('form_fields[message]', formData.phone.trim());
  payload.append('form_fields[field_ea61fb7]', formData.zona.trim());
  payload.append('form_fields[field_a9d881b]', formData.obiettivo);
  payload.append('form_fields[field_b345033]', extraNotes);
  payload.append('form_fields[field_53e4433]', 'on');

  const response = await fetch(ELEMENTOR_AJAX_URL, {
    method: 'POST',
    body: payload,
    credentials: 'same-origin',
  });

  if (!response.ok) {
    throw new Error('submit-failed');
  }

  const json = (await response.json()) as ElementorFormResponse;
  if (!json.success) {
    throw new Error(json.data?.message || 'submit-failed');
  }

  return THANK_YOU_URL;
}
