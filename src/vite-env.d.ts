/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Production domain, e.g. https://your-domain.com (used for canonical URLs, Open Graph, sitemap). */
  readonly VITE_SITE_URL?: string;
  /** Working brand name. Replace once the final business name is confirmed. */
  readonly VITE_BRAND_NAME?: string;
  /** Business email address. Leave empty until confirmed. */
  readonly VITE_CONTACT_EMAIL?: string;
  /** Business phone number. Leave empty until confirmed. */
  readonly VITE_CONTACT_PHONE?: string;
  /** WhatsApp Business number with country code (e.g. 9198XXXXXXXX). Leave empty until confirmed. */
  readonly VITE_WHATSAPP_NUMBER?: string;
  /** Support hours, e.g. "Mon–Sat, 10:00 AM – 7:00 PM IST". Leave empty until confirmed. */
  readonly VITE_BUSINESS_HOURS?: string;
  /** Typical response time, e.g. "Within one working day". Leave empty until confirmed. */
  readonly VITE_RESPONSE_TIME?: string;
  /** Inquiry form provider: web3forms | formspree | formsubmit | custom | dev-log */
  readonly VITE_FORM_PROVIDER?: string;
  /** Web3Forms public access key (public-site integration). */
  readonly VITE_WEB3FORMS_ACCESS_KEY?: string;
  /** Formspree form ID, e.g. xrgkabcd. */
  readonly VITE_FORMSPREE_FORM_ID?: string;
  /** FormSubmit target email address. */
  readonly VITE_FORMSUBMIT_EMAIL?: string;
  /** Custom JSON endpoint for the "custom" provider (future backend migration). */
  readonly VITE_FORM_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
