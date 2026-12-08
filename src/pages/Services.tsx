import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { services } from '@/data/services';
import EnquiryCTA from '@/sections/EnquiryCTA';
import { useImageReveal, useRevealOnScroll } from '@/hooks/animations';

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  useRevealOnScroll(ref);
  useImageReveal(ref);

  return (
    <div ref={ref}>
      <section className="bg-ink pb-16 pt-40 lg:pb-24 lg:pt-52">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p data-reveal className="eyebrow mb-6 flex items-center gap-3 text-accent">
            <span className="inline-block h-px w-10 bg-current" />
            Services
          </p>
          <h1 data-reveal className="max-w-4xl font-display text-display-xl font-extrabold text-paper">
            TECHNICAL EXPERTISE,
            <br />
            <span className="text-accent">END-TO-END EXECUTION.</span>
          </h1>
          <p data-reveal className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/60">
            From system engineering to commissioning — complete HVAC solutions for commercial and industrial
            environments.
          </p>
        </div>
      </section>

      <div className="bg-paper">
        {services.map((service, i) => (
          <section
            key={service.id}
            id={service.id}
            className={`scroll-mt-24 py-section-sm ${i % 2 === 1 ? 'bg-paper-dark' : ''}`}
          >
            <div className="mx-auto max-w-7xl px-6 lg:px-10">
              <div className={`grid items-center gap-12 lg:grid-cols-12 ${i % 2 === 1 ? '' : ''}`}>
                <div className={`lg:col-span-7 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <p data-reveal className="font-display text-6xl font-extrabold text-ink/10 lg:text-8xl">
                    {service.index}
                  </p>
                  <h2 data-reveal className="font-display text-display-md text-ink">
                    {service.title}
                  </h2>
                  <p data-reveal className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">
                    {service.description}
                  </p>
                  <div data-reveal className="mt-8">
                    <h3 className="eyebrow text-ink/40">Applications</h3>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {service.applications.map((app) => (
                        <li key={app} className="flex items-center gap-3 text-sm text-ink/70">
                          <Check className="h-4 w-4 shrink-0 text-accent" />
                          {app}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div data-reveal className="mt-10">
                    <Link to="/contact" className="btn-outline-dark group">
                      Enquire About This Service
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
                <div className={`lg:col-span-5 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div data-img-reveal className="overflow-hidden rounded-2xl">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      className="aspect-[4/3] w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <EnquiryCTA />
    </div>
  );
}
