import {
  ClipboardCheck,
  ClipboardList,
  FileSpreadsheet,
  FolderKanban,
  Globe,
  Headset,
  ListChecks,
  MapPin,
  MessageSquareText,
  PhoneCall,
  RadioTower,
  UsersRound,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { CategoryGroup, JobCategory } from "../types";

/**
 * BPO job categories supported by the service.
 * These describe the kinds of roles we assist with — they are NOT vacancy
 * listings, and no counts or availability claims are made.
 */

export const categoryGroups: CategoryGroup[] = [
  {
    id: "customer-interaction",
    title: "Customer Interaction",
    description:
      "Roles that focus on speaking or writing with customers — on calls, chat, email and messaging channels.",
  },
  {
    id: "operations-administration",
    title: "Operations & Administration",
    description:
      "Behind-the-scenes roles that keep processes moving: back-office work, data handling, coordination and admin support.",
  },
  {
    id: "leadership-supervision",
    title: "Leadership & Supervision",
    description:
      "For experienced candidates ready to guide teams — leading agents, supervising processes and coordinating support floors.",
  },
];

function category(
  data: Omit<JobCategory, "icon"> & { icon: LucideIcon },
): JobCategory {
  return data;
}

export const jobCategories: JobCategory[] = [
  category({
    id: "customer-support",
    name: "Customer Support",
    shortName: "Customer Support",
    group: "customer-interaction",
    summary: "Help customers resolve queries, issues and requests across calls, chat and email.",
    description:
      "Customer support roles are the front line of BPO operations. You assist customers with questions, complaints, orders and account issues over phone, chat or email, following the process and quality guidelines set by the employer.",
    typicalWork: [
      "Answering customer queries over calls, chat or email",
      "Recording issues accurately in the employer's support system",
      "Following process and quality guidelines",
      "Escalating complex cases to the right internal team",
    ],
    icon: Headset,
    featuredOnHome: true,
  }),
  category({
    id: "domestic-bpo",
    name: "Domestic BPO",
    shortName: "Domestic BPO",
    group: "customer-interaction",
    summary: "Serve customers within India across local languages and regional markets.",
    description:
      "Domestic BPO roles handle customers based in India. Depending on the employer and process, support may be delivered in Hindi, English or regional languages across calls, chat and back-office tasks.",
    typicalWork: [
      "Supporting customers based in India",
      "Working in Hindi, English or regional languages",
      "Handling inbound or outbound customer interactions",
      "Meeting daily quality and productivity targets",
    ],
    icon: MapPin,
    featuredOnHome: true,
  }),
  category({
    id: "international-bpo",
    name: "International BPO",
    shortName: "International BPO",
    group: "customer-interaction",
    summary: "Support global customers, often on night or rotating shifts, with strong English communication.",
    description:
      "International BPO roles serve customers based outside India. These roles usually need clear English communication and comfort with night or rotating shifts, depending on the employer's process and time zone.",
    typicalWork: [
      "Supporting customers in overseas markets",
      "Communicating clearly in English",
      "Working night or rotating shifts where required",
      "Adapting to international process and culture norms",
    ],
    icon: Globe,
    featuredOnHome: true,
  }),
  category({
    id: "voice-process",
    name: "Voice Process",
    shortName: "Voice Process",
    group: "customer-interaction",
    summary: "Handle inbound and outbound customer calls with clear, confident communication.",
    description:
      "Voice process roles are phone-based customer interactions — inbound support, outbound follow-ups, surveys or collections, depending on the employer. Clear spoken communication and call handling are the core skills.",
    typicalWork: [
      "Handling inbound customer calls",
      "Making outbound calls for follow-ups or updates",
      "Following call scripts and process guidelines",
      "Maintaining call quality and compliance standards",
    ],
    icon: PhoneCall,
    featuredOnHome: true,
  }),
  category({
    id: "non-voice-process",
    name: "Non-Voice Process",
    shortName: "Non-Voice Process",
    group: "customer-interaction",
    summary: "Support customers through chat, email and back-office tickets — no phone calls.",
    description:
      "Non-voice process roles handle customer queries through chat, email, social media or ticketing systems. These roles suit candidates with good written communication and attention to detail.",
    typicalWork: [
      "Responding to customer queries via chat and email",
      "Managing tickets in the employer's support tools",
      "Writing clear, accurate and polite responses",
      "Maintaining quality and turnaround-time targets",
    ],
    icon: MessageSquareText,
    featuredOnHome: true,
  }),
  category({
    id: "telecom-support",
    name: "Telecom Support",
    shortName: "Telecom Support",
    group: "customer-interaction",
    summary: "Assist telecom customers with plans, billing, connectivity and service requests.",
    description:
      "Telecom support roles focus on customers of telecom service providers — helping with plans, billing questions, service activation, connectivity issues and general account support.",
    typicalWork: [
      "Assisting customers with plans and billing queries",
      "Supporting service activation and connectivity issues",
      "Recording service requests and complaints",
      "Coordinating with technical teams where needed",
    ],
    icon: RadioTower,
    featuredOnHome: true,
  }),
  category({
    id: "back-office-operations",
    name: "Back-Office Operations",
    shortName: "Back-Office Operations",
    group: "operations-administration",
    summary: "Process documents, orders and records that keep client operations running.",
    description:
      "Back-office operations roles handle the processing work behind customer-facing services — verifying documents, updating records, processing orders and maintaining the employer's systems accurately.",
    typicalWork: [
      "Processing documents, orders and records",
      "Updating client systems with accurate data",
      "Following standard operating procedures",
      "Meeting accuracy and turnaround targets",
    ],
    icon: FolderKanban,
    featuredOnHome: true,
  }),
  category({
    id: "administration",
    name: "Administration",
    shortName: "Administration",
    group: "operations-administration",
    summary: "Support office and process administration — records, reports, scheduling and coordination.",
    description:
      "Administration roles keep an office or process running smoothly. Work typically includes maintaining records, preparing reports, managing schedules, handling correspondence and supporting the wider team.",
    typicalWork: [
      "Maintaining records, files and reports",
      "Managing schedules and correspondence",
      "Supporting team coordination and communication",
      "Handling routine office and process tasks",
    ],
    icon: ClipboardList,
    featuredOnHome: true,
  }),
  category({
    id: "data-processing",
    name: "Data Processing",
    shortName: "Data Processing",
    group: "operations-administration",
    summary: "Enter, verify and maintain data with speed and accuracy in a BPO environment.",
    description:
      "Data processing roles in BPO settings focus on entering, validating and maintaining information in client systems. These roles need accuracy, typing speed and comfort with spreadsheets or internal tools.",
    typicalWork: [
      "Entering and verifying data in client systems",
      "Checking records for completeness and accuracy",
      "Working with spreadsheets and internal tools",
      "Meeting daily targets with high accuracy",
    ],
    icon: FileSpreadsheet,
    featuredOnHome: false,
  }),
  category({
    id: "operations-coordination",
    name: "Operations Coordination",
    shortName: "Operations Coordination",
    group: "operations-administration",
    summary: "Coordinate between teams, track process status and keep workflows on schedule.",
    description:
      "Operations coordination roles connect different teams within a BPO process. You track workflow status, share updates, resolve bottlenecks and help ensure service levels stay on track.",
    typicalWork: [
      "Tracking process status and pending items",
      "Coordinating between teams and shifts",
      "Preparing status updates and reports",
      "Helping resolve workflow bottlenecks",
    ],
    icon: Workflow,
    featuredOnHome: true,
  }),
  category({
    id: "team-leader",
    name: "Team Leader",
    shortName: "Team Leader",
    group: "leadership-supervision",
    summary: "Guide a team of agents, support their performance and manage day-to-day floor operations.",
    description:
      "Team leader roles supervise a group of customer support agents. Responsibilities typically include day-to-day floor management, performance tracking, coaching and ensuring the team meets service levels.",
    typicalWork: [
      "Guiding a team of support agents",
      "Tracking team performance and quality",
      "Coaching and supporting team members",
      "Managing shift and service-level requirements",
    ],
    icon: UsersRound,
    featuredOnHome: true,
  }),
  category({
    id: "process-supervisor",
    name: "Process Supervisor",
    shortName: "Process Supervisor",
    group: "leadership-supervision",
    summary: "Oversee an entire process or workflow, its quality and its adherence to service levels.",
    description:
      "Process supervisor roles oversee a complete BPO process — its quality, productivity and compliance. Supervisors coordinate between the team, the client's requirements and the internal management.",
    typicalWork: [
      "Overseeing process quality and productivity",
      "Ensuring adherence to service levels and process rules",
      "Coordinating between the team and management",
      "Reviewing reports and process performance",
    ],
    icon: ClipboardCheck,
    featuredOnHome: false,
  }),
  category({
    id: "support-team-coordinator",
    name: "Customer Support Team Coordinator",
    shortName: "Support Team Coordinator",
    group: "leadership-supervision",
    summary: "Keep support teams organised — schedules, communications and day-to-day coordination.",
    description:
      "Customer support team coordinator roles support both agents and team leads — helping with scheduling, communication across shifts, information flow and day-to-day coordination of the support floor.",
    typicalWork: [
      "Coordinating schedules and shift communications",
      "Keeping team information and updates organised",
      "Supporting team leads with day-to-day tasks",
      "Ensuring smooth handovers between shifts",
    ],
    icon: ListChecks,
    featuredOnHome: false,
  }),
];

/** Data-processing is listed under operations on the categories page. */
export const homeFeaturedCategories = jobCategories.filter((c) => c.featuredOnHome);

export function getCategoryById(id: string): JobCategory | undefined {
  return jobCategories.find((c) => c.id === id);
}

export function getCategoryName(id: string): string | undefined {
  return getCategoryById(id)?.name;
}

export function getCategoriesByGroup(groupId: JobCategory["group"]): JobCategory[] {
  return jobCategories.filter((c) => c.group === groupId);
}

/** "I'm not sure yet" helper option used in inquiry selects. */
export const unsureCategoryOption = {
  id: "not-sure",
  label: "Not sure yet — help me choose",
} as const;
