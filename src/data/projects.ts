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
  pending?: boolean;
}

export const projects: Project[] = [
  {
    slug: 'igi-airport-new-delhi',
    title: 'IGI Airport',
    location: 'New Delhi, India',
    category: 'Airport / Infrastructure',
    year: '—',
    scope: 'HVAC installation work undertaken at Indira Gandhi International Airport, New Delhi.',
    systems: '— (to be confirmed)',
    description:
      'HVAC installation work undertaken at Indira Gandhi International Airport, New Delhi. Working within a live airport environment called for careful planning, coordination with other teams and strict adherence to site safety and quality requirements.',
    cover:
      'https://images.pexels.com/photos/14018325/pexels-photo-14018325.jpeg?auto=compress&cs=tinysrgb&w=1600',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/14018325/pexels-photo-14018325.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Placeholder photograph — replace with actual IGI Airport installation photograph',
      },
      {
        src: 'https://images.pexels.com/photos/19912115/pexels-photo-19912115.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Placeholder photograph — replace with actual IGI Airport installation photograph',
      },
      {
        src: 'https://images.pexels.com/photos/16936915/pexels-photo-16936915.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Placeholder photograph — replace with actual IGI Airport installation photograph',
      },
    ],
    featured: true,
  },
  {
    slug: 'commercial-installation-delhi-ncr',
    title: 'Commercial Installation',
    location: 'Delhi NCR, India',
    category: 'Commercial',
    year: '—',
    scope: 'Commercial air conditioning installation — details being updated.',
    systems: '— (to be confirmed)',
    description:
      'Air conditioning installation work undertaken for a commercial client in Delhi NCR. Project details are being updated as they are confirmed.',
    cover:
      'https://images.pexels.com/photos/946310/pexels-photo-946310.jpeg?auto=compress&cs=tinysrgb&w=1600',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/946310/pexels-photo-946310.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Placeholder photograph — replace with actual project photograph',
      },
      {
        src: 'https://images.pexels.com/photos/30749458/pexels-photo-30749458.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Placeholder photograph — replace with actual project photograph',
      },
    ],
    pending: true,
  },
  {
    slug: 'commercial-installation-2',
    title: 'Commercial Installation',
    location: 'Delhi NCR, India',
    category: 'Commercial',
    year: '—',
    scope: 'Commercial HVAC installation — details being updated.',
    systems: '— (to be confirmed)',
    description:
      'HVAC installation work undertaken for a commercial client in Delhi NCR. Project details are being updated as they are confirmed.',
    cover:
      'https://images.pexels.com/photos/1000753/pexels-photo-1000753.jpeg?auto=compress&cs=tinysrgb&w=1600',
    gallery: [
      {
        src: 'https://images.pexels.com/photos/1000753/pexels-photo-1000753.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Placeholder photograph — replace with actual project photograph',
      },
      {
        src: 'https://images.pexels.com/photos/11538226/pexels-photo-11538226.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Placeholder photograph — replace with actual project photograph',
      },
    ],
    pending: true,
  },
];

export const projectCategories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
