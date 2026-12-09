import { useRef } from 'react';
import { MapPin } from 'lucide-react';
import { projects } from '@/data/projects';
import { useImageReveal, useRevealOnScroll } from '@/hooks/animations';

export default function SelectedProjects() {
  const ref = useRef<HTMLElement>(null);
  useRevealOnScroll(ref);
  useImageReveal(ref);

  const selected = projects.filter((p) => !p.featured);

  return (
    <section ref={ref} className="bg-paper-dark py-section-sm">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div data-reveal>
          <p className="eyebrow mb-5 flex items-center gap-3 text-accent-600">
            <span className="inline-block h-px w-10 bg-current" />
            Selected Work
          </p>
          <h2 className="font-display text-display-lg text-ink">
            WORK ACROSS DIFFERENT <span className="text-accent">ENVIRONMENTS.</span>
          </h2>
        </div>

        <div className="mt-10 grid gap-10 sm:mt-14 sm:gap-8 md:grid-cols-2">
          {selected.map((project, i) => (
            <div key={project.slug} data-reveal className={`group block ${i % 2 === 1 ? 'md:mt-12' : ''}`}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <img
                  src={project.cover}
                  alt={`${project.title} — ${project.location}`}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/20" />
              </div>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight text-ink transition-colors group-hover:text-accent-600">
                    {project.title}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-ink/50">
                    <MapPin className="h-3.5 w-3.5" />
                    {project.location}
                  </p>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/60">{project.description}</p>
                </div>
                <span className="shrink-0 text-xs font-semibold uppercase tracking-eyebrow text-accent-600 sm:mt-1">
                  {project.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
