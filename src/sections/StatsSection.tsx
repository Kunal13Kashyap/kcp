import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '@/hooks/animations';

interface Stat {
  id: string;
  label: string;
  target: number;
  suffix: string;
  placeholder: boolean;
}

export default function StatsSection({ stats }: { stats: Stat[] }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      el.querySelectorAll<HTMLElement>('[data-count]').forEach((node) => {
        const target = Number(node.dataset.count || '0');
        const counter = { value: 0 };
        gsap.to(counter, {
          value: target,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 80%', once: true },
          onUpdate: () => {
            node.textContent = String(Math.round(counter.value)).padStart(2, '0');
          },
        });
      });
      gsap.from(el.querySelectorAll('[data-stat-item]'), {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 80%', once: true },
      });
    }, el);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="bg-accent">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.id} data-stat-item className="px-6 py-12 text-paper lg:py-16 lg:px-10">
            <div className="font-display text-5xl font-extrabold tracking-tight lg:text-6xl">
              <span data-count={stat.target} data-placeholder={stat.placeholder || undefined}>
                {stat.placeholder ? '--' : '00'}
              </span>
              <span>{stat.suffix}</span>
            </div>
            <p className="mt-3 text-sm font-medium text-paper/80">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
