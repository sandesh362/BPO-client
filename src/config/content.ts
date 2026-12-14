/**
 * Editable page copy. Keep marketing text here so the owner (or a developer)
 * can update headlines, steps, benefits and about-page content in one place.
 *
 * Copy rules: no invented statistics, no guaranteed-placement claims, no
 * employer names, no dates or credentials until the owner supplies them.
 */

export const homeContent = {
  hero: {
    eyebrow: "Your next career move starts here",
    title: "Find Your Place in the BPO Industry.",
    subtitle:
      "Explore relevant BPO career opportunities and get personalized assistance with job matching, interview coordination, and your next career move.",
    primaryCta: "Explore Job Assistance",
    secondaryCta: "View Our Packages",
    /**
     * Hero visual "path" card — explains the journey in three beats.
     * Keep in sync with the How It Works section wording.
     */
    journey: [
      { step: "01", label: "Tell us about yourself" },
      { step: "02", label: "Get matched with opportunities" },
      { step: "03", label: "Receive interview assistance" },
    ],
    photoAlt:
      "A customer support professional wearing a headset, smiling at a bright BPO office desk with colleagues working in the background",
  },
  categories: {
    eyebrow: "Role categories",
    title: "Explore BPO Career Opportunities",
    subtitle:
      "Discover roles across customer support, operations, administration, and more.",
    cardCta: "Enquire About Roles",
    note:
      "Categories describe the kinds of BPO roles we assist with. Specific vacancies and employer details are shared only when they are verified and available.",
  },
  howItWorks: {
    eyebrow: "How it works",
    title: "A clear path from inquiry to interview.",
    subtitle:
      "Three simple steps — no confusing forms, no hidden promises. You always know what happens next.",
    steps: [
      {
        number: "01",
        title: "Tell Us About Yourself",
        description:
          "Share your preferred role, experience, location and contact details through the inquiry form.",
        detail: "Takes about two minutes",
      },
      {
        number: "02",
        title: "Get Matched With Opportunities",
        description:
          "We review your preferences and identify relevant opportunities where available.",
        detail: "Based on employer requirements",
      },
      {
        number: "03",
        title: "Receive Interview Assistance",
        description:
          "Receive assistance appropriate to your package — including interview information and coordination where available.",
        detail: "Depends on your selected package",
      },
    ],
    disclaimer:
      "Assistance depends on employer requirements and your eligibility. Selection is always decided by the employer — no package guarantees a job.",
  },
  packages: {
    eyebrow: "Service packages",
    title: "Choose the level of support that fits you.",
    subtitle:
      "Start small or get more personalized help. Every package is explained clearly before you commit — prices are starting points and easy to adjust.",
    compareCta: "Compare all packages",
    note:
      "Online payment is not available on this website yet. Send an inquiry and the team will confirm the package scope and payment options with you.",
  },
  whyChooseUs: {
    eyebrow: "Why candidates choose us",
    title: "Honest help, focused on BPO roles.",
    subtitle:
      "We do one thing — help candidates navigate BPO career opportunities — and we do it transparently.",
    benefits: [
      {
        id: "bpo-focused",
        title: "BPO-focused assistance",
        description:
          "Guidance only for BPO and related non-IT operational roles — no unrelated listings.",
      },
      {
        id: "role-matching",
        title: "Role-based opportunity matching",
        description:
          "Your preferred role, location and experience guide which opportunities are reviewed for you.",
      },
      {
        id: "freshers-experienced",
        title: "Freshers and experienced candidates",
        description:
          "Support is structured for people starting out as well as those making their next move.",
      },
      {
        id: "interview-coordination",
        title: "Interview coordination assistance",
        description:
          "Help with interview information and scheduling coordination where available.",
      },
      {
        id: "whatsapp",
        title: "Simple communication via WhatsApp",
        description:
          "Ask questions and get updates through WhatsApp click-to-chat once the business number is live.",
      },
      {
        id: "clear-packages",
        title: "Clear package information",
        description:
          "What each package includes — and what it does not — is shown upfront.",
      },
      {
        id: "simple-inquiry",
        title: "Straightforward inquiry process",
        description:
          "One short form. No account creation, no long signup, no unnecessary documents.",
      },
    ],
  },
  closingCta: {
    eyebrow: "Start the conversation",
    title: "Your Next Opportunity Could Start With One Conversation.",
    subtitle:
      "Tell us about your preferred BPO role and let our team guide you through the next steps.",
    primaryCta: "Get Job Assistance",
    whatsappCta: "Chat on WhatsApp",
  },
} as const;

export const categoriesPageContent = {
  eyebrow: "Job categories",
  title: "BPO roles we assist with.",
  subtitle:
    "Roles are grouped by the type of work. Pick the category closest to your interest and send an inquiry — the form will open with that category preselected.",
  note:
    "This page is a guide to role categories, not a live job board. Actual vacancies, employer details and job listings are shared only when they are approved and supported by real data.",
  groupCta: "Enquire About Roles",
} as const;

export const packagesPageContent = {
  eyebrow: "Packages & pricing",
  title: "Simple packages. Clearly explained.",
  subtitle:
    "Every package covers job assistance, matching support and interview coordination according to its scope. Choose the level of support you need — you can confirm the details with the team before making any payment.",
  disclaimer:
    "Prices are starting points and features are proposed inclusions — final scope is confirmed with you before you commit. Actual opportunities depend on employer requirements and candidate eligibility. No package guarantees employment or selection.",
  compareTitle: "Compare packages",
  compareSubtitle:
    "A feature-by-feature view. “Where available” and similar qualifiers apply — the exact scope is confirmed with you before you choose.",
  faqTitle: "Package questions, answered",
  helpTitle: "Still unsure which package fits?",
  helpText:
    "Send an inquiry with your preference — or choose “Not sure yet” — and the team will suggest an honest starting point.",
} as const;

export const inquiryPageContent = {
  eyebrow: "Candidate inquiry",
  title: "Let's Find the Right Opportunity for You.",
  subtitle:
    "Share a few details so we can understand your career preferences and help you explore relevant BPO opportunities.",
  asideTitle: "What happens after you submit",
  asideSteps: [
    "We review your preferred role, location, experience and package.",
    "We contact you using the details you shared to discuss the next steps.",
    "If you choose a package, the scope is confirmed with you before anything else.",
  ],
  asideNote:
    "Submitting an inquiry is free and does not commit you to a paid package.",
} as const;

export const helpPageContent = {
  eyebrow: "Help Center & Contact",
  title: "Questions? We're here to help you take the next step.",
  subtitle:
    "Find answers to common questions, or reach out through the contact option that suits you.",
  contactTitle: "Contact options",
  contactSubtitle:
    "Contact details are shown only once they are confirmed and provided by the business owner.",
  guideTitle: "How to request assistance",
  guideSteps: [
    {
      title: "Send an inquiry",
      description:
        "Fill in the inquiry form with your preferred role, location and experience.",
    },
    {
      title: "Wait for our reply",
      description:
        "The team reviews your details and contacts you on your mobile number or email.",
    },
    {
      title: "Confirm your preferences",
      description:
        "Discuss suitable opportunities and, if you want, the package that fits your needs.",
    },
  ],
  faqTitle: "Frequently asked questions",
} as const;

export const aboutPageContent = {
  eyebrow: "About us",
  title: "Helping candidates navigate BPO careers — honestly.",
  lead:
    "We exist to make the path into the BPO industry clearer. Our work is simple: understand what a candidate is looking for, identify relevant opportunities where they exist, and support the candidate through the interview process.",
  mission: {
    title: "Our mission",
    body: "Our mission is to help candidates navigate BPO employment opportunities and receive dependable assistance throughout the interview process — with clear expectations at every step.",
  },
  whatWeDo: {
    title: "What we do",
    points: [
      {
        title: "Identify relevant opportunities",
        description:
          "We work with employers and recruitment partners to identify vacancies that match a candidate's preferred role, location and experience.",
      },
      {
        title: "Support your application",
        description:
          "We help you understand the application process, prepare the information employers typically ask for, and apply confidently.",
      },
      {
        title: "Coordinate interviews",
        description:
          "Based on your selected package and employer requirements, we help share interview information and coordinate scheduling where available.",
      },
    ],
  },
  principles: {
    title: "How we work",
    items: [
      {
        title: "Honest expectations",
        description:
          "Your chances always depend on employer requirements and your eligibility. We never promise a job or a selection.",
      },
      {
        title: "BPO only",
        description:
          "Our guidance is focused on BPO and related non-IT operational roles — not software or unrelated technical careers.",
      },
      {
        title: "Your data, your consent",
        description:
          "Candidate details are shared with prospective employers only with your consent, and you can ask for them to be deleted.",
      },
    ],
  },
  imageAlt:
    "Two professionals reviewing a career brochure and notebook together at a bright office table",
  /**
   * PLACEHOLDER details shown as clearly marked internal placeholders until
   * the owner supplies approved information.
   */
  placeholders: [
    { label: "Business legal name", value: "" },
    { label: "Founding year & background", value: "" },
    { label: "Founder / team details", value: "" },
    { label: "Registered city / service areas", value: "" },
    { label: "Employer & recruitment partners", value: "" },
  ],
  closingCta: {
    title: "Want to see if we can help with your BPO search?",
    text: "Send an inquiry with your preferred role and location — there is no charge for asking.",
    primaryCta: "Start an Inquiry",
    secondaryCta: "See Packages",
  },
} as const;

export const legalContent = {
  draftNotice:
    "Draft template: this page provides a general draft for review and must be adapted to the business's actual practices and reviewed by a qualified professional before launch. Its presence here does not by itself make the business legally compliant.",
  lastUpdatedLabel: "Draft version",
} as const;
