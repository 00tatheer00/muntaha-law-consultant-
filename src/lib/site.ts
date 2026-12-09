// Single source of truth for the firm's details. Change a value here and it
// updates everywhere on the site (header, footer, contact page, SEO data).

export const firm = {
  name: "Muntaha Law Consultants",
  shortName: "Muntaha",
  tagline: "Pharmaceutical & Regulatory Law",
  founded: 2003,
  description:
    "Muntaha Law Consultants — Pakistan's focused legal counsel for pharmaceutical, nutraceutical, herbal and homeopathic regulatory law since 2003. Representation before DRAP, Drug Courts, Provincial Quality Control Boards and the High Courts.",
  url: "https://www.muntahalc.com",
  websiteDisplay: "www.muntahalc.com",
  principal: "Shahin Shah",
  principalTitle: "Advocate High Court",
  email: "postshaheen@gmail.com",
  whatsapp: "+92 331 33 33 131",
  whatsappE164: "923313333131",
  address: {
    line1: "Office # 3, 2nd Floor, Bilal Tower",
    line2: "Opp. Sarki Gate, Circular Road",
    city: "Peshawar",
    region: "Khyber Pakhtunkhwa",
    country: "Pakistan",
  },
  hours: "Monday – Friday, 9:00 AM – 6:00 PM PKT",
  // Set this to the founder's LinkedIn profile URL to show the link; leave
  // empty to hide it.
  linkedin: "",
  mapQuery: "Bilal Tower, Sarki Gate, Circular Road, Peshawar, Pakistan",
} as const;

export const whatsappLink = (text?: string) =>
  `https://wa.me/${firm.whatsappE164}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const fullAddress = `${firm.address.line1}, ${firm.address.line2}, ${firm.address.city}, ${firm.address.country}`;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/practice-areas", label: "Practice Areas" },
  { href: "/team", label: "Our Team" },
  { href: "/contact", label: "Contact" },
] as const;

export const forums = [
  "Drug Regulatory Authority of Pakistan",
  "Drug Courts of Pakistan",
  "Provincial Quality Control Boards",
  "High Court Appellate Proceedings",
  "DRAP Registration & Pricing Boards",
  "GMP Compliance Advisory",
];

export type PracticeArea = {
  slug: string;
  number: string;
  title: string;
  short: string;
  summary: string;
  overview: string;
  services: string[];
  clients: string[];
  icon: "pill" | "leaf" | "flask" | "drop" | "scale";
  /** Signature gradient (Tailwind classes) and glow colour for this area. */
  accent: string;
  glow: string;
};

export const practiceAreas: PracticeArea[] = [
  {
    slug: "pharmaceutical",
    number: "01",
    title: "Pharmaceutical Law",
    short: "Licensing, registration, pricing and Drug Court defence for manufacturers and distributors.",
    summary:
      "Comprehensive counsel on licensing, product registration, and import/export permits. We represent manufacturers and distributors before DRAP and Drug Courts in pricing disputes, GMP compliance matters, and M&A transactions involving pharmaceutical licensing agreements.",
    overview:
      "Our pharmaceutical practice covers the full regulatory lifecycle — from initial product registration and licensing through to complex Drug Court litigation and M&A transactions. We represent manufacturers, importers, and distributors before DRAP, Drug Courts, and Provincial Quality Control Boards across Pakistan.",
    services: [
      "Drug registration and renewal before DRAP",
      "Import and export permit applications",
      "Drug Court litigation and enforcement defence",
      "Pricing committee disputes and appeals",
      "GMP compliance advisory and audit preparation",
      "Pharmaceutical M&A and licensing agreements",
    ],
    clients: ["Manufacturers", "Importers & exporters", "Distributors", "Contract manufacturers"],
    icon: "pill",
    accent: "from-violet-500 via-indigo-500 to-blue-500",
    glow: "#7c4dff",
  },
  {
    slug: "nutraceuticals",
    number: "02",
    title: "Nutraceuticals Law",
    short: "Enlistment, labelling and health-claim compliance for supplements and functional foods.",
    summary:
      "Guidance on product enlistment, registration pathways, and labelling compliance for dietary supplements and functional foods. We resolve classification disputes and draft contract manufacturing and distribution agreements tailored to Pakistan's regulatory framework.",
    overview:
      "Nutraceutical and dietary supplement companies face unique classification and labelling challenges under Pakistan's regulatory framework. We guide clients through product enlistment, health-claim compliance, and dispute resolution before DRAP and allied regulatory bodies.",
    services: [
      "Product enlistment and registration strategy",
      "Labelling and health-claim compliance review",
      "Product classification dispute resolution",
      "Contract manufacturing agreements",
      "Distribution and franchise agreements",
      "Regulatory gap analysis for new product launches",
    ],
    clients: ["Supplement brands", "Functional food producers", "Importers", "New market entrants"],
    icon: "drop",
    accent: "from-amber-400 via-orange-500 to-rose-500",
    glow: "#f97316",
  },
  {
    slug: "herbal",
    number: "03",
    title: "Herbal Products Law",
    short: "Licensing, classification and enforcement defence for herbal medicine makers.",
    summary:
      "Specialised representation for herbal medicine manufacturers navigating licensing requirements, product registration, and classification guidance. We defend against enforcement actions and assist with export documentation for international markets.",
    overview:
      "Herbal medicine manufacturers operate within a distinct regulatory framework requiring specialised licensing, product registration, and classification guidance. We defend against enforcement actions and assist with export documentation for international markets.",
    services: [
      "Herbal manufacturing licence applications",
      "Product registration and formulation review",
      "Classification and scheduling guidance",
      "Enforcement and seizure defence",
      "Export documentation and compliance",
      "Provincial Quality Control Board representation",
    ],
    clients: ["Herbal manufacturers", "Tibb & Unani producers", "Exporters", "Distributors"],
    icon: "leaf",
    accent: "from-emerald-400 via-teal-500 to-cyan-500",
    glow: "#14b8a6",
  },
  {
    slug: "homeopathic",
    number: "04",
    title: "Homeopathic Law",
    short: "Licensing, quality control and advertising compliance for homeopathic enterprises.",
    summary:
      "Dedicated counsel for homeopathic manufacturers, practitioners, and clinics on licensing, product registration, and quality control standards. We provide litigation support and ensure advertising and promotional materials meet regulatory requirements.",
    overview:
      "We provide dedicated counsel for homeopathic manufacturers, practitioners, and clinics — covering licensing, product registration, quality control standards, and advertising compliance across Pakistan.",
    services: [
      "Homeopathic manufacturing licences",
      "Product registration and potency claims",
      "Quality control dispute resolution",
      "Advertising and promotional compliance",
      "Clinic and practitioner licensing support",
      "Drug Court and appellate litigation",
    ],
    clients: ["Homeopathic manufacturers", "Clinics", "Practitioners", "Pharmacies"],
    icon: "flask",
    accent: "from-sky-400 via-blue-500 to-indigo-500",
    glow: "#3b82f6",
  },
  {
    slug: "drap",
    number: "05",
    title: "DRAP Matters",
    short: "Full-spectrum representation before DRAP boards, Drug Courts and the High Courts.",
    summary:
      "Full-spectrum representation before DRAP's Registration Board, Pricing Committee, and Appellate Board. From routine regulatory filings to complex Drug Court litigation and constitutional challenges before the High Courts — we handle matters at every level.",
    overview:
      "DRAP Matters encompasses our full-spectrum representation before the Drug Regulatory Authority of Pakistan — from routine filings to complex appellate proceedings and constitutional challenges before the High Courts.",
    services: [
      "Registration Board hearings and appeals",
      "Pricing Committee representation",
      "Appellate Board proceedings",
      "Drug Court prosecution and defence",
      "Judicial review petitions",
      "Constitutional challenges before the High Courts",
    ],
    clients: ["Registration holders", "Applicants", "Licensees facing enforcement", "Appellants"],
    icon: "scale",
    accent: "from-fuchsia-500 via-pink-500 to-rose-500",
    glow: "#ec4899",
  },
];

export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  focus: string;
  photo?: string;
  accent: string;
  bio: string[];
  expertise: string[];
};

export const team: TeamMember[] = [
  {
    slug: "shaheen-shah",
    accent: "from-violet-500 to-fuchsia-500",
    name: "Shahin Shah",
    role: "Advocate High Court",
    focus: "Founder · Former Drug Court Prosecutor",
    photo: "/team/shaheen-shah.jpg",
    bio: [
      "Shahin Shah is an Advocate of the High Court and Founder of Muntaha Law Consultants. After serving as a Prosecutor in the Drug Court, he transitioned to private practice with a singular focus on pharmaceutical and regulatory law.",
      "Over twenty years, he has represented manufacturers, importers, and distributors before DRAP, Drug Courts, Provincial Quality Control Boards, and the High Courts. His dual perspective — prosecution and defence — is the firm's defining strategic advantage.",
    ],
    expertise: [
      "Drug Court Litigation",
      "DRAP Registration & Appeals",
      "GMP Compliance",
      "Pricing Disputes",
      "Enforcement Defence",
    ],
  },
  {
    slug: "amna-raza",
    accent: "from-fuchsia-500 via-pink-500 to-orange-400",
    name: "Amna Raza",
    role: "Senior Associate",
    focus: "DRAP & Regulatory Affairs",
    bio: [
      "Amna Raza serves as Senior Associate and heads the firm's DRAP regulatory practice. She advises clients on product registration pathways, pricing committee proceedings, and compliance frameworks under Pakistan's drug laws.",
      "Amna regularly appears before DRAP's Registration Board and Appellate Board on behalf of domestic and international pharmaceutical clients.",
    ],
    expertise: ["Product Registration", "Pricing Committee", "Appellate Board", "Import Permits", "Label Compliance"],
  },
  {
    slug: "hassan-malik",
    accent: "from-indigo-500 via-blue-500 to-cyan-400",
    name: "Hassan Malik",
    role: "Associate",
    focus: "Drug Court Litigation",
    bio: [
      "Hassan Malik focuses on Drug Court litigation and regulatory enforcement defence. He represents clients facing prosecution, product seizures, and quality control actions across Pakistan's provincial boards.",
      "Hassan also handles judicial review and appellate matters arising from regulatory decisions.",
    ],
    expertise: ["Drug Court Defence", "Seizure Actions", "QC Board Proceedings", "Appellate Litigation", "Judicial Review"],
  },
  {
    slug: "sara-khawaja",
    accent: "from-emerald-400 via-teal-500 to-sky-500",
    name: "Sara Khawaja",
    role: "Legal Advisor",
    focus: "Compliance & Licensing",
    bio: [
      "Sara Khawaja advises clients in the nutraceutical, herbal, and homeopathic sectors on licensing, product enlistment, and labelling compliance.",
      "She drafts contract manufacturing and distribution agreements and conducts regulatory gap analyses for companies entering the Pakistani market.",
    ],
    expertise: ["Product Enlistment", "Labelling Compliance", "Manufacturing Agreements", "Herbal Licensing", "Market Entry Strategy"],
  },
];

export const sectors = [
  { title: "Pharmaceutical Manufacturers", text: "Licensing, registration, GMP and pricing matters across the product lifecycle." },
  { title: "Importers & Exporters", text: "Import permits, export documentation and cross-border compliance." },
  { title: "Distributors & Pharmacies", text: "Distribution agreements, enforcement defence and seizure actions." },
  { title: "Nutraceutical Brands", text: "Enlistment, classification and health-claim compliance." },
  { title: "Herbal & Unani Producers", text: "Manufacturing licences, formulation review and QC board matters." },
  { title: "Homeopathic Clinics", text: "Clinic, practitioner and product licensing, advertising compliance." },
];

export const process = [
  { step: "01", title: "Confidential consultation", text: "Tell us about your matter by phone, WhatsApp or the inquiry form. Every conversation is treated in strict confidence." },
  { step: "02", title: "Regulatory assessment", text: "We review the notices, licences, registrations and records involved, and identify the forum and the deadlines that apply." },
  { step: "03", title: "Strategy & advice", text: "You receive clear, practical guidance on your options — drawing on experience from both prosecution and defence." },
  { step: "04", title: "Representation", text: "We act for you before DRAP, the Drug Courts, Provincial Quality Control Boards and the High Courts, through to resolution." },
];

export const faqs = [
  {
    q: "Which forums do you appear before?",
    a: "We represent clients before the Drug Regulatory Authority of Pakistan (including its Registration Board, Pricing Committee and Appellate Board), the Drug Courts, Provincial Quality Control Boards, and in appellate and constitutional proceedings before the High Courts.",
  },
  {
    q: "Do you act for clients outside Peshawar?",
    a: "Yes. Our office is in Peshawar, and we represent clients in regulatory matters throughout Pakistan.",
  },
  {
    q: "Which industries do you work with?",
    a: "Our practice is focused on pharmaceutical, nutraceutical, herbal and homeopathic enterprises — manufacturers, importers, exporters, distributors, clinics and practitioners.",
  },
  {
    q: "How do I book a consultation?",
    a: "Send us a message through the inquiry form, message us on WhatsApp, or email us. Please include a short description of your matter and any deadlines you are facing.",
  },
  {
    q: "I have received a notice or my products have been seized. What should I do?",
    a: "Contact us as early as possible and keep copies of every document you have received. Regulatory and court proceedings often carry strict timelines, so early advice matters.",
  },
  {
    q: "Is my inquiry confidential?",
    a: "Yes. Inquiries are read only by the firm and used solely to respond to you. Sending an inquiry does not by itself create a lawyer–client relationship.",
  },
];
