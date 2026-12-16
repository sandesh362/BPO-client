import { useCallback, useEffect, useId, useMemo, useRef, useState, type FormEvent } from "react";
import { AlertCircle, AlertTriangle, ArrowRight, CheckCircle2, LoaderCircle, Lock, MessageCircle, Send } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "../../lib/utils";
import { routes } from "../../config/routes";
import { siteConfig } from "../../config/site";
import { formConfig } from "../../config/forms";
import { jobCategories, unsureCategoryOption } from "../../config/categories";
import { formatPrice, getPackageById, packages } from "../../config/packages";
import {
  duplicateSubmissionWindowMs,
  experienceOptions,
  inquiryFieldLimits,
  lastSubmissionStorageKey,
} from "../../config/inquiry";
import {
  hasErrors,
  validateField,
  validateInquiry,
  type InquiryErrors,
  type InquiryField,
  type InquiryFormValues,
} from "../../lib/validation";
import {
  resolveCategoryLabel,
  resolvePackageLabel,
  submitInquiry,
  type SubmitResult,
} from "../../lib/inquiry-service";
import { buildWhatsAppLink } from "../../lib/whatsapp";
import { SelectField, TextAreaField, TextField } from "./Field";

export interface InquiryFormProps {
  /** Initial values (e.g. from ?category= & ?package= query params). */
  initialValues?: Partial<InquiryFormValues>;
}

const emptyValues: InquiryFormValues = {
  fullName: "",
  mobile: "",
  email: "",
  categoryId: "",
  location: "",
  experience: "",
  packageId: "",
  message: "",
  consent: false,
};

const FIELD_ORDER: InquiryField[] = [
  "fullName",
  "mobile",
  "email",
  "categoryId",
  "location",
  "experience",
  "packageId",
  "consent",
];

interface SuccessInfo {
  reference: string;
  message: string;
  categoryLabel: string;
  packageLabel: string;
}

function readLastSubmission(): number | null {
  try {
    const raw = window.localStorage.getItem(lastSubmissionStorageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { at?: number };
    return typeof parsed?.at === "number" ? parsed.at : null;
  } catch {
    return null;
  }
}

function writeLastSubmission() {
  try {
    // Only a timestamp is stored — never any candidate details.
    window.localStorage.setItem(lastSubmissionStorageKey, JSON.stringify({ at: Date.now() }));
  } catch {
    // Storage can be blocked (private mode) — the duplicate guard is best-effort.
  }
}

/** Focuses the first invalid control, falling back to the error summary. */
function focusFirstInvalid(errors: InquiryErrors, summary: HTMLElement | null) {
  const firstField = FIELD_ORDER.find((f) => errors[f]);
  if (firstField) {
    const el = document.querySelector<HTMLElement>(`[name="${firstField}"]`);
    if (el) {
      el.focus();
      return;
    }
  }
  summary?.focus();
}

export function InquiryForm({ initialValues }: InquiryFormProps) {
  const consentId = useId();
  const [values, setValues] = useState<InquiryFormValues>({ ...emptyValues, ...initialValues });
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [touched, setTouched] = useState<Partial<Record<InquiryField, boolean>>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [failure, setFailure] = useState<SubmitResult | null>(null);
  const [success, setSuccess] = useState<SuccessInfo | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const inFlightRef = useRef(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const noticeRef = useRef<HTMLDivElement>(null);
  const mountedRef = useRef(true);

  // Keep the prefill in sync when query params change (e.g. package CTA navigation).
  // Applied during render (React's "adjust state for changed props" pattern).
  const prefillKey = JSON.stringify(initialValues ?? {});
  const [prevPrefillKey, setPrevPrefillKey] = useState(prefillKey);
  if (prevPrefillKey !== prefillKey) {
    setPrevPrefillKey(prefillKey);
    if (initialValues) {
      setValues((prev) => ({ ...prev, ...initialValues }));
      setSuccess(null);
    }
  }

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  // Errors appear once a field has been blurred or the form was submitted.
  const visibleError = useCallback(
    (field: InquiryField): string | undefined => {
      if (!submitAttempted && !touched[field]) return undefined;
      return errors[field];
    },
    [errors, submitAttempted, touched],
  );

  const setField = useCallback(
    <K extends InquiryField>(field: K, value: InquiryFormValues[K]) => {
      setValues((prev) => {
        const next = { ...prev, [field]: value };
        if (submitAttempted || touched[field]) {
          const err = validateField(field, next);
          setErrors((prevErrors) => {
            const updated = { ...prevErrors };
            if (err) updated[field] = err;
            else delete updated[field];
            return updated;
          });
        }
        return next;
      });
      if (failure) setFailure(null);
    },
    [failure, submitAttempted, touched],
  );

  const handleBlur = useCallback(
    (field: InquiryField) => {
      setTouched((prev) => ({ ...prev, [field]: true }));
      setErrors((prev) => {
        const err = validateField(field, values);
        const updated = { ...prev };
        if (err) updated[field] = err;
        else delete updated[field];
        return updated;
      });
    },
    [values],
  );

  const selectedPackage = useMemo(() => getPackageById(values.packageId), [values.packageId]);
  const whatsapp = useMemo(() => buildWhatsAppLink(), []);
  const emailHref = siteConfig.contact.email ? `mailto:${siteConfig.contact.email}` : null;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (inFlightRef.current) return;
    setSuccess(null);
    setFailure(null);
    setSubmitAttempted(true);

    const nextErrors = validateInquiry(values);
    setErrors(nextErrors);
    if (hasErrors(nextErrors)) {
      window.requestAnimationFrame(() => focusFirstInvalid(nextErrors, summaryRef.current));
      return;
    }

    // Duplicate-submission guard (best effort, timestamp only).
    const lastAt = readLastSubmission();
    if (lastAt && Date.now() - lastAt < duplicateSubmissionWindowMs) {
      setFailure({
        ok: false,
        reference: "",
        retryable: true,
        code: "duplicate",
        message:
          "You sent an inquiry less than a minute ago. Please wait a moment before sending another — or contact the team on WhatsApp if it is urgent.",
      });
      window.requestAnimationFrame(() => noticeRef.current?.focus());
      return;
    }

    inFlightRef.current = true;
    setSubmitting(true);
    const categoryLabel = resolveCategoryLabel(values.categoryId);
    const packageLabel = resolvePackageLabel(values.packageId);

    try {
      const result = await submitInquiry(values, { honeypot });
      if (!mountedRef.current) return;

      if (result.ok) {
        writeLastSubmission();
        setSuccess({
          reference: result.reference,
          message: result.message,
          categoryLabel,
          packageLabel,
        });
        // Clear personal fields after a successful send (nothing kept in memory).
        setValues({ ...emptyValues });
        setTouched({});
        setErrors({});
        setSubmitAttempted(false);
      } else {
        setFailure(result);
      }
      window.requestAnimationFrame(() => noticeRef.current?.focus());
    } finally {
      inFlightRef.current = false;
      if (mountedRef.current) setSubmitting(false);
    }
  };

  /* ----------------------------- success state ---------------------------- */
  if (success) {
    return (
      <div
        ref={noticeRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="rounded-3xl border border-mint-100 bg-mint-50/70 p-6 shadow-card outline-none sm:p-8"
      >
        <span className="grid size-12 place-items-center rounded-2xl bg-mint-500 text-white" aria-hidden="true">
          <CheckCircle2 className="size-6" strokeWidth={2.2} />
        </span>
        <h2 className="mt-5 text-[1.4rem] font-extrabold tracking-[-0.02em] text-ink-900">
          Thank you — your inquiry has been sent.
        </h2>
        <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-700">{success.message}</p>

        <dl className="mt-5 grid gap-3 rounded-2xl border border-mint-100 bg-white p-4 text-[0.88rem] sm:grid-cols-3">
          <div>
            <dt className="text-[0.72rem] font-bold tracking-wide text-slate-400 uppercase">Reference</dt>
            <dd className="mt-0.5 font-bold text-ink-900">{success.reference}</dd>
          </div>
          <div>
            <dt className="text-[0.72rem] font-bold tracking-wide text-slate-400 uppercase">Category</dt>
            <dd className="mt-0.5 font-semibold text-ink-900">{success.categoryLabel}</dd>
          </div>
          <div>
            <dt className="text-[0.72rem] font-bold tracking-wide text-slate-400 uppercase">Package interest</dt>
            <dd className="mt-0.5 font-semibold text-ink-900">{success.packageLabel}</dd>
          </div>
        </dl>

        <p className="mt-4 text-[0.84rem] leading-relaxed text-slate-500">
          Keep the reference handy if you contact the team about this inquiry. Your details are
          used only to respond to your request — see the{" "}
          <Link to={routes.privacy} className="text-link">
            Privacy Policy
          </Link>
          .
        </p>

        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          <Link
            to={routes.home}
            className="inline-flex h-11 items-center justify-center rounded-full border border-line-strong bg-white px-5 text-[0.9rem] font-bold text-ink-900 transition-colors hover:bg-mist-50"
          >
            Back to home
          </Link>
          {whatsapp ? (
            <a
              href={whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#128C4A] px-5 text-[0.9rem] font-bold text-white transition-colors hover:bg-[#0f7a40]"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Continue on WhatsApp
            </a>
          ) : null}
        </div>
      </div>
    );
  }

  const invalidFields = FIELD_ORDER.filter((f) => errors[f]);
  const showSummary = submitAttempted && invalidFields.length > 0;
  const unconfigured = !formConfig.isConfigured;

  return (
    <form noValidate onSubmit={handleSubmit} aria-label="Candidate inquiry form" className="space-y-7">
      {/* Honest configuration state */}
      {unconfigured ? (
        <div role="note" className="rounded-2xl border border-amber-100 bg-amber-50 px-4 py-3.5 text-[0.9rem] leading-relaxed text-ink-900">
          <p className="flex items-start gap-2.5">
            <AlertTriangle className="mt-0.5 size-4.5 shrink-0 text-amber-700" aria-hidden="true" />
            <span>
              <strong className="font-bold">Online inquiry service not configured. </strong>
              {formConfig.statusMessage}
            </span>
          </p>
          {import.meta.env.DEV ? (
            <p className="mt-2 pl-7 text-[0.84rem] text-slate-500">
              Owner action: set{" "}
              <code className="rounded bg-white/70 px-1 py-0.5 font-mono text-[0.78rem]">VITE_FORM_PROVIDER</code>{" "}
              and its credentials in{" "}
              <code className="rounded bg-white/70 px-1 py-0.5 font-mono text-[0.78rem]">.env</code>{" "}
              (see README → “Connect the inquiry form”). Until then, nothing is sent when you submit.
            </p>
          ) : null}
        </div>
      ) : null}

      {/* Error summary (focusable, announced) */}
      {showSummary ? (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="rounded-2xl border border-red-100 bg-red-50 px-4 py-3.5 text-[0.9rem] text-red-700 outline-none"
        >
          <p className="font-bold">
            Please fix {invalidFields.length} {invalidFields.length === 1 ? "field" : "fields"}{" "}
            before submitting.
          </p>
          <ul className="mt-1.5 list-inside list-disc space-y-0.5 text-[0.85rem]">
            {invalidFields.map((f) => (
              <li key={f}>{errors[f]}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {/* Error result from the service */}
      {failure ? (
        <div
          ref={noticeRef}
          tabIndex={-1}
          role="alert"
          className="rounded-2xl border border-red-100 bg-red-50 px-4 py-4 text-[0.92rem] leading-relaxed text-ink-900 outline-none"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 size-5 shrink-0 text-red-600" aria-hidden="true" />
            <div>
              <p className="font-extrabold">Your inquiry was not sent</p>
              <p className="mt-1 text-ink-700">{failure.message}</p>
              {failure.code !== "not-configured" && failure.retryable ? (
                <p className="mt-1 text-[0.84rem] text-slate-500">
                  Your details are still in the form — nothing was lost. You can try again.
                </p>
              ) : null}
            </div>
          </div>
          {failure.retryable || whatsapp || emailHref ? (
            <div className="mt-4 flex flex-wrap gap-2.5 pl-7.5">
              {failure.retryable ? (
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-navy-900 px-4.5 text-[0.86rem] font-bold text-white transition-colors hover:bg-navy-800 disabled:opacity-60"
                >
                  <Send className="size-4" aria-hidden="true" />
                  Try again
                </button>
              ) : null}
              {whatsapp ? (
                <a
                  href={whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-[#128C4A] px-4.5 text-[0.86rem] font-bold text-white transition-colors hover:bg-[#0f7a40]"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Continue on WhatsApp instead
                </a>
              ) : null}
              {emailHref ? (
                <a
                  href={emailHref}
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-line-strong bg-white px-4.5 text-[0.86rem] font-bold text-ink-900 transition-colors hover:bg-mist-50"
                >
                  Email instead
                </a>
              ) : null}
            </div>
          ) : null}
          {!whatsapp && !emailHref ? (
            <p className="mt-3 pl-7.5 text-[0.83rem] text-slate-500">
              Alternative contact options (WhatsApp / email) will appear here once the business
              details are configured.
            </p>
          ) : null}
        </div>
      ) : null}

      {/* Honeypot — hidden from people and assistive tech; bots tend to fill it */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company-website">Leave this field empty</label>
        <input
          id="company-website"
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {/* ---- 1. Contact details ---- */}
      <fieldset className="min-w-0 space-y-5">
        <legend className="mb-5 flex items-center gap-2.5 p-0">
          <span
            aria-hidden="true"
            className="grid size-7 place-items-center rounded-full bg-brand-500 text-[0.76rem] font-extrabold text-white"
          >
            1
          </span>
          <span className="text-[1.06rem] font-extrabold tracking-[-0.01em] text-ink-900">
            Your contact details
          </span>
        </legend>

        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            name="fullName"
            label="Full name"
            placeholder="e.g. Priya Sharma"
            autoComplete="name"
            value={values.fullName}
            onChange={(e) => setField("fullName", e.target.value)}
            onBlur={() => handleBlur("fullName")}
            error={visibleError("fullName")}
            maxLength={inquiryFieldLimits.fullName.max}
          />
          <TextField
            name="mobile"
            label="Mobile number"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="e.g. 98765 43210"
            hint="10-digit Indian mobile number."
            value={values.mobile}
            onChange={(e) => setField("mobile", e.target.value)}
            onBlur={() => handleBlur("mobile")}
            error={visibleError("mobile")}
            maxLength={16}
          />
        </div>
        <TextField
          name="email"
          label="Email address"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="e.g. priya@example.com"
          value={values.email}
          onChange={(e) => setField("email", e.target.value)}
          onBlur={() => handleBlur("email")}
          error={visibleError("email")}
          maxLength={254}
        />
      </fieldset>

      <hr className="border-line" />

      {/* ---- 2. Career preferences ---- */}
      <fieldset className="min-w-0 space-y-5">
        <legend className="mb-5 flex items-center gap-2.5 p-0">
          <span
            aria-hidden="true"
            className="grid size-7 place-items-center rounded-full bg-brand-500 text-[0.76rem] font-extrabold text-white"
          >
            2
          </span>
          <span className="text-[1.06rem] font-extrabold tracking-[-0.01em] text-ink-900">
            Your career preferences
          </span>
        </legend>

        <div className="grid gap-5 sm:grid-cols-2">
          <SelectField
            name="categoryId"
            label="Preferred job category"
            placeholder="Select a category"
            value={values.categoryId}
            onChange={(e) => setField("categoryId", e.target.value)}
            onBlur={() => handleBlur("categoryId")}
            error={visibleError("categoryId")}
          >
            {jobCategories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
            <option value={unsureCategoryOption.id}>{unsureCategoryOption.label}</option>
          </SelectField>

          <TextField
            name="location"
            label="Preferred job location"
            placeholder="e.g. Mumbai, Pune or Anywhere in India"
            hint="City or region where you would like to work."
            value={values.location}
            onChange={(e) => setField("location", e.target.value)}
            onBlur={() => handleBlur("location")}
            error={visibleError("location")}
            maxLength={inquiryFieldLimits.location.max}
          />

          <SelectField
            name="experience"
            label="Experience level"
            placeholder="Select your experience"
            value={values.experience}
            onChange={(e) => setField("experience", e.target.value as InquiryFormValues["experience"])}
            onBlur={() => handleBlur("experience")}
            error={visibleError("experience")}
          >
            {experienceOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </SelectField>

          <SelectField
            name="packageId"
            label="Selected package"
            placeholder="Select a package"
            value={values.packageId}
            onChange={(e) => setField("packageId", e.target.value)}
            onBlur={() => handleBlur("packageId")}
            error={visibleError("packageId")}
            hint={
              selectedPackage ? (
                <>
                  {selectedPackage.name} — starting at {formatPrice(selectedPackage.price)}. The scope
                  is confirmed with you before any payment.
                </>
              ) : (
                <>
                  Compare the{" "}
                  <Link to={routes.packages} className="text-link">
                    packages page
                  </Link>{" "}
                  if you are unsure — your preference is not final yet.
                </>
              )
            }
          >
            {packages.map((pkg) => (
              <option key={pkg.id} value={pkg.id}>
                {pkg.name} — starting at {formatPrice(pkg.price)}
              </option>
            ))}
          </SelectField>
        </div>
      </fieldset>

      <hr className="border-line" />

      {/* ---- 3. Message + consent ---- */}
      <fieldset className="min-w-0 space-y-5">
        <legend className="mb-5 flex items-center gap-2.5 p-0">
          <span
            aria-hidden="true"
            className="grid size-7 place-items-center rounded-full bg-brand-500 text-[0.76rem] font-extrabold text-white"
          >
            3
          </span>
          <span className="text-[1.06rem] font-extrabold tracking-[-0.01em] text-ink-900">
            Anything else we should know
          </span>
        </legend>

        <TextAreaField
          name="message"
          label="Additional message"
          required={false}
          placeholder="e.g. Shift preference, languages you speak, preferred industry, or questions about a package."
          hint={`${values.message.length}/${inquiryFieldLimits.message.max} characters`}
          value={values.message}
          onChange={(e) => setField("message", e.target.value.slice(0, inquiryFieldLimits.message.max))}
          maxLength={inquiryFieldLimits.message.max}
        />

        <div>
          <label
            htmlFor={consentId}
            className={cn(
              "flex cursor-pointer items-start gap-3 rounded-2xl border p-4 text-[0.88rem] leading-relaxed transition-colors",
              visibleError("consent")
                ? "border-red-600 bg-red-50/40"
                : "border-line-strong bg-mist-50/70 hover:border-slate-400/60",
            )}
          >
            <input
              id={consentId}
              name="consent"
              type="checkbox"
              checked={values.consent}
              onChange={(e) => setField("consent", e.target.checked)}
              onBlur={() => handleBlur("consent")}
              aria-invalid={visibleError("consent") ? true : undefined}
              aria-describedby={visibleError("consent") ? `${consentId}-error` : undefined}
              className="mt-0.5 size-4.5 shrink-0 accent-brand-500"
            />
            <span className="text-ink-700">
              I agree that the details I share may be used to contact me about my inquiry and, with
              my consent, shared with prospective employers for matching and interview
              coordination. I have read the{" "}
              <Link to={routes.privacy} className="text-link">
                Privacy Policy
              </Link>
              . <span className="font-bold text-red-600">*</span>
            </span>
          </label>
          {visibleError("consent") ? (
            <p id={`${consentId}-error`} className="field-error" role="alert">
              <AlertCircle className="mt-px size-4 shrink-0" aria-hidden="true" />
              <span>{visibleError("consent")}</span>
            </p>
          ) : null}
        </div>
      </fieldset>

      <hr className="border-line" />

      {/* ---- Submit ---- */}
      <div className="space-y-4">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-brand-500 px-6 text-[0.97rem] font-bold text-white shadow-[0_14px_30px_-12px_rgb(49_92_245/0.7)] transition-all hover:bg-brand-600 disabled:cursor-wait disabled:opacity-70 sm:h-[3.25rem] sm:w-auto sm:px-8"
        >
          {submitting ? (
            <>
              <LoaderCircle className="size-4.5 animate-spin" aria-hidden="true" />
              Sending your inquiry…
            </>
          ) : (
            <>
              Send Inquiry
              <ArrowRight className="size-4.5" strokeWidth={2.4} aria-hidden="true" />
            </>
          )}
        </button>

        <p className="flex items-start gap-2 text-[0.82rem] leading-relaxed text-slate-500">
          <Lock className="mt-0.5 size-4 shrink-0 text-slate-400" aria-hidden="true" />
          <span>
            Your details are sent to the team for this inquiry and are not stored in your browser
            or shown publicly. Fields marked <span className="font-bold text-red-600">*</span> are
            required. Please do not include ID numbers, bank details or passwords.
          </span>
        </p>

        {whatsapp ? (
          <p className="flex items-start gap-2 text-[0.82rem] leading-relaxed text-slate-500">
            <MessageCircle className="mt-0.5 size-4 shrink-0 text-[#128C4A]" aria-hidden="true" />
            <span>
              Prefer chat?{" "}
              <a href={whatsapp.href} target="_blank" rel="noopener noreferrer" className="text-link">
                Message the team on WhatsApp
              </a>{" "}
              instead.
            </span>
          </p>
        ) : null}
      </div>
    </form>
  );
}
