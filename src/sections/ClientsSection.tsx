import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Building2 } from 'lucide-react';
import { clients } from '@/data/company';
import { useRevealOnScroll } from '@/hooks/animations';

export default function ClientsSection() {
  const ref = useRef<HTMLElement>(null);
  useRevealOnScroll(ref);

  return (
    <section ref={ref} className="bg-paper py-section-sm">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div data-reveal>
            <p className="eyebrow mb-4 flex items-center gap-3 text-accent-600">
              <span className="inline-block h-px w-10 bg-current" />
              Our Clients
            </p>
            <h2 className="font-display text-display-md text-ink">BUILT THROUGH WORK AND RELATIONSHIPS.</h2>
          </div>
          <Link data-reveal to="/clients" className="text-sm font-semibold text-ink/60 transition-colors hover:text-accent">
            View all clients
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-2 border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3 rounded-2xl overflow-hidden">
          {clients.map((client, i) => (
            <div
              key={`${client.name}-${i}`}
              data-reveal
              className="group flex min-h-28 flex-col justify-center bg-paper px-8 py-6 transition-colors duration-300 hover:bg-ink first:rounded-t-2xl last:rounded-b-2xl sm:last:rounded-bl-none sm:[&:nth-last-child(-n+3)]:rounded-br-2xl"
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
        <p data-reveal className="mt-6 text-xs text-ink/40">
          Client relationships shown reflect project work undertaken. Further client references are added as they
          are confirmed.
        </p>
      </div>
    </section>
  );
}
