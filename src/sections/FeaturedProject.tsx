import { useRef } from 'react';
import { MapPin, ArrowUpRight } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import { getProject } from '@/data/projects';
import { useImageReveal, useRevealOnScroll } from '@/hooks/animations';

export default function FeaturedProject() {
  const ref = useRef<HTMLElement>(null);
  const { scrollTo } = useAnchorNav();
  useRevealOnScroll(ref);
  useImageReveal(ref);

  const featured = getProject('igi-airport-new-delhi')!;
  const gallery = featured.gallery.slice(1, 3);

  return (
    <section ref={ref} id="projects" className="scroll-mt-20 bg-paper py-section">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="Featured Project"
          title={
            <>
              PROJECT EXPERIENCE AT <span className="text-accent">IGI AIRPORT.</span>
            </>
          }
        />

        <div data-img-reveal className="group relative mt-16 block overflow-hidden rounded-2xl">
          <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[16/9] lg:aspect-[21/9]">
            <img
              src={featured.cover}
              alt={featured.gallery[0]?.alt || featured.title}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8 lg:p-12">
            <p className="eyebrow mb-3 flex items-center gap-3 text-accent">
              <span className="inline-block h-px w-8 bg-current" />
              Indira Gandhi International Airport
            </p>
            <h3 className="font-display text-display-md font-extrabold text-paper">{featured.title}</h3>
            <p className="mt-2 flex items-center gap-2 text-sm text-paper/70">
              <MapPin className="h-4 w-4" />
              {featured.location}
            </p>
            <p className="mt-3 max-w-xl text-xs leading-relaxed text-paper/60 sm:text-sm">{featured.description}</p>
          </div>
          <div className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-lg bg-accent text-paper transition-transform duration-300 group-hover:rotate-45 sm:right-8 sm:top-8 sm:h-14 sm:w-14 lg:right-12 lg:top-12">
            <ArrowUpRight className="h-6 w-6" />
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:mt-8 sm:gap-6 md:grid-cols-2">
          {gallery.map((img) => (
            <div key={img.src} data-img-reveal className="overflow-hidden rounded-xl">
              <img
                src={img.src}
                alt={img.alt}
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        <p data-reveal className="mt-8 max-w-3xl text-sm leading-relaxed text-ink/50">
          Work undertaken at the facility as part of HVAC installation projects. This does not imply an official
          partnership with or endorsement by the airport operator.
        </p>
      </div>
    </section>
  );
}
