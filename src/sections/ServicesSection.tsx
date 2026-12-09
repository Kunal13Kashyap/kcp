import { useRef, useState } from 'react';
import { Plus, ArrowRight } from 'lucide-react';
import { services } from '@/data/services';
import { useImageReveal, useRevealOnScroll } from '@/hooks/animations';
import { useAnchorNav } from '@/hooks/useAnchorNav';

export default function ServicesSection() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const { scrollTo } = useAnchorNav();
  useRevealOnScroll(ref);
  useImageReveal(ref);

  const activeService = services.find((s) => s.id === active);

  return (
    <section ref={ref} id="services" className="scroll-mt-20 bg-slate-dark py-section">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p data-reveal className="eyebrow mb-5 flex items-center gap-3 text-accent">
              <span className="inline-block h-px w-10 bg-current" />
              Our Services
            </p>
            <h2 data-reveal className="font-display text-display-lg text-paper">
              HVAC SOLUTIONS FOR <span className="text-accent">COMMERCIAL SPACES.</span>
            </h2>
          </div>
          <a
            data-reveal
            href="#contact"
            onClick={(e) => scrollTo(e, 'contact')}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-paper/70 transition-colors hover:text-accent"
          >
            Enquire About Services
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="mt-10 border-t border-paper/10 sm:mt-16">
          {services.map((service) => (
            <div
              key={service.id}
              data-reveal
              className="group relative border-b border-paper/10"
              onMouseEnter={() => setActive(service.id)}
              onMouseLeave={() => setActive(null)}
            >
              <a
                href="#contact"
                onClick={(e) => scrollTo(e, 'contact')}
                className="flex items-center justify-between gap-3 py-6 transition-all duration-300 sm:gap-6 sm:py-8 lg:py-10"
              >
                <div className="flex min-w-0 flex-1 items-baseline gap-3 sm:gap-6 lg:gap-10">
                  <span className="shrink-0 text-xs font-semibold text-accent">{service.index}</span>
                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-bold tracking-tight text-paper transition-colors duration-300 group-hover:text-accent sm:text-2xl lg:text-4xl">
                      {service.title}
                    </h3>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-paper/50 md:hidden">
                      {service.short}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-3 sm:gap-6">
                  <span className="hidden max-w-xs text-right text-sm text-paper/50 md:block">{service.short}</span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-paper/20 text-paper transition-all duration-300 group-hover:border-accent group-hover:bg-accent">
                    <Plus className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
                  </span>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>

      {activeService && (
        <div className="pointer-events-none fixed bottom-10 right-10 z-30 hidden w-80 xl:block" aria-hidden="true">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-paper/20 shadow-2xl">
            <img src={activeService.image} alt={activeService.imageAlt} className="h-full w-full object-cover" />
          </div>
        </div>
      )}
    </section>
  );
}
