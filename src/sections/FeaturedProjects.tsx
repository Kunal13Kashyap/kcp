import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, ArrowRight } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import { projects } from '@/data/projects';
import { useImageReveal, useRevealOnScroll } from '@/hooks/animations';

export default function FeaturedProjects() {
  const ref = useRef<HTMLElement>(null);
  useRevealOnScroll(ref);
  useImageReveal(ref);

  const featured = projects.find((p) => p.featured)!;
  const others = projects.filter((p) => !p.featured).slice(0, 2);

  return (
    <section ref={ref} className="bg-paper py-section">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Selected Work"
            title={
              <>
                PROJECTS BUILT ON <span className="text-accent">PRECISION.</span>
              </>
            }
          />
          <Link data-reveal to="/projects" className="group inline-flex items-center gap-2 text-sm font-semibold text-ink/60 transition-colors hover:text-accent">
            View All Projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div data-img-reveal className="group relative mt-16 block overflow-hidden rounded-2xl">
          <Link to={`/projects/${featured.slug}`}>
            <div className="relative aspect-[16/9] overflow-hidden lg:aspect-[21/9]">
              <img
                src={featured.cover}
                alt={featured.gallery[0]?.alt || featured.title}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-12">
              <p className="eyebrow mb-3 flex items-center gap-3 text-accent">
                <span className="inline-block h-px w-8 bg-current" />
                Featured Project
              </p>
              <h3 className="font-display text-display-md font-extrabold text-paper">{featured.title}</h3>
              <p className="mt-2 flex items-center gap-2 text-sm text-paper/70">
                <MapPin className="h-4 w-4" />
                {featured.location}
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-paper/60">{featured.scope}</p>
            </div>
            <div className="absolute right-8 top-8 flex h-14 w-14 items-center justify-center rounded-lg bg-accent text-paper transition-transform duration-300 group-hover:rotate-45 lg:right-12 lg:top-12">
              <ArrowUpRight className="h-6 w-6" />
            </div>
          </Link>
        </div>

                <div className="mt-8 grid gap-8 md:grid-cols-2">
          {others.map((project) => (
            <Link key={project.slug} to={`/projects/${project.slug}`} className="group block" data-reveal>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <img
                  src={project.cover}
                  alt={`${project.title} — ${project.location}`}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/20" />
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h4 className="font-display text-xl font-bold tracking-tight text-ink transition-colors group-hover:text-accent">
                    {project.title}
                  </h4>
                  <p className="mt-1 text-sm text-ink/50">{project.location}</p>
                </div>
                <span className="mt-1 shrink-0 text-xs font-semibold uppercase tracking-eyebrow text-accent">
                  {project.category}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
