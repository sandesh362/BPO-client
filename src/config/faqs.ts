import type { FaqItem } from "../types";

/**
 * General FAQs (process, privacy, service scope). Package-specific questions
 * live in `packages.ts`. Both sets are shown on the Help Center page.
 *
 * Answers deliberately avoid promises of employment and avoid inventing
 * response times, employer partnerships or statistics.
 */
export const generalFaqs: FaqItem[] = [
  {
    id: "what-is-service",
    category: "general",
    question: "What exactly does the service do?",
    answer:
      "The service helps candidates find suitable employment opportunities in the BPO sector. It works with employers and recruitment partners to identify relevant vacancies, helps you with the application process, and coordinates interviews based on employer requirements. It is job assistance and coordination — not a guarantee of employment.",
  },
  {
    id: "is-this-a-job-portal",
    category: "general",
    question: "Is this a job portal where I can see live vacancies?",
    answer:
      "No. This website is an inquiry and guidance channel. Job listings and employer details are published only when they are real, approved and available — so you won't see invented vacancies or employer names here. Send an inquiry and the team will share relevant opportunities with you directly.",
  },
  {
    id: "which-roles",
    category: "general",
    question: "Which roles can I get assistance for?",
    answer:
      "The service is focused exclusively on BPO and related non-IT operational roles — customer support, voice and non-voice process, domestic and international BPO, telecom support, back-office operations, administration, data processing, team leadership and process supervision. IT and software development roles are not covered.",
  },
  {
    id: "freshers",
    category: "general",
    question: "Can freshers use this service?",
    answer:
      "Yes. The assistance process is designed for both freshers and experienced candidates. Mention your experience level in the inquiry form so your preferences can be reviewed appropriately.",
  },
  {
    id: "fees",
    category: "general",
    question: "Are there any charges for sending an inquiry?",
    answer:
      "No. Sending an inquiry through this website is free. Charges apply only if you choose a paid assistance package (Basic, Pro or Premium) after the team explains its scope to you.",
  },
  {
    id: "what-happens-after-inquiry",
    category: "process",
    question: "What happens after I submit an inquiry?",
    answer:
      "Your details are received by the team. They review your preferred role, location, experience and package, and then contact you using the details you shared to explain the next steps. You can also reach out on WhatsApp once the business number is configured.",
  },
  {
    id: "interview-coordination",
    category: "process",
    question: "What does “interview coordination” mean?",
    answer:
      "Where available and depending on your package, the team helps arrange and coordinate interview slots with prospective employers, shares interview-related information and keeps you updated on scheduling. Coordination support depends on employer requirements and availability — it does not guarantee selection.",
  },
  {
    id: "no-selection",
    category: "process",
    question: "What if I am not selected after an interview?",
    answer:
      "Selection is decided by the employer. If an interview does not result in selection, the team can continue sharing other relevant opportunities based on your preferences and the scope of your package, subject to availability.",
  },
  {
    id: "share-data",
    category: "privacy",
    question: "How is my information used and shared?",
    answer:
      "Your inquiry details are used to contact you and help with your job search. With your consent, relevant details may be shared with prospective employers for matching and interview coordination. Read the Privacy Policy for details on what is collected and how to request deletion.",
  },
  {
    id: "delete-data",
    category: "privacy",
    question: "How can I ask for my details to be deleted?",
    answer:
      "Send a request through the contact options on the Help Center page (email or WhatsApp once configured) and ask for your inquiry details to be deleted. The team will confirm once the request has been processed.",
  },
  {
    id: "contact",
    category: "general",
    question: "How can I contact the team?",
    answer:
      "You can send a candidate inquiry through the inquiry page, or use the contact options on the Help Center page. Business contact details appear once they have been provided and approved by the owner.",
  },
];

export const allFaqs: FaqItem[] = [...generalFaqs];
