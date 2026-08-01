import type { IconType } from "react-icons";
import {
  SiReact,
  SiLaravel,
  SiTailwindcss,
  SiMysql,
  SiJavascript,
  SiNodedotjs,
  SiDocker,
  SiPython,
  SiTypescript,
  SiPhp,
  SiFlask,
  SiThreedotjs,
} from "react-icons/si";

export interface Profile {
  name: string;
  role: string;
  tagline: string;
  location: string;
  email: string;
  socials: { label: string; href: string }[];
  stats: { value: number; suffix: string; label: string }[];
}

export interface Project {
  slug: string;
  title: string;
  category: "Laravel" | "React" | "AI & ML" | "UI/UX" | "Full Stack";
  tags: string[];
  status: "Live" | "In Development" | "Completed";
  description: string;
  detail: string;
  features: string[];
  challenges: string;
  results: string;
  stack: string[];
  github?: string;
  demo?: string;
  gradient: string;
}

export interface SkillGroup {
  title: string;
  icon: "frontend" | "backend" | "data";
  skills: { name: string; level: number }[];
}

export interface Milestone {
  period: string;
  title: string;
  place: string;
  description: string;
}

export const profile: Profile = {
  name: "Muhamad Hamudi",
  role: "Full Stack Web Developer",
  tagline:
    "Building Modern Websites & Web Applications with precision, focus, and high-performance architecture.",
  location: "Sukabumi, Indonesia",
  email: "hello@muhamadhamudi.dev",
  socials: [
    { label: "GitHub", href: "https://github.com/" },
    { label: "LinkedIn", href: "https://linkedin.com/" },
    { label: "Instagram", href: "https://instagram.com/" },
  ],
  stats: [
    { value: 15, suffix: "+", label: "Projects Delivered" },
    { value: 3, suffix: "+", label: "Years Building" },
    { value: 6, suffix: "", label: "Leadership Roles" },
    { value: 5, suffix: "+", label: "Awards & Titles" },
  ],
};

export const techIcons: { icon: IconType; label: string }[] = [
  { icon: SiReact, label: "React" },
  { icon: SiLaravel, label: "Laravel" },
  { icon: SiTailwindcss, label: "Tailwind CSS" },
  { icon: SiMysql, label: "MySQL" },
  { icon: SiJavascript, label: "JavaScript" },
  { icon: SiNodedotjs, label: "Node.js" },
  { icon: SiDocker, label: "Docker" },
  { icon: SiPython, label: "Python" },
  { icon: SiTypescript, label: "TypeScript" },
  { icon: SiPhp, label: "PHP" },
  { icon: SiFlask, label: "Flask" },
  { icon: SiThreedotjs, label: "Three.js" },
];

export const projects: Project[] = [
  {
    slug: "sahabat-remaja",
    title: "Sahabat Remaja",
    category: "Laravel",
    tags: ["Laravel", "Full Stack"],
    status: "Live",
    description:
      "Official NGO website with articles, educational materials, volunteer management, donation information, and multimedia resources.",
    detail:
      "The official digital home of the Sahabat Remaja NGO. It publishes articles and educational materials, manages volunteers, presents donation information, and hosts multimedia resources — all behind an interactive, modern interface with a Filament-powered admin panel.",
    features: [
      "Articles & educational content management",
      "Volunteer registration & management",
      "Donation information pages",
      "Multimedia resource library",
      "Filament admin panel",
    ],
    challenges:
      "Serving very different audiences — teenagers, volunteers, and donors — from one information architecture without cluttering the experience.",
    results:
      "Live in production as the organization's official website, actively used for its programs and campaigns.",
    stack: ["Laravel", "Tailwind CSS", "Filament", "MySQL"],
    demo: "https://sahabatremaja.org",
    gradient: "from-[#093C5D] to-[#3B7597]",
  },
  {
    slug: "ganas",
    title: "GANAS",
    category: "Laravel",
    tags: ["Laravel", "Full Stack"],
    status: "Live",
    description:
      "Anti-drug information system focused on awareness, educational content, campaign management, and public information.",
    detail:
      "GANAS is a web platform for anti-drug advocacy. It centralizes awareness content, educational materials, and campaign management so organizers can publish public information quickly through a Filament admin.",
    features: [
      "Anti-drug educational content",
      "Campaign management",
      "Public information pages",
      "Filament-based administration",
    ],
    challenges:
      "Making serious public-health content approachable for young audiences while keeping publishing simple for non-technical campaign staff.",
    results:
      "Deployed and publicly accessible, supporting anti-narcotics awareness campaigns.",
    stack: ["Laravel", "Tailwind CSS", "Filament"],
    demo: "https://ganas.pythonanywhere.com",
    gradient: "from-[#3B7597] to-[#6FD1D7]",
  },
  {
    slug: "wedding-invitation",
    title: "Wedding Invitation",
    category: "Laravel",
    tags: ["Laravel", "UI/UX"],
    status: "Live",
    description:
      "Responsive digital wedding invitation with RSVP, countdown timer, gallery, maps integration, and a music player.",
    detail:
      "A digital invitation platform where couples share a beautiful, responsive invitation page: guests can RSVP, watch a live countdown, browse the photo gallery, open the venue in maps, and enjoy background music.",
    features: [
      "RSVP flow for guests",
      "Live countdown timer",
      "Photo gallery",
      "Google Maps venue integration",
      "Background music player",
    ],
    challenges:
      "Keeping an animation-rich, media-heavy invitation fast on mobile connections — where nearly all guests open it.",
    results:
      "Live invitation platform used for real wedding events.",
    stack: ["Laravel", "JavaScript", "Tailwind CSS"],
    demo: "https://weddingin.pythonanywhere.com",
    gradient: "from-[#102A43] to-[#3B7597]",
  },
  {
    slug: "widal-jangkar",
    title: "Widal Jangkar",
    category: "Laravel",
    tags: ["Laravel", "UI/UX"],
    status: "Live",
    description:
      "Modern responsive company profile with service information, project portfolio, contact forms, and professional branding.",
    detail:
      "A company profile website for Widal Jangkar presenting its services, project portfolio, and brand identity, with contact forms for inquiries — built to look professional and load fast on every device.",
    features: [
      "Service information pages",
      "Project portfolio showcase",
      "Contact & inquiry forms",
      "Consistent professional branding",
    ],
    challenges:
      "Translating the client's brand into a clean visual system that stays consistent across every page and screen size.",
    results:
      "Live company profile representing the brand online.",
    stack: ["Laravel", "Tailwind CSS"],
    demo: "https://widaljangkar.pythonanywhere.com",
    gradient: "from-[#093C5D] to-[#6FD1D7]",
  },
  {
    slug: "stunfree",
    title: "STUNFREE",
    category: "Laravel",
    tags: ["Laravel", "Full Stack"],
    status: "Live",
    description:
      "Interactive educational website delivering learning materials, articles, and user-friendly educational resources.",
    detail:
      "STUNFREE is an educational platform delivering structured learning materials and articles about stunting prevention. It focuses on clarity and ease of use so resources are genuinely accessible to families and health cadres.",
    features: [
      "Structured learning materials",
      "Educational articles",
      "User-friendly resource navigation",
    ],
    challenges:
      "Organizing dense educational material into a navigation structure that first-time visitors understand immediately.",
    results:
      "Live educational website supporting stunting-prevention outreach.",
    stack: ["Laravel", "Tailwind CSS"],
    demo: "https://stunfree.pythonanywhere.com",
    gradient: "from-[#486581] to-[#6FD1D7]",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    icon: "frontend",
    skills: [
      { name: "React & Vite", level: 92 },
      { name: "Tailwind CSS", level: 95 },
      { name: "JavaScript / TypeScript", level: 88 },
      { name: "Animation (GSAP / Framer Motion)", level: 85 },
    ],
  },
  {
    title: "Backend",
    icon: "backend",
    skills: [
      { name: "Laravel / PHP", level: 88 },
      { name: "Python / Flask", level: 86 },
      { name: "Node.js / Express", level: 78 },
      { name: "REST API Design", level: 85 },
    ],
  },
  {
    title: "Data & ML",
    icon: "data",
    skills: [
      { name: "MySQL / Database Design", level: 87 },
      { name: "scikit-learn / ML Models", level: 80 },
      { name: "Apache Spark", level: 70 },
      { name: "Streamlit Dashboards", level: 82 },
    ],
  },
];

export const education: Milestone[] = [
  {
    period: "2023 — Present",
    title: "B.Eng. Informatics Engineering",
    place: "Universitas Nusa Putra, Sukabumi",
    description:
      "Focused on full-stack web development, machine learning, and software engineering practice across academic and independent projects.",
  },
  {
    period: "2020 — 2023",
    title: "Software Engineering",
    place: "SMK Negeri 2 Kota Sukabumi",
    description:
      "3rd place, LKS IT Software Solution for Business at West Java provincial level. Served as head of the student representative council (MPK).",
  },
];

export const achievements: Milestone[] = [
  {
    period: "2024 — 2025",
    title: "Duta GenRe Jawa Barat",
    place: "West Java Province",
    description:
      "Winner of Duta GenRe Kota Sukabumi and finalist at provincial level; initiated the SIGMA SI KENCANA social innovation.",
  },
  {
    period: "2023",
    title: "Top 10 Duta Pramuka Indonesia",
    place: "National",
    description:
      "National-level scouting ambassadorship recognition, alongside Top 5 Duta Anti Narkoba Sukabumi.",
  },
  {
    period: "2022",
    title: "Juara 3 LKS IT Software Solution",
    place: "West Java Province",
    description:
      "Provincial student competency competition in business software solutions.",
  },
];

export const experience: Milestone[] = [
  {
    period: "2025 — Present",
    title: "Full Stack Developer — Community & Client Projects",
    place: "Freelance, Sukabumi",
    description:
      "Building production websites for NGOs and local programs: Sahabat Remaja (Laravel), Widal Jangkar for the Mojang Jajaka language-preservation program, and Desa Digital Kabandungan.",
  },
  {
    period: "2024 — Present",
    title: "Youth Program Lead & Educator",
    place: "PIK-R / Forum GenRe / KKN",
    description:
      "Led PIK-R Rekreasi and Forum GenRe Lembursitu; built interactive workshop platforms for HIV/AIDS prevention and an AI & digital-literacy seminar for vocational students.",
  },
  {
    period: "2023 — Present",
    title: "Informatics Engineering Student",
    place: "Universitas Nusa Putra",
    description:
      "Coursework spanning OOP (Java), IoT, cloud computing, big data with Spark, and AI — frequently shipped as deployed, working applications rather than paper-only assignments.",
  },
];

export const services = [
  {
    icon: "frontend",
    title: "Frontend Development",
    description:
      "Pixel-perfect, responsive, animated interfaces with React, Tailwind CSS, GSAP, and Framer Motion.",
  },
  {
    icon: "backend",
    title: "Backend Development",
    description:
      "Secure, maintainable server-side systems with Laravel, Flask, and Node.js.",
  },
  {
    icon: "fullstack",
    title: "Full Stack Solutions",
    description:
      "End-to-end web applications — from database schema and API to polished UI and deployment.",
  },
  {
    icon: "api",
    title: "REST API Development",
    description:
      "Clean, well-documented RESTful services connecting web, mobile, and IoT platforms.",
  },
  {
    icon: "uiux",
    title: "UI Implementation",
    description:
      "Translating Figma and design systems into semantic, accessible, production-grade code.",
  },
  {
    icon: "database",
    title: "Database Design",
    description:
      "Efficient MySQL schema modeling — including stored procedures, triggers, and views.",
  },
] as const;

export const extraBadges = [
  "System Design",
  "UI/UX Design",
  "Public Speaking",
  "Bahasa Indonesia (Native)",
  "English (Professional)",
];
