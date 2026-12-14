import { Link } from "react-router-dom";
import { routeMeta, routes } from "../config/routes";
import { siteConfig } from "../config/site";
import { useSeo } from "../hooks/useSeo";
import { LegalPageLayout, type LegalSection } from "../components/layout/LegalLayout";

const brand = siteConfig.brand.name;

const sections: LegalSection[] = [
  {
    id: "scope",
    heading: "About this policy",
    body: (
      <>
        <p>
          This Privacy Policy explains how {brand} (“we”, “us”) handles personal information that
          you share when you use this website or send a candidate inquiry. It is a draft template
          prepared for review and should be adapted to the business's actual practices before
          publication.
        </p>
      </>
    ),
  },
  {
    id: "collect",
    heading: "Personal information we collect",
    body: (
      <>
        <p>We collect only the information needed to respond to your inquiry:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Full name</li>
          <li>Mobile number</li>
          <li>Email address</li>
          <li>Preferred BPO job category and preferred job location</li>
          <li>Experience level and selected package</li>
          <li>Any additional message you choose to include</li>
        </ul>
        <p>
          Please do not send government identity numbers, bank details, passwords or other
          sensitive information through the inquiry form. We do not ask for them at this stage.
        </p>
      </>
    ),
  },
  {
    id: "purpose",
    heading: "Why we collect and use it",
    body: (
      <>
        <p>Your information is used to:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Respond to your inquiry and contact you about potential BPO opportunities</li>
          <li>Review your preferred role, location and experience to identify relevant openings</li>
          <li>Coordinate interview information and scheduling where available</li>
          <li>Understand and confirm the assistance package you are interested in</li>
        </ul>
        <p>We do not sell your personal information.</p>
      </>
    ),
  },
  {
    id: "contacting",
    heading: "How we may contact you",
    body: (
      <p>
        We may contact you using the mobile number or email address you provide — by phone,
        WhatsApp, SMS or email — in connection with your inquiry and the assistance you requested.
        You can ask us to stop non-essential communication at any time.
      </p>
    ),
  },
  {
    id: "sharing",
    heading: "Sharing with prospective employers",
    body: (
      <>
        <p>
          With your consent, the relevant details you share (such as your name, contact details,
          preferred role and experience) may be shared with prospective employers or recruitment
          partners so they can consider you for suitable openings and arrange interviews.
        </p>
        <p>
          We share only what is needed for that purpose, and only where you have consented to be
          considered for opportunities. Once your details are shared with an employer, that
          employer's own privacy practices may apply to their handling of the information.
        </p>
      </>
    ),
  },
  {
    id: "third-parties",
    heading: "Third-party form processing",
    body: (
      <p>
        This website is static. When you submit the inquiry form, your details are transmitted
        through a third-party form-processing service to our business email (for example,
        Web3Forms, Formspree or a similar provider). That provider processes the submission on
        our behalf so we can receive it. We do not store inquiry form data in your browser beyond
        a timestamp used to prevent accidental duplicate submissions.
      </p>
    ),
  },
  {
    id: "retention",
    heading: "Data retention and deletion",
    body: (
      <>
        <p>
          We keep inquiry details only as long as needed to assist you and to meet any legal or
          record-keeping requirements.
        </p>
        <p>
          You can ask us to access, correct or delete the details you shared. Send a request using
          the contact options on the{" "}
          <Link to={routes.help} className="text-link">
            Help Center
          </Link>{" "}
          page and mention “privacy request”. We will confirm once your request has been handled.
        </p>
      </>
    ),
  },
  {
    id: "security",
    heading: "Security",
    body: (
      <p>
        We take reasonable steps to protect the information you share. This website is served over
        HTTPS in production. No method of transmission or storage is completely secure, so please
        avoid sharing unnecessary sensitive details through the form.
      </p>
    ),
  },
  {
    id: "cookies",
    heading: "Cookies and local storage",
    body: (
      <>
        <p>
          The website does not use advertising or tracking cookies. Your browser's local storage is
          used only for:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Remembering a timestamp that prevents accidental duplicate inquiry submissions</li>
        </ul>
        <p>No candidate details from the form are stored in local storage or placed into URLs.</p>
      </>
    ),
  },
  {
    id: "rights",
    heading: "Your choices",
    body: (
      <p>
        You can choose not to use the inquiry form, decline to have your details shared with
        employers, withdraw consent for future contact, or request deletion of your details by
        contacting us through the options on the Help Center page.
      </p>
    ),
  },
  {
    id: "changes",
    heading: "Changes to this policy",
    body: (
      <p>
        We may update this policy as the service evolves. The latest version will always be
        available on this page. Material changes may be communicated through the contact details
        you have shared.
      </p>
    ),
  },
  {
    id: "contact",
    heading: "Contact us about privacy",
    body: (
      <p>
        For privacy questions or requests, contact us through the options on the{" "}
        <Link to={routes.help} className="text-link">
          Help Center &amp; Contact
        </Link>{" "}
        page. Business contact details are published once they are confirmed.
      </p>
    ),
  },
];

export function PrivacyPolicyPage() {
  const meta = routeMeta.privacy;
  useSeo({ title: meta.title, description: meta.description, path: meta.path });
  return (
    <LegalPageLayout
      eyebrow="Legal · Draft template"
      title="Privacy Policy"
      intro="How we handle the personal information you share through candidate inquiries — written to be read, not to hide behind."
      sections={sections}
      draftLabel="Draft — pending business review"
    />
  );
}
