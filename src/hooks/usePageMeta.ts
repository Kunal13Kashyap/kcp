import { useEffect } from 'react';

const metaDescription = document.querySelector('meta[name="description"]');
const ogTitle = document.querySelector('meta[property="og:title"]');
const ogDescription = document.querySelector('meta[property="og:description"]');

const pageMeta: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Kashyap Cooling Point — HVAC Engineering & Installation | Delhi NCR',
    description:
      'Commercial HVAC engineering and installation company in Delhi NCR — VRV/VRF systems, centralized air conditioning and ventilation. Project experience includes IGI Airport, New Delhi.',
  },
  '/about': {
    title: 'About Us — Kashyap Cooling Point | HVAC Engineering, Delhi NCR',
    description:
      'Learn about Kashyap Cooling Point — an HVAC engineering and installation company in Delhi NCR delivering commercial and industrial systems, including works at IGI Airport.',
  },
  '/services': {
    title: 'Services — VRV/VRF, Centralized AC & Ventilation | Kashyap Cooling Point',
    description:
      'HVAC services: VRV/VRF systems, centralized air conditioning, installation and commissioning, ventilation, commercial HVAC solutions and maintenance across Delhi NCR.',
  },
  '/projects': {
    title: 'Projects — HVAC Installations & Case Studies | Kashyap Cooling Point',
    description:
      'Explore HVAC installation projects by Kashyap Cooling Point, including featured works at Indira Gandhi International Airport, New Delhi, and commercial projects across Delhi NCR.',
  },
  '/clients': {
    title: 'Clients & Organisations — Kashyap Cooling Point',
    description:
      'Verified clients and organisations served by Kashyap Cooling Point through commercial and infrastructure HVAC projects.',
  },
  '/contact': {
    title: 'Contact — Discuss Your HVAC Project | Kashyap Cooling Point',
    description:
      'Get in touch with Kashyap Cooling Point for commercial and industrial HVAC enquiries in Delhi NCR. Phone, email, WhatsApp and project enquiry form.',
  },
};

export function usePageMeta(pathname: string) {
  useEffect(() => {
    const baseKey = '/' + (pathname.split('/')[1] || '');
    const meta = pageMeta[baseKey] || pageMeta['/'];
    document.title = meta.title;
    metaDescription?.setAttribute('content', meta.description);
    ogTitle?.setAttribute('content', meta.title);
    ogDescription?.setAttribute('content', meta.description);
  }, [pathname]);
}
