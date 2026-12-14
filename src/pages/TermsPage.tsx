import { Link } from "react-router-dom";
import { routeMeta, routes } from "../config/routes";
import { siteConfig } from "../config/site";
import { useSeo } from "../hooks/useSeo";
import { LegalPageLayout, type LegalSection } from "../components/layout/LegalLayout";

const brand = siteConfig.brand.name;

const sections: LegalSection[] = [
  {
    id: "acceptance",
    heading: "Acceptance of these terms",
    body: (
      <p>
        These Terms and Conditions govern your use of the {brand} website and the job assistance
        services described on it. By sending an inquiry or choosing a package, you agree to these
        terms. This is a draft template pending business review.
      </p>
    ),
  },
  {
    id: "service-scope",
    heading: "Scope of the service",
    body: (
      <>
        <p>
          {brand} provides job-search assistance, role-based matching support and interview
          coordination for BPO and related non-IT operational roles in India. The service is
          focused exclusively on BPO roles and does not cover IT, software development or unrelated
          technical roles.
        </p>
        <p>
          The service works with employers and recruitment partners to identify relevant
          vacancies, help with the application process and coordinate interviews based on employer
          requirements.
        </p>
      </>
    ),
  },
  {
    id: "no-guarantee",
    heading: "No guarantee of employment or selection",
    body: (
      <>
        <p>
          <strong className="font-bold text-ink-900">
            No package guarantees a job, an interview or selection.
          </strong>{" "}
          Actual opportunities depend on employer requirements, availability and your eligibility,
          qualifications and performance in the employer's process.
        </p>
        <p>
          We do not control employer hiring decisions and cannot promise any specific outcome.
        </p>
      </>
    ),
  },
  {
    id: "packages",
    heading: "Packages, scope and exclusions",
    body: (
      <>
        <p>
          Assistance is offered through paid packages — Basic, Pro and Premium — with the
          inclusions described on the{" "}
          <Link to={routes.packages} className="text-link">
            Packages page
          </Link>
          . Prices shown are starting prices; the final scope and any applicable taxes are
          confirmed with you before you commit.
        </p>
        <p>
          Features such as interview scheduling coordination are provided “where available” and
          depend on employer requirements and availability. Each package's exact scope, duration
          and exclusions are as confirmed with you in writing before payment.
        </p>
      </>
    ),
  },
  {
    id: "fees",
    heading: "Fees and taxes",
    body: (
      <p>
        Charges apply only when you choose a paid package. Applicable taxes, if any, and the
        available payment methods are shared with you during the inquiry follow-up. Online payment
        is not available on this website at present. Please refer to the{" "}
        <Link to={routes.refund} className="text-link">
          Refund and Cancellation Policy
        </Link>{" "}
        for refund and cancellation terms.
      </p>
    ),
  },
  {
    id: "your-responsibilities",
    heading: "Your responsibilities",
    body: (
      <ul className="list-disc space-y-1.5 pl-5">
        <li>Provide accurate and complete details in your inquiry</li>
        <li>Respond to communication from our team and from employers on time</li>
        <li>Attend interviews and appointments you confirm</li>
        <li>Do not submit false documents, impersonate another person or misuse the service</li>
        <li>Do not share passwords, bank details or government identity numbers via the form</li>
      </ul>
    ),
  },
  {
    id: "website-use",
    heading: "Acceptable use of the website",
    body: (
      <p>
        You agree not to misuse the website — including attempting to disrupt it, submit spam or
        automated inquiries, or copy its content for misleading purposes. Content on this website
        is provided for general information about the service.
      </p>
    ),
  },
  {
    id: "privacy",
    heading: "Personal information",
    body: (
      <p>
        Your personal information is handled as described in the{" "}
        <Link to={routes.privacy} className="text-link">
          Privacy Policy
        </Link>
        . Details are shared with prospective employers only with your consent and only as needed
        to consider you for relevant opportunities.
      </p>
    ),
  },
  {
    id: "third-parties",
    heading: "Employers and third-party services",
    body: (
      <p>
        Employers, recruitment partners and form-processing providers are independent third
        parties. Their own terms and privacy practices may apply to their interactions with you.
        This website does not display or imply any employer partnership unless it is real and
        approved.
      </p>
    ),
  },
  {
    id: "liability",
    heading: "Limitation of liability",
    body: (
      <p>
        To the extent permitted by applicable law, {brand} is not liable for decisions made by
        employers or third parties, or for outcomes of interviews and hiring processes. Nothing
        in these terms limits rights that cannot be limited under applicable law. The exact scope
        of this clause should be finalized in professional review.
      </p>
    ),
  },
  {
    id: "changes",
    heading: "Changes to these terms",
    body: (
      <p>
        The service and these terms may be updated from time to time. The current version is
        always published on this page. Continued use of the service after changes means you
        accept the updated terms.
      </p>
    ),
  },
  {
    id: "contact",
    heading: "Contact",
    body: (
      <p>
        Questions about these terms can be sent through the options on the{" "}
        <Link to={routes.help} className="text-link">
          Help Center &amp; Contact
        </Link>{" "}
        page.
      </p>
    ),
  },
];

export function TermsPage() {
  const meta = routeMeta.terms;
  useSeo({ title: meta.title, description: meta.description, path: meta.path });
  return (
    <LegalPageLayout
      eyebrow="Legal · Draft template"
      title="Terms and Conditions"
      intro="The ground rules for using this website and the job assistance service — including what a package does and does not cover."
      sections={sections}
      draftLabel="Draft — pending business review"
    />
  );
}
