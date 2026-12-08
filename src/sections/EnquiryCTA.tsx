import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { company } from '@/data/company';
import { useImageReveal, useRevealOnScroll } from '@/hooks/animations';

export default function EnquiryCTA() {
  const ref = useRef<HTMLElement>(null);
  useRevealOnScroll(ref);
  useImageReveal(ref);

  return (
    <section ref={ref} className="relative overflow-hidden bg-slate-dark py-section">
      <div data-img-reveal className="absolute inset-0 overflow-hidden">
        <img
          src="https://images.pexels.com/photos/32032996/pexels-photo-32032996.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Metallic ventilation system installed in a commercial environment"
          className="h-full w-full object-cover opacity-25"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-dark via-slate-dark/80 to-slate-dark/60" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl">
          <p data-reveal className="eyebrow mb-5 flex items-center gap-3 text-accent">
            <span className="inline-block h-px w-10 bg-current" />
            Start a Conversation
          </p>
          <h2 data-reveal className="font-display text-display-lg font-extrabold text-paper">
            LET&apos;S ENGINEER YOUR <span className="text-accent">NEXT PROJECT.</span>
          </h2>
          <p data-reveal className="mt-6 text-lg leading-relaxed text-paper/70">
            Have a commercial HVAC requirement? Let&apos;s discuss your project.
          </p>
          <div data-reveal className="mt-10 flex flex-wrap gap-4">
            <Link to="/contact" className="btn-primary group">
              Discuss Your Project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a href={company.phoneHref} className="btn-outline-light">
              <Phone className="h-4 w-4" />
              {company.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
