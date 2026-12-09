import { useRef } from 'react';
import { Building2 } from 'lucide-react';
import { clients } from '@/data/company';
import { useRevealOnScroll } from '@/hooks/animations';

export default function Clients() {
  const ref = useRef<HTMLElement>(null);
  useRevealOnScroll(ref);

  return (
    <section ref={ref} id="clients" className="scroll-mt-20 bg-paper py-section-sm">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div data-reveal>
          <p className="eyebrow mb-5 flex items-center gap-3 text-accent-600">
            <span className="inline-block h-px w-10 bg-current" />
            Our Clients
          </p>
          <h2 className="font-display text-display-lg text-ink">
            RELATIONSHIPS BUILT <span className="text-accent">THROUGH WORK.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/60">
            We value the opportunity to work with organizations across different commercial environments. Our
            project experience reflects the importance of dependable execution and professional working
            relationships.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-2 overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
          {clients.map((client, i) => (
            <div
              key={`${client.name}-${i}`}
              data-reveal
              className="group flex min-h-28 flex-col justify-center rounded-lg bg-paper px-8 py-6 transition-colors duration-300 hover:bg-ink"
            >
              <div className="flex items-center gap-3">
                <Building2 className="h-5 w-5 shrink-0 text-accent transition-colors group-hover:text-accent-300" />
                <span className="font-display text-base font-bold tracking-tight text-ink transition-colors group-hover:text-paper">
                  {client.name}
                </span>
              </div>
              {client.note && (
                <span className="mt-2 text-xs uppercase tracking-eyebrow text-ink/40 transition-colors group-hover:text-paper/50">
                  {client.note}
                </span>
              )}
            </div>
          ))}
        </div>

        <p data-reveal className="mt-6 max-w-3xl text-xs leading-relaxed text-ink/40">
          Client organizations shown reflect project work undertaken. Further client references are added as they
          are confirmed. Undertaking work at a facility does not imply an official partnership with or endorsement
          by its operator.
        </p>
      </div>
    </section>
  );
}
