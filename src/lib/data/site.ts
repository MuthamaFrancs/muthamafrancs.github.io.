/** Central content & links — adjust URLs here or via NEXT_PUBLIC_* env vars. */

/** Prefix for static files under `public/` when using GitHub Pages `/<repo>/`. */
function publicBasePath() {
  return process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "") ?? "";
}

function publicAsset(path: string) {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${publicBasePath()}${p}`;
}

export const profile = {
  fullName: "Muthama Francis Musau",
  shortName: "Hi I'm Francis",
  title: " a Digital Marketer & Data Analyst",
  headline:
    "I'm a creative Computer Science graduate specializing in Data Analytics and Digital Marketing. I transform marketing data into actionable insights to improve customer engagement.",
  bio: "I blend technical proficiency in Python and automation with a passion for digital storytelling. I have a proven track record of driving community growth and backing campaigns with actionable insights.",
  email: "francisfrancs02@gmail.com",
  phoneDisplay: "+254 769 892 579",
  phoneWa: "254769892579",
  github: "https://github.com/MuthamaFrancs",
  githubUsername: "MuthamaFrancs",
  linkedin: "https://www.linkedin.com/in/muthama-francis-5b4b25210/",
  /** Replace in .env.local with your real Instagram URL */
  instagram:
    process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://www.instagram.com/",
  cvUrl:
    process.env.NEXT_PUBLIC_CV_URL ??
    "https://docs.google.com/document/d/1cGT19ZYfWyZloZDafufmEOyCONFTQTvW2Dmb8sLnISI/edit?usp=sharing",
  /** File must live in `public/assets/images/` (see also `assets/images/` in repo). */
  profileImage: publicAsset("/assets/images/profileyaalast.jpeg"),
} as const;

export const navItems = [
  { id: "home", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "tech", label: "Tech" },
  { id: "career", label: "Career" },
  { id: "side-quests", label: "Side quests" },
  { id: "connect", label: "Connect" },
] as const;

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  image: string;
  links: { label: string; href: string; external?: boolean }[];
  badge?: string;
};

/** Ordered for impact: innovation → recognition → depth → community → mobile. */
export const projects: Project[] = [
  {
    slug: "ramani",
    title: "Ramani.ai",
    tagline: "Event safety & emergency coordination",
    description:
      "Co-developed an AI-powered event safety platform and hackathon winner. It improves incident response and communication during events.",
    tech: ["AI", "Startup MVP", "Hackathon Winner"],
    image: publicAsset("/assets/images/ramaniai.png"),
    badge: "Startup · Hackathon winner",
    links: [
      {
        label: "Live MVP",
        href: "https://ramanifest.lovable.app/",
        external: true,
      },
    ],
  },
  {
    slug: "python-automation",
    title: "Python Marketing Data Automation",
    tagline: "Automated Data Reporting",
    description:
      "Built an automated Python reporting pipeline using Pandas to clean datasets, calculate KPIs and generate business reports that can be used to give insights.",
    tech: ["Python", "Pandas", "Data Analytics"],
    image: publicAsset("/assets/images/campusfindai.png"), // Using existing asset placeholder
    links: [],
  },
  {
    slug: "chaiconnect",
    title: "ChaiConnect",
    tagline: "Agricultural & financial transparency system",
    description:
      "A digital financing and payment transparency platform supporting Kenya’s agricultural supply chains with M-Pesa integrations — making money movement visible and trustworthy for cooperatives and traders.",
    tech: ["Payments", "M-Pesa", "Product"],
    image: publicAsset("/assets/images/chaiconnect.png"),
    badge: "Winner — M-Pesa Money in Motion (Mar 2026)",
    links: [
      {
        label: "Live demo",
        href: "https://chaiconnects.vercel.app/",
        external: true,
      },
    ],
  },
  {
    slug: "transitrack",
    title: "TransiTrack",
    tagline: "Transport management platform",
    description:
      "Developed a full-stack transport management platform with analytics dashboards.",
    tech: ["Node.js", "PostgreSQL", "Analytics"],
    image: publicAsset("/assets/transitrack_img3.png"),
    links: [
      {
        label: "GitHub profile",
        href: "https://github.com/MuthamaFrancs",
        external: true,
      },
    ],
  },
  {
    slug: "orientation",
    title: "Orientation App",
    tagline: "Smoother university onboarding",
    description:
      "Co-developed a platform orientation app serving 750+ students. Helps new students find resources and navigate campus life.",
    tech: ["Flutter", "Mobile Dev"],
    image: publicAsset("/assets/transitrack_img5.png"),
    links: [
      {
        label: "Repository",
        href: "https://github.com/dita-daystaruni/orientation_ap",
        external: true,
      },
    ],
  },
];

export const education = [
  {
    institution: "Daystar University",
    href: "https://www.daystar.ac.ke/",
    credential: "Bachelor of Applied Computer Science",
    period: "Awaiting Graduation Nov 2026",
    detail: "Specializing in Data Analytics.",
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
      "Built an automation script to reduce manual reporting and improve reporting accuracy.",
      "Collected, cleaned and analysed operational datasets to uncover business insights.",
      "Generated daily reports to support management in making business decisions.",
      "Collaborated with the customer engagement team to translate customer data into actionable recommendations.",
    ],
  },
  {
    role: "PR & Social Media Manager",
    company: "Daystar Information Technology Association",
    companyHref: "https://dita.co.ke/",
    period: "Apr 2024 – May 2025",
    bullets: [
      "Led university technology events through digital campaigns.",
      "Designed promotional materials and engaged student communities.",
      "Helped onboard over 750 students through digital initiatives.",
    ],
  },
  {
    role: "Social Media & Graphics Design Volunteer",
    company: "TechMindsetAI Africa",
    companyHref: "#",
    period: "Volunteer",
    bullets: [
      "Designed engaging graphics and digital content for AI education initiatives.",
      "Supported social media campaigns and community engagement.",
      "Collaborated with teams to maintain consistent branding.",
    ],
  },
] as const;

export const sideQuests = [
  {
    title: "Measurable Science in Marketing",
    body: "I believe that effective marketing is built on a foundation of data. My technical proficiency in Python and automation allows me to approach digital marketing as a measurable science, ensuring every campaign is backed by actionable insights.",
  },
  {
    title: "Community Growth & Digital Storytelling",
    body: "Beyond the technical side, I have a proven track record of driving community growth through digital initiatives. My work as a PR & Social Media Manager and volunteer graphic designer has sharpened my skills in maintaining a consistent and compelling brand voice.",
  },
  {
    title: "AI-Driven Innovation",
    body: "I thrive in fast-paced environments where emerging technologies are used to solve real-world problems. Winning the MPESA X GOMYCODE 'Money in Motion' Hackathon proved my commitment to AI-driven innovation.",
  },
  {
    title: "Creative and Technical Blend",
    body: "I bring a unique blend of creativity, technical skill, and work ethic. I'm always eager to leverage my background to elevate digital presence and optimize for maximum engagement.",
  },
] as const;

export type TechIcon = {
  name: string;
  /** Basename of SVG in `public/assets/images/tech/` (e.g. `python` → `python.svg`). */
  slug: string;
  accent: string;
};

/** Local SVGs under `public/assets/images/tech/` (from Devicons project). */
export const techStack: TechIcon[] = [
  { name: "Python", slug: "python", accent: "#3776AB" },
  { name: "TypeScript", slug: "typescript", accent: "#3178C6" },
  { name: "JavaScript", slug: "javascript", accent: "#F7DF1E" },
  { name: "React", slug: "react", accent: "#61DAFB" },
  { name: "Next.js", slug: "nextjs", accent: "#000000" },
  { name: "Node.js", slug: "nodejs", accent: "#339933" },
  { name: "Java", slug: "java", accent: "#007396" },
  { name: "Flutter", slug: "flutter", accent: "#02569B" },
  { name: "PostgreSQL", slug: "postgresql", accent: "#4169E1" },
  { name: "Tableau", slug: "tableau", accent: "#E97627" },
  { name: "Tailwind CSS", slug: "tailwindcss", accent: "#06B6D4" },
  { name: "Docker", slug: "docker", accent: "#2496ED" },
  { name: "Git", slug: "git", accent: "#F05032" },
  { name: "Firebase", slug: "firebase", accent: "#FFCA28" },
  { name: "Linux", slug: "linux", accent: "#333333" },
  { name: "Spring", slug: "spring", accent: "#6DB33F" },
];

export function techIconSrc(slug: string) {
  return publicAsset(`/assets/images/tech/${slug}.svg`);
}
