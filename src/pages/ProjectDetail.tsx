import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, Tag, Wrench, Layers, ArrowRight } from 'lucide-react';
import { getProject, projects } from '@/data/projects';
import { useImageReveal, useRevealOnScroll } from '@/hooks/animations';
import EnquiryCTA from '@/sections/EnquiryCTA';

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = getProject(slug || '');
  const [lightbox, setLightbox] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  useRevealOnScroll(ref);
  useImageReveal(ref);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightbox]);

  if (!project) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 bg-paper pt-20">
        <h1 className="font-display text-display-md text-ink">Project not found</h1>
        <Link to="/projects" className="btn-outline-dark">
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>
      </div>
    );
  }

  const related = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <div>
      <section className="relative flex min-h-[70vh] items-end overflow-hidden bg-ink">
        <img
          src={project.cover}
          alt={project.gallery[0]?.alt || project.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/20" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-14 pt-40 lg:px-10">
          <Link to="/projects" className="mb-8 inline-flex items-center gap-2 text-sm text-paper/60 transition-colors hover:text-accent">
            <ArrowLeft className="h-4 w-4" />
            All Projects
          </Link>
          <p className="eyebrow mb-4 flex items-center gap-3 text-accent">
            <span className="inline-block h-px w-10 bg-current" />
            {project.category}
          </p>
          <h1 className="max-w-4xl font-display text-display-lg font-extrabold text-paper">{project.title}</h1>
          <p className="mt-4 flex items-center gap-2 text-paper/70">
            <MapPin className="h-4 w-4" />
            {project.location}
          </p>
        </div>
      </section>

      <section className="bg-paper py-section-sm">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="eyebrow text-accent-600">Project Overview</h2>
              <p className="mt-6 text-lg leading-relaxed text-ink/70">{project.description}</p>
            </div>
            <div className="lg:col-span-5">
              <dl className="divide-y divide-ink/10 border-y border-ink/10">
                <div className="flex gap-4 py-5">
                  <Layers className="h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-eyebrow text-ink/40">Scope of Work</dt>
                    <dd className="mt-1 text-ink/80">{project.scope}</dd>
                  </div>
                </div>
                <div className="flex gap-4 py-5">
                  <Wrench className="h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-eyebrow text-ink/40">Systems Involved</dt>
                    <dd className="mt-1 text-ink/80">{project.systems}</dd>
                  </div>
                </div>
                <div className="flex gap-4 py-5">
                  <Tag className="h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-eyebrow text-ink/40">Category / Year</dt>
                    <dd className="mt-1 text-ink/80">
                      {project.category} · {project.year}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper-dark py-section-sm">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <h2 className="eyebrow mb-10 text-accent-600">Project Gallery</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {project.gallery.map((img, i) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setLightbox(i)}
                className={`group relative cursor-zoom-in overflow-hidden rounded-xl ${i === 0 ? 'md:col-span-2' : ''}`}
                aria-label={`View image: ${img.alt}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                    i === 0 ? 'aspect-[21/9]' : 'aspect-[4/3]'
                  }`}
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-section-sm">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-display-sm text-ink">More Projects</h2>
            <Link to="/projects" className="group inline-flex items-center gap-2 text-sm font-semibold text-ink/60 hover:text-accent">
              View All
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {related.map((p) => (
              <Link key={p.slug} to={`/projects/${p.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                  <img
                    src={p.cover}
                    alt={`${p.title} — ${p.location}`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-ink transition-colors group-hover:text-accent-600">
                  {p.title}
                </h3>
                <p className="mt-1 text-sm text-ink/50">{p.location}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink-950/95 p-6"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
        >
          <img
            src={project.gallery[lightbox].src}
            alt={project.gallery[lightbox].alt}
            className="max-h-[85vh] max-w-full object-contain"
          />
          <button
            type="button"
            className="absolute right-6 top-6 text-paper/70 transition-colors hover:text-paper"
            onClick={() => setLightbox(null)}
            aria-label="Close image viewer"
          >
            <ArrowLeft className="h-6 w-6 rotate-45" />
          </button>
        </div>
      )}

      <EnquiryCTA />
    </div>
  );
}
