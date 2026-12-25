/**
 * Site-wide navigation + company configuration.
 * Content based on the Mine Generation Youth project proposal.
 * Institution: University of Dar es Salaam, School of Mines and Geosciences
 * Program: Mining for a Brighter Tomorrow (MBT), Ministry of Minerals, Tanzania
 * Location: Geita Region, Tanzania
 */

export const SITE = {
  name: "MINEGEN YOUTH",
  shortName: "MGY",
  tagline: "Discover · Develop · Extract",
  description:
    "Mine Generation Youth is a youth mining enterprise from the University of Dar es Salaam, School of Mines and Geosciences, participating in the Mining for a Brighter Tomorrow (MBT) program. We engage in small-scale mining, mineral processing and value addition, and mining services across Tanzania's mineral value chain.",
  email: "minegenyouth@gmail.com",
  careersEmail: "minegenyouth@gmail.com",
  mediaEmail: "minegenyouth@gmail.com",
  phone: "+255 744 498 854",
  headquarters: "Geita Region, Tanzania",
  institution: "University of Dar es Salaam",
  school: "School of Mines and Geosciences",
  program: "Mining for a Brighter Tomorrow (MBT)",
  ministry: "Ministry of Minerals, United Republic of Tanzania",
  founded: "2026",
  stats: [
    { label: "Core activities", value: "3", suffix: "", note: "Mining, Processing, Services" },
    { label: "Qualified members", value: "13", suffix: "", note: "Mining & geoscience graduates" },
    { label: "Academic disciplines", value: "5", suffix: "", note: "Mining, Geology & Geothermal, Metallurgy, Geomatics, Engineering Geology" },
    { label: "Operating region", value: "1", suffix: "", note: "Geita Region, Tanzania" },
  ],
} as const;

export type NavChild = { label: string; href: string; description?: string };
export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
};

export const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Who We Are", href: "/about", description: "Our group, institution and program" },
      { label: "Our Team", href: "/about#team", description: "13 qualified members" },
      { label: "Our Values", href: "/about#values", description: "Integrity, safety, environment" },
    ],
  },
  {
    label: "Operations",
    href: "/operations",
    children: [
      { label: "Core Activities", href: "/operations", description: "Our 3 business areas" },
      { label: "Operating Area", href: "/operations#map", description: "Geita Region" },
      { label: "Implementation Phases", href: "/operations#phases", description: "How we deliver" },
    ],
  },
  {
    label: "Expertise",
    href: "/expertise",
    children: [
      { label: "Our Disciplines", href: "/expertise", description: "5 academic specialisations" },
      { label: "Mining & Consulting", href: "/expertise#mining", description: "Small-scale extraction" },
      { label: "Processing & Value Addition", href: "/expertise#processing", description: "Beneficiation" },
      { label: "Supply & Services", href: "/expertise#services", description: "Mining supplies" },
    ],
  },
  {
    label: "Sustainability",
    href: "/sustainability",
    children: [
      { label: "Our Approach", href: "/sustainability", description: "Responsible mining framework" },
      { label: "Health & Safety", href: "/sustainability#safety", description: "Workplace safety" },
      { label: "Environment", href: "/sustainability#environment", description: "Environmental protection" },
      { label: "Legal Compliance", href: "/sustainability#compliance", description: "Laws & licensing" },
    ],
  },
  { label: "Outcomes", href: "/outcomes" },
  { label: "Team", href: "/team" },
  { label: "Contact", href: "/contact" },
];

export type SocialLink = {
  id: "instagram" | "linkedin";
  label: string;
  subtitle: string;
  href: string;
  ariaLabel: string;
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "instagram",
    label: "Instagram",
    subtitle: "Follow our community",
    href: "https://www.instagram.com/p/Dgucllaxa7q/?cnvx=MTZrOWRhMmsydGgybA==",
    ariaLabel: "Follow MINEGEN YOUTH on Instagram (opens in a new tab)",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    subtitle: "Connect professionally",
    href: "https://www.linkedin.com/in/minegen-youth-7a4265455?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
    ariaLabel: "Connect with MINEGEN YOUTH on LinkedIn (opens in a new tab)",
  },
];

export const FOOTER_LINKS: { heading: string; links: NavChild[] }[] = [
  {
    heading: "Quick Navigation",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Our Activities", href: "/operations" },
      { label: "Expertise", href: "/expertise" },
      { label: "Our Team", href: "/team" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    heading: "Programs & Standards",
    links: [
      { label: "Small-Scale Mining", href: "/operations#mining" },
      { label: "Processing & Value Addition", href: "/operations#processing" },
      { label: "Supply & Services", href: "/operations#services" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "Expected Outcomes", href: "/outcomes" },
    ],
  },
];
