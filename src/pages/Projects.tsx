import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, ArrowRight } from 'lucide-react';
import { projects, projectCategories } from '@/data/projects';
import { useImageReveal, useRevealOnScroll } from '@/hooks/animations';
import EnquiryCTA from '@/sections/EnquiryCTA';

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const [category, setCategory] = useState('All');
  useRevealOnScroll(ref);
  useImageReveal(ref);

  const featured = projects.find((p) => p.featured)!;
  const filtered = category === 'All' ? projects.filter((p) => !p.featured) : projects.filter((p) => p.category === category);

  return (
    <div ref={ref}>
      <section className="bg-ink pb-16 pt-40 lg:pb-24 lg:pt-52">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p data-reveal className="eyebrow mb-6 flex items-center gap-3 text-accent">
            <span className="inline-block h-px w-10 bg-current" />
            Projects
          </p>
          <h1 data-reveal className="max-w-4xl font-display text-display-xl font-extrabold text-paper">
            THE WORK SPEAKS
            <br />
            <span className="text-accent">FOR ITSELF.</span>
          </h1>
          <p data-reveal className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/60">
            Commercial and infrastructure HVAC installations across Delhi NCR and beyond.
          </p>
        </div>
      </section>

      <section className="bg-paper py-section-sm">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div data-img-reveal className="group relative block overflow-hidden rounded-2xl">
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
                  Featured Case Study
                </p>
                <h2 className="font-display text-display-md font-extrabold text-paper">{featured.title}</h2>
                <p className="mt-2 flex items-center gap-2 text-sm text-paper/70">
                  <MapPin className="h-4 w-4" />
                  {featured.location}
                </p>
              </div>
              <div className="absolute right-8 top-8 flex h-14 w-14 items-center justify-center bg-accent text-paper transition-transform duration-300 group-hover:rotate-45 lg:right-12 lg:top-12">
                <ArrowUpRight className="h-6 w-6" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-paper-dark py-section-sm">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-wrap gap-2">
            {projectCategories
              .filter((c) => c !== 'Infrastructure')
              .map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={`border px-5 py-2.5 text-sm font-semibold transition-colors ${
                    category === c
                      ? 'border-ink bg-ink text-paper'
                      : 'border-ink/20 text-ink/60 hover:border-ink hover:text-ink'
                  }`}
                >
                  {c}
                </button>
              ))}
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <Link key={project.slug} to={`/projects/${project.slug}`} className="group block" data-reveal>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                  <img
                    src={project.cover}
                    alt={`${project.title} — ${project.location}`}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/25" />
                  <div className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center bg-paper text-ink opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <ArrowUpRight className="h-5 w-5" />
                  </div>
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-tight text-ink transition-colors group-hover:text-accent-600">
                      {project.title}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-ink/50">
                      <MapPin className="h-3.5 w-3.5" />
                      {project.location}
                    </p>
                  </div>
                  <span className="mt-1 shrink-0 text-xs font-semibold uppercase tracking-eyebrow text-accent-600">
                    {project.category}
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="mt-12 text-ink/50">No projects in this category yet.</p>
          )}
        </div>
      </section>

      <EnquiryCTA />
    </div>
  );
}
