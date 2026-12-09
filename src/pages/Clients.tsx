import { useRef } from 'react';
import { Building2 } from 'lucide-react';
import { clients } from '@/data/company';
import EnquiryCTA from '@/sections/EnquiryCTA';
import { useRevealOnScroll } from '@/hooks/animations';

export default function Clients() {
  const ref = useRef<HTMLDivElement>(null);
  useRevealOnScroll(ref);

  return (
    <div ref={ref}>
      <section className="bg-ink pb-16 pt-40 lg:pb-24 lg:pt-52">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p data-reveal className="eyebrow mb-6 flex items-center gap-3 text-accent">
            <span className="inline-block h-px w-10 bg-current" />
            Our Clients
          </p>
          <h1 data-reveal className="max-w-4xl font-display text-display-xl font-extrabold text-paper">
            RELATIONSHIPS BUILT THROUGH
            <br />
            <span className="text-accent">PROJECT WORK.</span>
          </h1>
          <p data-reveal className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/60">
            We value the opportunity to work with organizations across different commercial environments. Our
            project experience includes work at IGI Airport and other locations.
          </p>
        </div>
      </section>

      <section className="bg-paper py-section-sm">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-2 border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3 rounded-2xl overflow-hidden">
            {clients.map((client, i) => (
              <div
                key={`${client.name}-${i}`}
                data-reveal
                className="group flex min-h-32 flex-col justify-center bg-paper px-8 py-8 transition-colors duration-300 hover:bg-ink"
              >
                <Building2 className="h-6 w-6 text-accent transition-colors group-hover:text-accent-300" />
                <span className="mt-4 font-display text-lg font-bold tracking-tight text-ink transition-colors group-hover:text-paper">
                  {client.name}
                </span>
                {client.note && (
                  <span className="mt-2 text-xs uppercase tracking-eyebrow text-ink/40 transition-colors group-hover:text-paper/50">
                    {client.note}
                  </span>
                )}
              </div>
            ))}
          </div>

          <p data-reveal className="mt-10 max-w-3xl text-sm leading-relaxed text-ink/50">
            Client organizations shown reflect project work undertaken. Further client references are added as
            they are confirmed. Undertaking work at a facility does not imply an official partnership with or
            endorsement by its operator.
          </p>
        </div>
      </section>

      <EnquiryCTA />
    </div>
  );
}
