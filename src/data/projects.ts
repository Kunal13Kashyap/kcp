export interface Project {
  slug: string;
  title: string;
  location: string;
  category: string;
  year: string;
  scope: string;
  systems: string;
  description: string;
  cover: string;
  gallery: { src: string; alt: string }[];
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: 'igi-airport-new-delhi',
    title: 'IGI Airport',
    location: 'New Delhi, India',
    category: 'Infrastructure',
    year: '—',
    scope: 'HVAC installation works at Indira Gandhi International Airport',
    systems: 'VRV / VRF systems · Centralized air conditioning · Ventilation',
    description:
      'HVAC installation works executed at Indira Gandhi International Airport, New Delhi — one of the most demanding infrastructure environments in the country. The project required precise coordination within a live airport environment, strict adherence to aviation-grade safety and quality protocols, and delivery to exacting engineering standards.',
    cover:
      'https://images.pexels.com/photos/14018325/pexels-photo-14018325.jpeg?auto=compress&cs=tinysrgb&w=1600',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/14018325/pexels-photo-14018325.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Expansive terminal interior with high ceilings and large-scale air conditioning infrastructure at IGI Airport',
      },
      {
        src: 'https://images.pexels.com/photos/19912115/pexels-photo-19912115.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Geometric ceiling structure with integrated ventilation systems inside the airport terminal',
      },
      {
        src: 'https://images.pexels.com/photos/16936915/pexels-photo-16936915.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Travelers silhouetted against large terminal windows in a climate-controlled concourse',
      },
      {
        src: 'https://images.pexels.com/photos/2073082/pexels-photo-2073082.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Busy airport concourse served by the installed air conditioning systems',
      },
    ],
    featured: true,
  },
  {
    slug: 'commercial-complex-new-delhi',
    title: 'Commercial Complex',
    location: 'New Delhi, India',
    category: 'Commercial',
    year: '—',
    scope: 'Air conditioning installation for a commercial complex',
    systems: 'Centralized air conditioning',
    description:
      'Complete air conditioning installation for a multi-storey commercial complex in New Delhi. Works covered equipment placement, piping, ducting, and commissioning across occupied floors, with installation planned around business hours to avoid disruption to tenants.',
    cover:
      'https://images.pexels.com/photos/946310/pexels-photo-946310.jpeg?auto=compress&cs=tinysrgb&w=1600',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/946310/pexels-photo-946310.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Glass and steel commercial building exterior in New Delhi',
      },
      {
        src: 'https://images.pexels.com/photos/30749458/pexels-photo-30749458.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Interior corridor with exposed ductwork serving the commercial complex',
      },
      {
        src: 'https://images.pexels.com/photos/17728782/pexels-photo-17728782.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Mechanical plant room housing centralized air conditioning equipment',
      },
    ],
  },
  {
    slug: 'corporate-office-fitout-gurugram',
    title: 'Corporate Office Fit-out',
    location: 'Gurugram, India',
    category: 'Commercial',
    year: '—',
    scope: 'VRV / VRF air conditioning for a corporate office fit-out',
    systems: 'VRV / VRF systems',
    description:
      'VRV / VRF air conditioning installation for a corporate office fit-out in Gurugram. The system was zoned floor-wise for independent control and energy efficiency, with indoor units integrated into the interior ceiling design and refrigerant piping routed through service shafts.',
    cover:
      'https://images.pexels.com/photos/532562/pexels-photo-532562.jpeg?auto=compress&cs=tinysrgb&w=1600',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/532562/pexels-photo-532562.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Modern glass office tower in Gurugram housing the VRV installation',
      },
      {
        src: 'https://images.pexels.com/photos/32772143/pexels-photo-32772143.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Outdoor VRF condenser unit installed on a building ledge',
      },
      {
        src: 'https://images.pexels.com/photos/2464420/pexels-photo-2464420.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Ceiling void with ducting and services above the office floors',
      },
    ],
  },
  {
    slug: 'industrial-facility-ncr',
    title: 'Industrial Facility',
    location: 'Delhi NCR, India',
    category: 'Industrial',
    year: '—',
    scope: 'Ventilation and cooling for an industrial facility',
    systems: 'Ventilation systems · Centralized air conditioning',
    description:
      'Ventilation and cooling works for an industrial facility in the Delhi NCR region. The scope covered supply and exhaust ventilation, ducting fabrication and installation, and cooling for process and administrative areas, engineered for continuous-duty operation.',
    cover:
      'https://images.pexels.com/photos/1000753/pexels-photo-1000753.jpeg?auto=compress&cs=tinysrgb&w=1600',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/1000753/pexels-photo-1000753.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Industrial building facade with large-scale ventilation ducts',
      },
      {
        src: 'https://images.pexels.com/photos/11538226/pexels-photo-11538226.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Supply air duct installed within the industrial facility',
      },
      {
        src: 'https://images.pexels.com/photos/31257317/pexels-photo-31257317.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Plant equipment room serving the facility ventilation system',
      },
    ],
  },
  {
    slug: 'hospitality-property-ncr',
    title: 'Hospitality Property',
    location: 'Delhi NCR, India',
    category: 'Hospitality',
    year: '—',
    scope: 'Air conditioning installation for a hospitality property',
    systems: 'VRV / VRF systems · Ventilation',
    description:
      'Air conditioning and ventilation installation for a hospitality property in Delhi NCR. Guest-facing areas demanded quiet operation and concealed equipment, while back-of-house spaces required robust ventilation — delivered alongside interior fit-out trades on a compressed schedule.',
    cover:
      'https://images.pexels.com/photos/1313534/pexels-photo-1313534.jpeg?auto=compress&cs=tinysrgb&w=1600',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/1313534/pexels-photo-1313534.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Contemporary building facade of the hospitality property',
      },
      {
        src: 'https://images.pexels.com/photos/32032996/pexels-photo-32032996.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Metallic ventilation system installed within the property',
      },
      {
        src: 'https://images.pexels.com/photos/3964617/pexels-photo-3964617.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Outdoor condenser units installed at the property service yard',
      },
    ],
  },
  {
    slug: 'institutional-building-ncr',
    title: 'Institutional Building',
    location: 'Delhi NCR, India',
    category: 'Institutional',
    year: '—',
    scope: 'Centralized air conditioning for an institutional building',
    systems: 'Centralized air conditioning',
    description:
      'Centralized air conditioning installation for an institutional building in Delhi NCR. The works included plant room equipment, chilled water piping, air handling units, and distribution ducting across multiple blocks, executed to institutional quality and documentation standards.',
    cover:
      'https://images.pexels.com/photos/358549/pexels-photo-358549.jpeg?auto=compress&cs=tinysrgb&w=1600',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/358549/pexels-photo-358549.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Institutional building exterior in Delhi NCR',
      },
      {
        src: 'https://images.pexels.com/photos/5953729/pexels-photo-5953729.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Pipework and equipment in the centralized plant room',
      },
      {
        src: 'https://images.pexels.com/photos/36129008/pexels-photo-36129008.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Ventilation pipework routed along the building service corridor',
      },
    ],
  },
];

export const projectCategories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
