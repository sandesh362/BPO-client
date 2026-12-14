import { Link } from "react-router-dom";
import { routeMeta, routes } from "../config/routes";
import { siteConfig } from "../config/site";
import { useSeo } from "../hooks/useSeo";
import { LegalPageLayout, type LegalSection } from "../components/layout/LegalLayout";

const brand = siteConfig.brand.name;

const sections: LegalSection[] = [
  {
    id: "overview",
    heading: "Overview",
    body: (
      <p>
        This policy explains how refund and cancellation requests are handled for paid assistance
        packages offered by {brand}. It is a draft template — the exact timelines, percentages
        and conditions must be confirmed by the business owner before publication.
      </p>
    ),
  },
  {
    id: "packages",
    heading: "Packages and fees",
    body: (
      <p>
        Assistance is offered through the Basic, Pro and Premium packages described on the{" "}
        <Link to={routes.packages} className="text-link">
          Packages page
        </Link>
        . Prices shown there are starting prices; the final fee, scope and applicable taxes are
        confirmed with you before payment. Online payment is not available on this website at
        present.
      </p>
    ),
  },
  {
    id: "cancellation",
    heading: "Cancellation before service begins",
    body: (
      <p>
        If you cancel before the assistance under your selected package has started, you may be
        eligible for a refund. To cancel, contact the team using the options on the Help Center
        page with your reference number and payment details. The team will confirm the
        cancellation and the applicable refund.
      </p>
    ),
  },
  {
    id: "after-start",
    heading: "Cancellation after service begins",
    body: (
      <p>
        Once assistance has started — for example, after a personalized preference review has
        begun or an interview has been coordinated — refunds may be partial or not available,
        depending on the work already completed. The applicable terms are confirmed to you in
        writing before you pay.
      </p>
    ),
  },
  {
    id: "non-refundable",
    heading: "When refunds are not available",
    body: (
      <ul className="list-disc space-y-1.5 pl-5">
        <li>
          Where the service has been fully delivered according to the confirmed scope of your
          package
        </li>
        <li>Where a candidate is not selected by an employer after an interview</li>
        <li>Where a candidate does not attend a confirmed interview or stops responding</li>
        <li>Where incorrect or false information was provided by the candidate</li>
      </ul>
    ),
  },
  {
    id: "no-job-guarantee",
    heading: "No guarantee of employment",
    body: (
      <p>
        No refund policy changes the fact that packages do not guarantee employment or selection.
        Employer hiring decisions and eligibility requirements are outside our control.
      </p>
    ),
  },
  {
    id: "process",
    heading: "How to request a refund",
    body: (
      <>
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>Contact the team through the options on the Help Center page.</li>
          <li>Include your inquiry reference number and payment details.</li>
          <li>The team will review the request and confirm the outcome in writing.</li>
        </ol>
        <p>
          Approved refunds are processed through the original payment method. The processing
          timeline will be confirmed by the team (to be finalized by the owner).
        </p>
      </>
    ),
  },
  {
    id: "taxes",
    heading: "Taxes and charges",
    body: (
      <p>
        Applicable taxes, if any, are confirmed with you before payment. Refunds, where approved,
        are generally processed for the amount paid; any taxes or charges may be handled as
        required by applicable law.
      </p>
    ),
  },
  {
    id: "contact",
    heading: "Questions",
    body: (
      <p>
        For questions about refunds or cancellations, contact the team through the options on the{" "}
        <Link to={routes.help} className="text-link">
          Help Center &amp; Contact
        </Link>{" "}
        page.
      </p>
    ),
  },
];

export function RefundPolicyPage() {
  const meta = routeMeta.refund;
  useSeo({ title: meta.title, description: meta.description, path: meta.path });
  return (
    <LegalPageLayout
      eyebrow="Legal · Draft template"
      title="Refund and Cancellation Policy"
      intro="How cancellation and refund requests for paid assistance packages are handled — and what is not covered."
      sections={sections}
      draftLabel="Draft — pending business review"
    />
  );
}
