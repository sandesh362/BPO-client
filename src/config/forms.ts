/**
 * Inquiry form delivery configuration.
 *
 * The site is static, so form submissions are delivered through a third-party
 * form service. Public-site integrations only — never put private API keys,
 * SMTP passwords or secret tokens in frontend code.
 *
 * Supported providers:
 *  - web3forms  : requires VITE_WEB3FORMS_ACCESS_KEY (public access key)
 *  - formspree  : requires VITE_FORMSPREE_FORM_ID
 *  - formsubmit : requires VITE_FORMSUBMIT_EMAIL
 *  - custom     : requires VITE_FORM_ENDPOINT (JSON POST — future backend)
 *  - dev-log    : development only; logs the payload to the console instead of
 *                 sending it, so the UI can be tested without a provider
 */

export type FormProvider = "web3forms" | "formspree" | "formsubmit" | "custom" | "dev-log";

export interface FormConfig {
  provider: FormProvider | null;
  /** True when the configured provider has everything it needs. */
  isConfigured: boolean;
  /** Human-readable description of the current state (for honest UI messaging). */
  statusMessage: string;
  /** Public identifiers required by the provider (safe for client bundles). */
  web3formsAccessKey: string;
  formspreeFormId: string;
  formsubmitEmail: string;
  customEndpoint: string;
}

function readEnv(value: string | undefined): string {
  return (value ?? "").trim();
}

function resolveFormConfig(): FormConfig {
  const rawProvider = readEnv(import.meta.env.VITE_FORM_PROVIDER).toLowerCase();
  const web3formsAccessKey = readEnv(import.meta.env.VITE_WEB3FORMS_ACCESS_KEY);
  const formspreeFormId = readEnv(import.meta.env.VITE_FORMSPREE_FORM_ID);
  const formsubmitEmail = readEnv(import.meta.env.VITE_FORMSUBMIT_EMAIL);
  const customEndpoint = readEnv(import.meta.env.VITE_FORM_ENDPOINT);

  const base: Omit<FormConfig, "provider" | "isConfigured" | "statusMessage"> = {
    web3formsAccessKey,
    formspreeFormId,
    formsubmitEmail,
    customEndpoint,
  };

  const unconfigured = (provider: FormProvider | null, reason: string): FormConfig => ({
    ...base,
    provider,
    isConfigured: false,
    statusMessage: reason,
  });

  switch (rawProvider) {
    case "web3forms":
      if (!web3formsAccessKey) {
        return unconfigured(
          "web3forms",
          "Web3Forms is selected but no access key is set (VITE_WEB3FORMS_ACCESS_KEY).",
        );
      }
      return {
        ...base,
        provider: "web3forms",
        isConfigured: true,
        statusMessage: "Inquiries are delivered through Web3Forms.",
      };
    case "formspree":
      if (!formspreeFormId) {
        return unconfigured(
          "formspree",
          "Formspree is selected but no form ID is set (VITE_FORMSPREE_FORM_ID).",
        );
      }
      return {
        ...base,
        provider: "formspree",
        isConfigured: true,
        statusMessage: "Inquiries are delivered through Formspree.",
      };
    case "formsubmit":
      if (!formsubmitEmail) {
        return unconfigured(
          "formsubmit",
          "FormSubmit is selected but no target email is set (VITE_FORMSUBMIT_EMAIL).",
        );
      }
      return {
        ...base,
        provider: "formsubmit",
        isConfigured: true,
        statusMessage: "Inquiries are delivered through FormSubmit.",
      };
    case "custom":
      if (!customEndpoint) {
        return unconfigured(
          "custom",
          "The custom form endpoint is selected but no URL is set (VITE_FORM_ENDPOINT).",
        );
      }
      return {
        ...base,
        provider: "custom",
        isConfigured: true,
        statusMessage: "Inquiries are delivered to the configured endpoint.",
      };
    case "dev-log":
      return {
        ...base,
        provider: "dev-log",
        isConfigured: true,
        statusMessage:
          "Development mode: submissions are logged to the browser console and are NOT sent anywhere.",
      };
    case "":
    default:
      if (import.meta.env.DEV) {
        return unconfigured(
          null,
          "No email form service is configured. Set VITE_FORM_PROVIDER and its credentials in your .env file (see README) — until then, use the WhatsApp fallback below.",
        );
      }
      return unconfigured(
        null,
        "The online inquiry service is not configured yet, so this form cannot send your details right now. Please use the WhatsApp option below or try again later.",
      );
  }
}

export const formConfig: FormConfig = resolveFormConfig();
