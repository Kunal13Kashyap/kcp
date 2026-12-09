import { ArrowUpRight, Mail, Phone, MapPin } from 'lucide-react';
import { company } from '@/data/company';
import { services } from '@/data/services';

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'clients', label: 'Clients' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="bg-ink-950 text-paper">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 sm:gap-4">
              <img
                src="/assets/logo/logo.png"
                alt="Kashyap Cooling Point logo"
                className="h-12 w-auto shrink-0 object-contain sm:h-16"
              />
              <div className="max-w-[190px] font-display text-lg font-extrabold leading-tight tracking-tight sm:max-w-none sm:text-2xl">
                KASHYAP <span className="text-accent">COOLING POINT</span>
              </div>
            </div>
            <p className="mt-5 max-w-md leading-relaxed text-paper/60">{company.intro}</p>
            <div className="mt-8 space-y-3 text-sm">
              <a href={`mailto:${company.email}`} className="flex items-center gap-3 text-paper/70 transition-colors hover:text-accent">
                <Mail className="h-4 w-4 text-accent" /> {company.email}
              </a>
              <a href={company.phoneHref} className="flex items-center gap-3 text-paper/70 transition-colors hover:text-accent">
                <Phone className="h-4 w-4 text-accent" /> {company.phone}
              </a>
              <div className="flex items-center gap-3 text-paper/70">
                <MapPin className="h-4 w-4 text-accent" /> {company.address}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="eyebrow text-paper/40">Navigate</h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="text-paper/70 transition-colors hover:text-accent">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="eyebrow text-paper/40">Expertise</h3>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.id}>
                  <a href="#services" className="text-paper/70 transition-colors hover:text-accent">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-5 border-t border-paper/10 pt-6 sm:mt-16 sm:gap-6 sm:pt-8 md:flex-row md:items-center">
          <p className="text-xs text-paper/40">
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-paper transition-colors hover:text-accent"
          >
            Have an HVAC project in mind?
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
