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

export const FOOTER_LINKS: { heading: string; links: NavChild[] }[] = [
  {
    heading: "Organisation",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Team", href: "/team" },
      { label: "Operations", href: "/operations" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Core Activities",
    links: [
      { label: "Small-Scale Mining", href: "/operations#mining" },
      { label: "Mining Operations", href: "/operations#mining" },
      { label: "Processing & Value Addition", href: "/operations#processing" },
      { label: "Supply & Services", href: "/operations#services" },
    ],
  },
  {
    heading: "Responsibility",
    links: [
      { label: "Sustainability", href: "/sustainability" },
      { label: "Health & Safety", href: "/sustainability#safety" },
      { label: "Environment", href: "/sustainability#environment" },
      { label: "Legal Compliance", href: "/sustainability#compliance" },
    ],
  },
  {
    heading: "Institution",
    links: [
      { label: "University of Dar es Salaam", href: "/about" },
      { label: "School of Mines & Geosciences", href: "/about" },
      { label: "MBT Programme", href: "/about" },
      { label: "Ministry of Minerals", href: "/about" },
    ],
  },
];
