import { useEffect, useRef } from 'react';
import { ArrowRight, MoveDown } from 'lucide-react';
import { gsap, prefersReducedMotion } from '@/hooks/animations';
import { useAnchorNav } from '@/hooks/useAnchorNav';

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollTo } = useAnchorNav();

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .from('[data-hero-img]', { scale: 1.15, duration: 2, ease: 'power2.out' })
        .from('[data-hero-overlay]', { opacity: 0, duration: 1.2 }, 0)
        .from('[data-hero-el]', { y: 50, opacity: 0, duration: 1, stagger: 0.12 }, 0.4)
        .from('[data-hero-line]', { yPercent: 110, duration: 1.1, stagger: 0.15, ease: 'power4.out' }, 0.5);
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="home" className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink lg:min-h-[92vh]">
      <div data-hero-img className="absolute inset-0 will-change-transform">
        <img
          src="https://images.pexels.com/photos/2464420/pexels-photo-2464420.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Industrial ceiling with integrated ventilation ducting across a large commercial installation"
          className="h-full w-full object-cover"
        />
      </div>
      <div
        data-hero-overlay
        className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-12 pt-32 sm:px-6 sm:pb-20 sm:pt-40 lg:px-10 lg:pb-28">
        <p data-hero-el className="eyebrow mb-6 flex items-center gap-3 text-accent">
          <span className="inline-block h-px w-10 bg-accent" />
          HVAC Engineering · Delhi NCR, India
        </p>
        <h1 className="font-display text-display-xl font-extrabold text-paper">
          <span className="block overflow-hidden">
            <span data-hero-line className="block">
              ENGINEERING COMFORT.
            </span>
          </span>
          <span className="block overflow-hidden">
            <span data-hero-line className="block text-accent">
              POWERING INFRASTRUCTURE.
            </span>
          </span>
        </h1>
        <div className="mt-8 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <p data-hero-el className="max-w-xl text-lg leading-relaxed text-paper/70">
            Commercial HVAC installation and air conditioning solutions, backed by hands-on project experience
            and a commitment to quality execution.
          </p>
          <div data-hero-el className="flex flex-wrap gap-4">
            <a href="#projects" onClick={(e) => scrollTo(e, 'projects')} className="btn-primary group">
              Explore Our Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#contact" onClick={(e) => scrollTo(e, 'contact')} className="btn-outline-light">
              Discuss Your Project
            </a>
          </div>
        </div>

        <div data-hero-el className="mt-10 flex items-center gap-3 text-xs uppercase tracking-eyebrow text-paper/40 sm:mt-16">
          <MoveDown className="h-4 w-4 animate-bounce" />
          Scroll
        </div>
      </div>
    </section>
  );
}
