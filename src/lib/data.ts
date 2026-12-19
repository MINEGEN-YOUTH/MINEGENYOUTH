/**
 * MINEGEN YOUTH — domain data.
 *
 * Content based on the Mine Generation Youth project proposal.
 * Institution: University of Dar es Salaam, School of Mines and Geosciences
 * Program: Mining for a Brighter Tomorrow (MBT), Ministry of Minerals
 * Location: Geita Region, Tanzania
 */

import { IMAGES } from "./images";

/* ------------------------------------------------------------
   CORE ACTIVITIES — the three pillars from the proposal.
   ------------------------------------------------------------ */

export type Activity = {
  id: string;
  index: string;
  name: string;
  shortName: string;
  summary: string;
  description: string;
  scope: string[];
  image: string;
};

export const ACTIVITIES: Activity[] = [
  {
    id: "mining",
    index: "01",
    name: "Small-Scale Mining & Professional Consulting",
    shortName: "Small-Scale Mining",
    summary: "Responsible small-scale extraction and professional geological consulting",
    description:
      "The group engages in small-scale mining operations guided by geological data, site assessment, and proper licensing. Before any extraction begins, we conduct thorough site assessments and prepare a work plan covering the mining method, equipment needs, human resources, costs, and safety measures. Our members also provide professional consulting to small-scale miners and stakeholders — including geological data interpretation, mineral identification and assessment, mining methods, mine planning, safety, and environmental management.",
    scope: [
      "Site assessment & geological evaluation",
      "Work plan development (method, equipment, resources)",
      "Licensed small-scale extraction",
      "Geological consulting for artisanal miners",
      "Mine planning & operations advisory",
      "Safety & environmental management advisory",
    ],
    image: IMAGES.activity_mining,
  },
  {
    id: "processing",
    index: "02",
    name: "Exploration, Processing & Value Addition",
    shortName: "Processing & Value Addition",
    summary: "Beneficiation to increase mineral value before market",
    description:
      "We participate in mineral exploration and processing using appropriate methods based on mineral characteristics. Activities may include ore preparation, crushing, grinding, separation, and recovery of valuable minerals, along with other processing steps that are viable and legally compliant. The group aims to increase the value of minerals before sale — improving product quality and increasing revenue. Technology and method selection considers efficiency, cost, availability, product quality, worker health and safety, and environmental impact.",
    scope: [
      "Mineral exploration & sampling",
      "Ore preparation, crushing & grinding",
      "Mineral separation & recovery",
      "Value addition before market sale",
      "Appropriate technology selection",
      "Quality, health, safety & environmental considerations",
    ],
    image: IMAGES.activity_processing,
  },
  {
    id: "services",
    index: "03",
    name: "Mining Supplies & Mining Services",
    shortName: "Supplies & Services",
    summary: "Equipment distribution and technical services for the mining sector",
    description:
      "The group distributes goods, equipment, tools, and supplies used in mining and mine operations. Products are selected based on customer needs, quality, availability, and legal requirements. Additionally, we provide technical and operational services to small-scale miners, mining companies, and other stakeholders. These services align with the academic and operational capacity of our members and are delivered under contracts, quality standards, and required permits.",
    scope: [
      "Mining equipment & tools distribution",
      "Mining supplies & consumables",
      "Technical services for small-scale miners",
      "Operational services for mining companies",
      "Contract-based service delivery",
      "Quality-assured & permitted operations",
    ],
    image: IMAGES.activity_supplies,
  },
];

/* ------------------------------------------------------------
   IMPLEMENTATION PHASES — how the group delivers.
   ------------------------------------------------------------ */

export type Phase = {
  index: string;
  name: string;
  summary: string;
  description: string;
};

export const PHASES: Phase[] = [
  {
    index: "01",
    name: "Preparation",
    summary: "Assessment, planning & licensing",
    description:
      "Conduct opportunity and market needs assessments, identify target areas or clients, estimate costs, prepare a business plan, and identify required permits and licenses.",
  },
  {
    index: "02",
    name: "Resource Mobilisation",
    summary: "Capital, equipment & partnerships",
    description:
      "Secure capital, equipment, technology, expertise, and partners through member contributions, group revenue, and collaboration with stakeholders.",
  },
  {
    index: "03",
    name: "Implementation",
    summary: "Licensed, supervised operations",
    description:
      "Execute approved activities in accordance with the work plan, budget, quality standards, safety requirements, and legal conditions.",
  },
  {
    index: "04",
    name: "Monitoring & Evaluation",
    summary: "Records, review & improvement",
    description:
      "Maintain records of production, revenue, expenditure, clients, challenges, and outcomes to measure progress and improve performance.",
  },
];

/* ------------------------------------------------------------
   DISCIPLINES — the 5 academic specialisations in the group.
   ------------------------------------------------------------ */

export type Discipline = {
  id: string;
  name: string;
  count: number;
  description: string;
  image: string;
};

export const DISCIPLINES: Discipline[] = [
  {
    id: "mining-engineering",
    name: "Mining Engineering",
    count: 9,
    description:
      "Mine planning, excavation methods, mine operations, and safety engineering for both surface and underground mining.",
    image: IMAGES.underground,
  },
  {
    id: "geology-geothermal",
    name: "Geology & Geothermal Resources",
    count: 1,
    description:
      "Geological mapping, mineral identification, resource estimation, and geothermal resource assessment.",
    image: IMAGES.exploration,
  },
  {
    id: "metallurgy",
    name: "Metallurgy & Mineral Processing",
    count: 1,
    description:
      "Mineral processing, extractive metallurgy, beneficiation, and value addition across the mineral value chain.",
    image: IMAGES.lab_assay,
  },
  {
    id: "geomatics",
    name: "Geomatics",
    count: 1,
    description:
      "Mine surveying, spatial data management, GIS, remote sensing, and drone-based surveying for mining applications.",
    image: IMAGES.drone,
  },
  {
    id: "engineering-geology",
    name: "Engineering Geology",
    count: 1,
    description:
      "Geotechnical assessment, slope stability, rock structures, joints and faults analysis, and geological hazard evaluation for mining.",
    image: IMAGES.eng_geology,
  },
];

/* ------------------------------------------------------------
   TEAM MEMBERS — from the proposal register.
   ------------------------------------------------------------ */

export type Member = {
  index: string;
  name: string;
  program: string;
  role?: string;
};

export const MEMBERS: Member[] = [
  { index: "01", name: "Ezekiel Masalu Madaktira", program: "BSc in Mining Engineering" },
  { index: "02", name: "Dorcas Christopher Samwel", program: "BSc in Engineering Geology" },
  { index: "03", name: "Joseph Tegemeo Kubezya", program: "BSc in Mining Engineering" },
  { index: "04", name: "Egino Anthelim Godfrey", program: "BSc in Mining Engineering" },
  { index: "05", name: "George Singu Killinga", program: "BSc in Mining Engineering" },
  { index: "06", name: "Edward Noel Baynit", program: "BSc Metallurgy and Mineral Processing Engineering" },
  { index: "07", name: "Evelyne Lucas Ruvanga", program: "BSc in Mining Engineering" },
  { index: "08", name: "Alban Dominick Msangi", program: "BSc in Geomatics" },
  { index: "09", name: "Joel Emmanuel Faustine", program: "BSc in Geology and Geothermal Resources" },
  { index: "10", name: "Bathromeo Moses Augustine", program: "BSc in Mining Engineering" },
  { index: "11", name: "Goodluck Gabriel Evarist", program: "BSc in Mining Engineering" },
  { index: "12", name: "Lightness Petro Magai", program: "BSc in Mining Engineering" },
  { index: "13", name: "Melkiad Tiluhongelwa Justine", program: "BSc in Mining Engineering" },
];

export const TOTAL_MEMBERS = 13;

/* ------------------------------------------------------------
   LEADERSHIP STRUCTURE — executive committee.
   ------------------------------------------------------------ */

export type Leader = {
  position: string;
  name: string;
  course: string;
};

export const LEADERSHIP: Leader[] = [
  {
    position: "Chairperson",
    name: "Ezekiel Madaktira Masalu",
    course: "BSc in Mining Engineering",
  },
  {
    position: "Vice Chairperson",
    name: "Dorcas Christopher Samwel",
    course: "BSc in Engineering Geology",
  },
  {
    position: "Vice Chairperson",
    name: "Joseph Tegemeo Kubezya",
    course: "BSc in Mining Engineering",
  },
  {
    position: "General Secretary",
    name: "Goodluck Gabriel Evarist",
    course: "BSc in Mining Engineering",
  },
  {
    position: "Assistant Secretary",
    name: "Egino Anthelim Godfrey",
    course: "BSc in Mining Engineering",
  },
  {
    position: "Treasurer",
    name: "George Singu Killinga",
    course: "BSc in Mining Engineering",
  },
];

/* ------------------------------------------------------------
   VALUES — from the proposal's founding principles.
   ------------------------------------------------------------ */

export type Value = {
  icon: string;
  title: string;
  body: string;
};

export const VALUES: Value[] = [
  {
    icon: "shield",
    title: "Integrity",
    body: "We operate with honesty, transparency, and accountability in all our activities, guided by our constitution and the laws of the United Republic of Tanzania.",
  },
  {
    icon: "hard-hat",
    title: "Safety First",
    body: "Workplace health and safety are our priority. We ensure proper equipment use, worker training, hazard assessment, and risk control in every operation.",
  },
  {
    icon: "leaf",
    title: "Environmental Stewardship",
    body: "We commit to environmental protection — preventing pollution, managing waste, and minimising harm to communities and ecosystems.",
  },
  {
    icon: "users",
    title: "Youth Participation",
    body: "We empower young people to participate meaningfully in the mineral value chain through employment, practical skills, and entrepreneurship.",
  },
  {
    icon: "scale",
    title: "Legal Compliance",
    body: "We do not begin any activity that requires a license or permit before obtaining the necessary authorisation from the relevant authorities.",
  },
  {
    icon: "trending-up",
    title: "Sustainability",
    body: "We reinvest part of our revenue in developing activities, build lasting relationships with clients and partners, and maintain accurate business records.",
  },
];

/* ------------------------------------------------------------
   EXPECTED OUTCOMES — from Section 7 of the proposal.
   ------------------------------------------------------------ */

export type Outcome = {
  title: string;
  description: string;
};

export const OUTCOMES: Outcome[] = [
  {
    title: "Increased youth participation",
    description:
      "Greater involvement of young people in production and business activities within the mineral value chain.",
  },
  {
    title: "Licensed small-scale mining",
    description:
      "Establishment of small-scale mining and professional consulting services that follow legal procedures.",
  },
  {
    title: "Enhanced processing capacity",
    description:
      "Strengthened group capacity in exploration, processing, and mineral value addition.",
  },
  {
    title: "Expanded business opportunities",
    description:
      "Broadened business prospects through supply distribution and service provision to mining sector stakeholders.",
  },
  {
    title: "Practical skills & self-employment",
    description:
      "Increased hands-on skills, work experience, and self-employment capacity among members.",
  },
  {
    title: "Sustainable revenue",
    description:
      "Strengthened group income and the ability to establish and develop additional projects.",
  },
];

/* ------------------------------------------------------------
   SUSTAINABILITY PILLARS.
   ------------------------------------------------------------ */

export type Pillar = {
  id: string;
  name: string;
  principle: string;
  description: string;
  commitments: string[];
  image: string;
};

export const PILLARS: Pillar[] = [
  {
    id: "safety",
    name: "Health & Safety",
    principle: "Zero harm by design",
    description:
      "In all our activities, the group prioritises occupational health and safety — proper equipment use, worker training, hazard assessment and control, and environmental protection. Appropriate measures are taken to prevent accidents, pollution, and harm to the community.",
    commitments: [
      "Proper use of personal protective equipment",
      "Worker training and supervision",
      "Hazard identification and risk assessment",
      "Accident prevention and emergency response",
    ],
    image: IMAGES.safety,
  },
  {
    id: "environment",
    name: "Environmental Protection",
    principle: "Responsible stewardship of the land",
    description:
      "We are committed to environmental conservation in all mining and processing activities. Measures are taken to prevent pollution, manage waste, and rehabilitate land affected by operations.",
    commitments: [
      "Pollution prevention and control",
      "Proper waste management",
      "Land rehabilitation after mining",
      "Minimising harm to ecosystems and communities",
    ],
    image: IMAGES.env_rehab,
  },
  {
    id: "compliance",
    name: "Legal Compliance",
    principle: "Licensed before we operate",
    description:
      "Mine Generation Youth conducts its activities in accordance with the laws of the United Republic of Tanzania, the regulations and conditions of authorities overseeing the mining sector, and the procedures of the University and the MBT programme. The group does not commence any activity requiring a license or permit before obtaining the relevant approval.",
    commitments: [
      "Compliance with Tanzanian mining law",
      "Licenses and permits obtained before operations",
      "Adherence to Ministry of Minerals regulations",
      "University and MBT programme procedures respected",
    ],
    image: IMAGES.community,
  },
  {
    id: "governance",
    name: "Governance & Accountability",
    principle: "Transparent, member-led management",
    description:
      "All activities are managed by the Executive Committee on behalf of members, in line with the authority and responsibilities defined in the group constitution. The Committee coordinates plans, monitors implementation, and ensures that General Assembly decisions are executed. All revenue and expenditure are recorded, payment documents are retained, and financial reports are presented to members.",
    commitments: [
      "Executive Committee oversight",
      "Recorded revenue, expenditure, and assets",
      "Financial reporting to members",
      "General Assembly decision-making",
    ],
    image: IMAGES.control_room,
  },
];

/* ------------------------------------------------------------
   OPERATING AREA — Geita Region.
   ------------------------------------------------------------ */

export const OPERATING_AREA = {
  region: "Geita Region",
  country: "Tanzania",
  lat: -2.85,
  lng: 32.2,
  description:
    "Geita Region is located in north-western Tanzania, within the Lake Victoria Gold Field — one of Africa's most prolific gold-producing regions. The region has the highest concentration of gold mining activity in Tanzania, anchored by the Geita Gold Mine, one of the largest gold operations on the continent. This makes Geita Region a strategic location for youth participation in the mineral value chain.",
  context: [
    { label: "Region", value: "Geita Region, Tanzania" },
    { label: "Gold belt", value: "Lake Victoria Gold Field" },
  ],
  geology:
    "Geita Region falls within the Archaean Sukumaland Greenstone Belt of the Lake Victoria Goldfields — the same geological belt that hosts AngloGold Ashanti's Geita Gold Mine (over 31 tonnes of gold produced since 1936) and Barrick's Bulyanhulu mine. Historical artisanal mining in the region has recorded gold grades ranging from 5 to 58 g/t Au. Tanzania produces an estimated 8–15 tonnes of gold per year from artisanal operations, many of which are in the Lake Victoria goldfields.",
  miningContext:
    "The Geita Region is anchored by the Geita Gold Mine, one of the largest gold operations in Africa, employing close to 3,200 staff. The mine operates as a multiple open pit and underground operation. This concentration of mining activity creates real opportunities for youth enterprises in extraction, processing, services, and supply across the region.",
};
