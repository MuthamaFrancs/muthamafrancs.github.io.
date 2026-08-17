/** Central content & links for Francis Muthama — Portfolio */

function publicBasePath() {
  return process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "") ?? "";
}

export function publicAsset(path: string) {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${publicBasePath()}${p}`;
}

export const profile = {
  fullName: "Francis Muthama Musau",
  greeting: "Hi, I'm Francis",
  title: "Software Developer & Systems Thinker",
  headline:
    "I'm a Software Developer with a passion for systems thinking. I design and build full-stack platforms, automated data pipelines, and AI tools.",
  bio: "With a background in Computer Science and Data Analytics, I approach engineering through a systems thinking lens—connecting backend infrastructure, real-time data flows, and intuitive user experiences. I love community, growth, and intentional building.",
  email: "francisfrancs02@gmail.com",
  phoneDisplay: "+254 769 892 579",
  phoneWa: "254769892579",
  github: "https://github.com/MuthamaFrancs",
  githubUsername: "MuthamaFrancs",
  linkedin: "https://www.linkedin.com/in/muthama-francis-5b4b25210/",
  instagram:
    process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://www.instagram.com/_m.sau/",
  cvUrl:
    process.env.NEXT_PUBLIC_CV_URL ??
    "https://docs.google.com/document/d/1cGT19ZYfWyZloZDafufmEOyCONFTQTvW2Dmb8sLnISI/edit?usp=sharing",
  profileImage: publicAsset("/assets/images/profileyaalast.jpeg"),
} as const;

export const navItems = [
  { id: "home", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "tech", label: "Tech" },
  { id: "career", label: "Career" },
  { id: "side-quests", label: "Side Quests" },
  { id: "connect", label: "Connect" },
] as const;

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  problem: string;
  built: string;
  outcome: string;
  description: string;
  tech: string[];
  image: string;
  links: { label: string; href: string; external?: boolean }[];
  badge?: string;
};

export const projects: Project[] = [
  {
    slug: "ramani",
    title: "Ramani.ai",
    tagline: "Event safety & emergency coordination system",
    problem: "Large public events suffer from delayed emergency dispatch and fragmented communication channels.",
    built: "Co-developed an AI-powered event safety platform coordinating real-time responder dispatch and live incident maps.",
    outcome: "Won 1st place in national hackathon and shipped a functional live MVP for event coordinators.",
    description: "Problem: Large public events suffer from delayed emergency dispatch. Built: An AI-powered safety platform coordinating real-time responder dispatch. Outcome: Won 1st place at hackathon and launched live MVP.",
    tech: ["AI / ML", "Systems Design", "Next.js", "Hackathon Winner"],
    image: publicAsset("/assets/images/ramaniai.png"),
    badge: "1st Place Hackathon Winner",
    links: [
      {
        label: "Live MVP",
        href: "https://ramanifest.lovable.app/",
        external: true,
      },
    ],
  },
  {
    slug: "transitrack",
    title: "TransiTrack",
    tagline: "Full-stack transport management platform",
    problem: "Transit operators lacked real-time visibility into route ticketing accuracy and passenger flow analytics.",
    built: "Engineered a full-stack transport management platform with PostgreSQL analytics and scanner validation workflows.",
    outcome: "Streamlined passenger ticket verification speed and provided administrative fleet oversight dashboards.",
    description: "Problem: Transit operators lacked real-time route visibility and ticket validation. Built: Full-stack transit analytics and scanner system with PostgreSQL. Outcome: Improved validation speed and route tracking.",
    tech: ["Node.js", "PostgreSQL", "React", "Systems Architecture"],
    image: publicAsset("/assets/transitrack_dashboard.png"),
    badge: "Full-Stack System",
    links: [
      {
        label: "Live Demo",
        href: "https://transifrontend--transiapp-956b6.us-east4.hosted.app/",
        external: true,
      },
    ],
  },
  {
    slug: "chaiconnect",
    title: "ChaiConnect",
    tagline: "Agricultural & financial transparency system",
    problem: "Smallholder tea farmers faced delayed payouts and lack of payment visibility across supply chains.",
    built: "Architected a digital finance and payment transparency system with direct M-Pesa STK push integrations.",
    outcome: "Awarded Winner at M-Pesa 'Money in Motion' Hackathon (Mar 2026) for agricultural fintech innovation.",
    description: "Problem: Delayed payouts and opaque supply chain records for farmers. Built: Digital payout transparency app integrated with M-Pesa. Outcome: Won 1st Place at M-Pesa Money in Motion Hackathon.",
    tech: ["Fintech", "M-Pesa API", "Node.js", "Payment Gateway"],
    image: publicAsset("/assets/images/chaiconnect.png"),
    badge: "Winner — M-Pesa Money in Motion",
    links: [
      {
        label: "Live Demo",
        href: "https://chaiconnects.vercel.app/",
        external: true,
      },
    ],
  },
];

export type TechCategory = {
  title: string;
  subtitle: string;
  tools: { name: string; slug: string; note?: string }[];
};

export const techCategories: TechCategory[] = [
  {
    title: "Software Engineering & Architecture",
    subtitle: "Designing resilient systems and clean software",
    tools: [
      { name: "TypeScript / JavaScript", slug: "typescript", note: "Core Stack" },
      { name: "Node.js & Express", slug: "nodejs", note: "Backend Services" },
      { name: "PostgreSQL & SQL", slug: "postgresql", note: "Relational DBs" },
      { name: "Systems Thinking", slug: "brain", note: "Architecture" },
    ],
  },
  {
    title: "Data Engineering & Analytics",
    subtitle: "Processing complex datasets into actionable insights",
    tools: [
      { name: "Python", slug: "python", note: "Core Data Language" },
      { name: "Pandas & NumPy", slug: "python", note: "ETL & Analytics" },
      { name: "Tableau & Visualizations", slug: "tableau", note: "Dashboards" },
      { name: "Automated Pipelines", slug: "pipeline", note: "Scripting" },
    ],
  },
  {
    title: "Web & Mobile Development",
    subtitle: "Crafting intuitive, performant user interfaces",
    tools: [
      { name: "React & Next.js", slug: "nextjs", note: "Frontend Framework" },
      { name: "Tailwind CSS", slug: "tailwindcss", note: "Styling" },
      { name: "Flutter & Dart", slug: "flutter", note: "Cross-platform Mobile" },
      { name: "REST & STK APIs", slug: "javascript", note: "Integrations" },
    ],
  },
  {
    title: "DevOps & Developer Tools",
    subtitle: "Tooling and deployment workflows for shipping fast",
    tools: [
      { name: "Git & GitHub", slug: "git", note: "Version Control" },
      { name: "Docker", slug: "docker", note: "Containerization" },
      { name: "Linux CLI", slug: "linux", note: "System Administration" },
      { name: "Vercel & Cloud", slug: "nextjs", note: "Deployment" },
    ],
  },
];

export const education = [
  {
    institution: "Daystar University",
    href: "https://www.daystar.ac.ke/",
    credential: "Bachelor of Applied Computer Science",
    period: "Nov 2026 (Awaiting Graduation)",
    detail: "Specializing in Software Development & Data Systems.",
  },
  {
    institution: "Olkejuado High School",
    href: "https://olkejuadohigh.ac.ke/",
    credential: "Kenya Certificate of Secondary Education (K.C.S.E)",
    period: "Jan 2018 – Apr 2022",
    detail: "Grade: A-",
  },
] as const;

export type Certification = {
  name: string;
  issuer: string;
  issuerHref: string;
  period?: string;
  skills?: string;
};

export const certifications: Certification[] = [
  {
    name: "Data & AI Certificate",
    issuer: "Cyber Shujaa",
    issuerHref: "https://cybershujaa.co.ke/",
  },
  {
    name: "Software Development Certificate",
    issuer: "Modcom Institute of Technology",
    issuerHref: "https://modcom.co.ke/",
  },
  {
    name: "Child Protection & Safeguarding",
    issuer: "Compassion International",
    issuerHref: "https://www.compassion.com/",
  },
  {
    name: "Lead Today Certificate",
    issuer: "Global Leadership Summit",
    issuerHref: "https://globalleadership.org/",
  },
];

export const experience = [
  {
    role: "Data Analytics & Operations Attachee",
    company: "Easy Coach Ltd",
    companyHref: "https://easycoachkenya.com/",
    period: "Sep 2025 – Jan 2026",
    bullets: [
      "Built automated Python reporting pipelines using Pandas, eliminating ~15 hours of manual data entry weekly.",
      "Cleaned and analyzed operational transit datasets to uncover revenue trends and fleet utilization bottlenecks.",
    ],
  },
  {
    role: "PR & Social Media Manager",
    company: "Daystar Information Technology Association",
    companyHref: "https://dita.co.ke/",
    period: "Apr 2024 – May 2025",
    bullets: [
      "Led digital tech campaigns that directly onboarded 750+ students into community workshops and hackathons.",
      "Maintained branding and technical communication across DITA digital channels.",
    ],
  },
  {
    role: "Social Media & Graphics Design Volunteer",
    company: "TechMindsetAI Africa",
    companyHref: "#",
    period: "Volunteer",
    bullets: [
      "Designed digital graphics for AI literacy initiatives reaching youth across East Africa.",
      "Supported community engagement strategies for emerging technology education.",
    ],
  },
] as const;

export const sideQuests = [
  {
    title: "Systems Thinking in Software",
    body: "I approach software engineering as an interconnected system. Understanding how databases, API layers, and user interfaces react to real-world demands allows me to build solutions—that's why I LOVE markers and whiteboards.",
    image: publicAsset("/assets/whiteboard_systems.jpg"),
    imageCaption: "System Architecture Whiteboarding",
  },
  {
    title: "Community Growth & Tech Leadership",
    body: "Having led as the PR for Daystar IT association, I learned that community is key for growth in tech and to build that I have surrounded myself with like-minded peers to steer me in this journey... RKO is that team for me.",
    image: publicAsset("/assets/rko_team.png"),
    imageCaption: "The RKO Team",
  },
  {
    title: "Hackathons & Shipping Under Pressure",
    body: "There's a special rush to building a full MVP in 48 hours. Winning the M-Pesa 'Money in Motion' and national hackathons proved to me that focused systems thinking ships real solutions fast.",
  },
  {
    title: "Acting & Short Films",
    body: "When I am not building systems, you will find me acting—being out there on your screens for short films and many other such sidequests.",
    youtubeId: "7GNGvlB66_o",
    link: {
      label: "Watch on YouTube ↗",
      href: "https://youtu.be/7GNGvlB66_o?si=hSPbUeloTzABsJMe",
    },
  },
] as const;

export function techIconSrc(slug: string) {
  return publicAsset(`/assets/images/tech/${slug}.svg`);
}
