import { useRef } from 'react';
import { Building2, ShieldCheck } from 'lucide-react';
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
            Clients
          </p>
          <h1 data-reveal className="max-w-4xl font-display text-display-xl font-extrabold text-paper">
            RELATIONSHIPS BUILT ON
            <br />
            <span className="text-accent">DELIVERED WORK.</span>
          </h1>
          <p data-reveal className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/60">
            Organisations that have trusted us with their HVAC requirements — shown only where work is verified.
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

          <div data-reveal className="mt-10 flex items-start gap-4 rounded-2xl border border-ink/10 bg-paper-dark p-6">
            <ShieldCheck className="h-6 w-6 shrink-0 text-accent" />
            <p className="max-w-3xl text-sm leading-relaxed text-ink/60">
              We display only verified client relationships and project associations. Logos are shown only where
              provided by the client; no endorsement or official partnership is implied. New client references are
              added as they are confirmed by the company.
            </p>
          </div>
        </div>
      </section>

      <EnquiryCTA />
    </div>
  );
}
