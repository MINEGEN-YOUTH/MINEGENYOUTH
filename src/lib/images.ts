/**
 * Mining imagery registry — local assets stored in public/images/
 * so every page loads reliably without broken external CDN links.
 */

export const IMAGES = {
  hero_openpit: "/images/hero-openpit.jpg",
  openpit_alt: "/images/activity-mining.jpg",
  activity_mining: "/images/activity-mining.jpg",
  activity_processing: "/images/activity-processing.jpg",
  activity_supplies: "/images/activity-supplies.jpg",
  underground: "/images/underground.jpg",
  underground_alt: "/images/underground.jpg",
  haul_truck: "/images/haul-truck.jpg",
  haul_truck_alt: "/images/haul-truck.jpg",
  drilling: "/images/drilling.jpg",
  drilling_alt: "/images/drilling.jpg",
  processing: "/images/activity-processing.jpg",
  processing_alt: "/images/activity-processing.jpg",
  processing_alt2: "/images/lab-assay.jpg",
  exploration: "/images/exploration.jpg",
  exploration_alt: "/images/exploration.jpg",
  exploration_alt2: "/images/eng-geology.jpg",
  drone: "/images/drone-survey.jpg",
  drone_alt: "/images/drone-survey.jpg",
  blast: "/images/hero-openpit.jpg",
  blast_alt: "/images/activity-mining.jpg",
  rehab: "/images/env-rehab.jpg",
  rehab_alt: "/images/env-rehab.jpg",
  excavator: "/images/haul-truck.jpg",
  excavator_alt: "/images/haul-truck.jpg",
  tailings: "/images/env-rehab.jpg",
  safety: "/images/safety-ppe.jpg",
  safety_alt: "/images/safety-ppe.jpg",
  control_room: "/images/exploration.jpg",
  control_room_alt: "/images/exploration.jpg",
  lab_assay: "/images/lab-assay.jpg",
  workshop: "/images/activity-supplies.jpg",
  community: "/images/drilling.jpg",
  env_rehab: "/images/env-rehab.jpg",
  water_mgmt: "/images/env-rehab.jpg",
  copper_concentrate: "/images/lab-assay.jpg",
  eng_geology: "/images/eng-geology.jpg",
} as const;

export type ImageKey = keyof typeof IMAGES;
