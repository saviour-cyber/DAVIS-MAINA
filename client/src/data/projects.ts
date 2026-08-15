/**
 * Signal Architecture: centralized, factual project narratives with clearly labelled illustrative visuals.
 */
export type Project = {
  id: string;
  slug: string;
  number: string;
  title: string;
  category: string;
  shortDescription: string;
  description: string;
  technologies: string[];
  image?: string;
  gallery: string[];
  problem: string;
  approach: string;
  solution: string;
  features: string[];
  architecture: string[];
  results: string;
  liveUrl?: string;
  githubUrl?: string;
  visualNote: string;
};

export const projects: Project[] = [
  {
    id: "isp-billing",
    slug: "isp-billing-platform",
    number: "01",
    title: "ISP Billing Platform",
    category: "SaaS · Networking · Billing",
    shortDescription:
      "A platform concept for bringing subscriber management, billing, access control, and operational visibility into one deliberate workflow.",
    description:
      "A complete platform direction for managing ISP customers, billing, network access, and supporting infrastructure without fragmenting the operator’s day-to-day view.",
    technologies: ["SaaS", "Networking", "Billing", "RADIUS", "MikroTik"],
    image: "/manus-storage/project-isp-billing_ceda6262.png",
    gallery: ["/manus-storage/project-isp-billing_ceda6262.png"],
    problem:
      "ISP operations commonly require staff to move between customer records, payment status, access configuration, and network observations. The product direction focuses on reducing that operational fragmentation.",
    approach:
      "The work starts by mapping the service lifecycle: customer onboarding, payment state, access provisioning, support context, and infrastructure visibility. The interface then groups those steps around practical operator decisions.",
    solution:
      "A consolidated billing and network-management workspace that makes customer context, access state, and operational actions easier to trace from one place.",
    features: [
      "Subscriber and service account context",
      "Billing-state and payment workflow visibility",
      "Network access and RADIUS-oriented operations",
      "Infrastructure signals surfaced alongside customer records",
    ],
    architecture: ["Web application", "Operational API layer", "Relational data store", "RADIUS and MikroTik integration boundary"],
    results:
      "The system direction creates a more traceable operational workflow, connecting payment state, customer context, and network access without losing the operator’s place.",
    visualNote: "ISP operations interface study · billing, access, and network context in one operating surface.",
  },
  {
    id: "property-management",
    slug: "property-management-platform",
    number: "02",
    title: "Property Management Platform",
    category: "SaaS · Property Operations · Workflows",
    shortDescription:
      "A practical operations workspace for bringing units, rent status, maintenance requests, and property context into a coherent view.",
    description:
      "A product direction for property managers who need a calmer way to understand their portfolio and coordinate the workflows that keep it running.",
    technologies: ["SaaS", "Workflows", "Data Modeling", "UI/UX", "Automation"],
    image: "/manus-storage/project-property-management_427285d4.png",
    gallery: ["/manus-storage/project-property-management_427285d4.png"],
    problem:
      "Portfolio information, rent collection, unit availability, and maintenance follow-up can become disconnected across spreadsheets and conversations. The problem is making the operating picture trustworthy and usable.",
    approach:
      "The interface organizes the product around property-level awareness first, then makes operational decisions visible through collection states, unit context, and maintenance timelines.",
    solution:
      "A centralized property management workspace designed to give teams a coherent, action-oriented view of assets, units, and active operational work.",
    features: [
      "Property and unit portfolio overview",
      "Collection and occupancy state visibility",
      "Maintenance request tracking",
      "Workflow-ready records for managers and teams",
    ],
    architecture: ["Responsive web experience", "Domain-focused data model", "API and workflow layer", "Reporting-ready operational records"],
    results:
      "The product direction gives property, finance, and maintenance work a clearer shared operating picture, so the next action is easier to see and hand off.",
    visualNote: "Property operations interface study · units, collections, and maintenance in a single field of view.",
  },
  {
    id: "pos-platform",
    slug: "pos-platform",
    number: "03",
    title: "Modern POS Platform",
    category: "Business Systems · Inventory · Retail",
    shortDescription:
      "A point-of-sale product direction that balances quick checkout flows with the operational context needed to manage inventory and orders.",
    description:
      "A modern POS platform concept for businesses that need a dependable sales workflow without losing sight of inventory, order state, and back-office operations.",
    technologies: ["PWA", "Business Systems", "Inventory", "APIs", "UI/UX"],
    image: "/manus-storage/project-pos-platform_91b92a05.png",
    gallery: ["/manus-storage/project-pos-platform_91b92a05.png"],
    problem:
      "A sales interface has to be fast at the counter but still connect to the quieter systems behind it: stock, receipts, orders, and management context.",
    approach:
      "The concept isolates the checkout decision from supporting information, then uses compact operational signals to keep the action flow clear instead of turning it into a dashboard.",
    solution:
      "A responsive POS workspace designed around a rapid sales flow, ordered product context, and a visible relationship to inventory operations.",
    features: [
      "Focused checkout workflow",
      "Inventory-aware product context",
      "Order and receipt summary states",
      "Responsive, PWA-oriented interface direction",
    ],
    architecture: ["Progressive web application", "Transaction-oriented API boundary", "Inventory data model", "Responsive UI layer"],
    results:
      "The system direction keeps sales direct at the point of action while retaining the inventory and order context needed to run the wider operation.",
    visualNote: "Retail operations interface study · checkout flow paired with inventory and order context.",
  },
  {
    id: "farm-management",
    slug: "farm-management-platform",
    number: "04",
    title: "Kilimo Hub",
    category: "Agritech · Field Systems · Planning",
    shortDescription:
      "An agritech platform concept for giving farm teams a more useful, connected view of work plans, field records, resources, and operational follow-through.",
    description:
      "A practical agritech product direction organized around the everyday decisions that connect planning, field activities, inputs, and records.",
    technologies: ["Operations", "PWA", "Automation", "Data Modeling", "UI/UX"],
    gallery: [],
    problem:
      "Field work, input records, operational plans, and farm observations are often captured inconsistently. The core problem is designing a system that accommodates practical work while making information reliable enough to use.",
    approach:
      "The direction begins with the working rhythm of a farm team, translating key activities into simple records and a clear, mobile-aware operational overview.",
    solution:
      "A farm operations workspace concept that connects plans, field updates, inputs, and traceable records through a deliberately simple workflow.",
    features: [
      "Field and activity records",
      "Planning and resource workflow direction",
      "Mobile-aware operational capture",
      "Foundations for automation and forecasting experiments",
    ],
    architecture: ["PWA-first interface", "Operational record model", "Workflow and automation layer", "Reporting-ready data foundation"],
    results:
      "The concept turns scattered field information into a more useful operational view, designed to make work plans, records, and follow-through easier to connect.",
    visualNote: "Farm operations concept study · field planning, record flows, and mobile-aware work rhythms.",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string) {
  const currentIndex = projects.findIndex((project) => project.slug === slug);
  return projects[(currentIndex + 1) % projects.length];
}
