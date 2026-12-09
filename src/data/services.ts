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
    short: 'Zoned air conditioning for offices, retail and commercial interiors.',
    description:
      'Commercial air conditioning installations using variable refrigerant volume or flow systems, where suited to the project — planned around the building layout for independent zone control.',
    applications: ['Corporate offices', 'Retail environments', 'Commercial fit-outs'],
    image:
      'https://images.pexels.com/photos/32772143/pexels-photo-32772143.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'VRF outdoor condenser unit installed on a building ledge',
  },
  {
    id: 'centralized-ac',
    index: '02',
    title: 'Centralized Air Conditioning',
    short: 'Centralized cooling installations for commercial environments.',
    description:
      'Installation work involving centralized cooling systems for commercial environments — equipment, piping and distribution planned around the building and its cooling requirements.',
    applications: ['Commercial complexes', 'Institutional buildings', 'Large retail'],
    image:
      'https://images.pexels.com/photos/17728782/pexels-photo-17728782.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Mechanical plant room with centralized air conditioning equipment and pipework',
  },
  {
    id: 'installation-commissioning',
    index: '03',
    title: 'HVAC Installation & Commissioning',
    short: 'Installation and commissioning done to project requirements.',
    description:
      'Installation and commissioning work carried out according to the applicable project requirements — equipment setting, piping, ducting, with testing before handover.',
    applications: ['New construction projects', 'Fit-out projects', 'Retrofits and upgrades'],
    image:
      'https://images.pexels.com/photos/8961025/pexels-photo-8961025.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Site team in safety gear coordinating an HVAC installation',
  },
  {
    id: 'ventilation',
    index: '04',
    title: 'Ventilation Systems',
    short: 'Ventilation installation for suitable commercial applications.',
    description:
      'Ventilation installation work for suitable commercial and industrial applications — supply and exhaust systems, ducting and blowers installed to the project plan.',
    applications: ['Commercial kitchens', 'Basements and parking', 'Assembly spaces'],
    image:
      'https://images.pexels.com/photos/11538226/pexels-photo-11538226.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Supply air ducting installed in an industrial setting',
  },
  {
    id: 'maintenance-support',
    index: '05',
    title: 'HVAC Maintenance & Support',
    short: 'Servicing and support for installed HVAC systems.',
    description:
      'Maintenance and support for installed systems — periodic servicing, fault attendance and performance checks to keep commercial installations running reliably.',
    applications: ['Periodic servicing', 'Fault diagnosis and repair', 'System health checks'],
    image:
      'https://images.pexels.com/photos/7937299/pexels-photo-7937299.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Pressure gauges connected to pipework during HVAC maintenance',
  },
];
