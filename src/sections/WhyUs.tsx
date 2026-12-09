import { useRef } from 'react';
import { useRevealOnScroll } from '@/hooks/animations';

const points = [
  {
    title: 'Practical HVAC Experience',
    text: 'Experience working on commercial HVAC installations and varied project environments.',
  },
  {
    title: 'Focused Execution',
    text: 'Attention to project requirements, installation practices and coordination.',
  },
  {
    title: 'Direct Communication',
    text: 'A proprietor-led approach that keeps communication straightforward and accessible.',
  },
];

export default function WhyUs() {
  const ref = useRef<HTMLElement>(null);
  useRevealOnScroll(ref);

  return (
    <section ref={ref} className="bg-ink py-section-sm">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div data-reveal>
          <p className="eyebrow mb-5 flex items-center gap-3 text-accent">
            <span className="inline-block h-px w-10 bg-current" />
            Our Approach
          </p>
          <h2 className="max-w-3xl font-display text-display-lg text-paper">
            PRACTICAL EXPERIENCE. <span className="text-accent">PERSONAL ATTENTION.</span>
          </h2>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-paper/10 bg-paper/10 sm:mt-14 md:grid-cols-3">
          {points.map((point, i) => (
            <div key={point.title} data-reveal className="bg-ink p-6 sm:p-8 lg:p-10">
              <span className="font-display text-sm font-bold text-accent">0{i + 1}</span>
              <h3 className="mt-4 font-display text-xl font-bold text-paper">{point.title}</h3>
              <p className="mt-3 leading-relaxed text-paper/60">{point.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
