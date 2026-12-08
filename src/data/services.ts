export interface Service {
  id: string;
  index: string;
  title: string;
  short: string;
  description: string;
  applications: string[];
  image: string;
  imageAlt: string;
}

export const services: Service[] = [
  {
    id: 'vrf-systems',
    index: '01',
    title: 'VRV / VRF Systems',
    short: 'Zoned, energy-efficient climate control for commercial interiors.',
    description:
      'Design and installation of VRV / VRF air conditioning systems for offices, retail spaces and commercial buildings. We plan refrigerant piping, indoor unit layouts and outdoor unit placement around the architecture — delivering independent zone control, quiet operation and long-term energy efficiency.',
    applications: ['Corporate offices', 'Retail environments', 'Commercial fit-outs', 'Server and utility rooms'],
    image:
      'https://images.pexels.com/photos/32772143/pexels-photo-32772143.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'VRF outdoor condenser unit installed on a building ledge',
  },
  {
    id: 'centralized-ac',
    index: '02',
    title: 'Centralized Air Conditioning',
    short: 'Plant-room engineered cooling for large commercial footprints.',
    description:
      'Centralized air conditioning solutions for buildings that demand consistent, building-wide climate control. From plant room equipment and piping to air handling and distribution, we install systems engineered for reliability across large commercial footprints.',
    applications: ['Commercial complexes', 'Institutional buildings', 'Hospitality properties', 'Large retail'],
    image:
      'https://images.pexels.com/photos/17728782/pexels-photo-17728782.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Mechanical plant room with centralized air conditioning equipment and pipework',
  },
  {
    id: 'installation-commissioning',
    index: '03',
    title: 'HVAC Installation & Commissioning',
    short: 'Precise execution, tested and commissioned to specification.',
    description:
      'End-to-end execution of HVAC installation works — equipment setting, piping, ducting, insulation, electrical integration and commissioning. Every installation is tested and balanced before handover, with documentation to match commercial and infrastructure project standards.',
    applications: ['New construction projects', 'Infrastructure works', 'Fit-out projects', 'Retrofits and upgrades'],
    image:
      'https://images.pexels.com/photos/8961025/pexels-photo-8961025.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Site team in safety gear coordinating an HVAC installation',
  },
  {
    id: 'ventilation',
    index: '04',
    title: 'Ventilation Systems',
    short: 'Engineered airflow for healthy, code-compliant spaces.',
    description:
      'Supply and exhaust ventilation systems for commercial and industrial environments. We design and install ducting, blowers and filtration for fresh-air circulation, kitchen and process exhaust, and pressurisation — keeping spaces healthy, comfortable and code-compliant.',
    applications: ['Commercial kitchens', 'Industrial facilities', 'Basements and parking', 'Conference and assembly spaces'],
    image:
      'https://images.pexels.com/photos/11538226/pexels-photo-11538226.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Supply air ducting installed in an industrial setting',
  },
  {
    id: 'commercial-hvac',
    index: '05',
    title: 'Commercial HVAC Solutions',
    short: 'Complete HVAC scope for demanding commercial projects.',
    description:
      'Turnkey HVAC packages for commercial projects — cooling, ventilation and controls delivered as a single coordinated scope. We work alongside architects, consultants and main contractors to keep HVAC aligned with the wider project programme.',
    applications: ['Airports and transit', 'Office parks', 'Shopping centres', 'Mixed-use developments'],
    image:
      'https://images.pexels.com/photos/14018325/pexels-photo-14018325.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Large terminal interior served by a complete commercial HVAC system',
  },
  {
    id: 'maintenance-support',
    index: '06',
    title: 'HVAC Maintenance & Support',
    short: 'Planned servicing that protects system performance.',
    description:
      'Preventive maintenance and responsive support for installed HVAC systems. Scheduled servicing, performance checks, refrigerant management and prompt fault attendance keep commercial systems running at rated efficiency through their service life.',
    applications: ['Annual maintenance contracts', 'System health checks', 'Fault diagnosis and repair', 'Refrigerant management'],
    image:
      'https://images.pexels.com/photos/7937299/pexels-photo-7937299.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Pressure gauges connected to pipework during HVAC maintenance',
  },
];
