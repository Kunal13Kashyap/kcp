import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import EnquiryCTA from '@/sections/EnquiryCTA';
import { useImageReveal, useParallax, useRevealOnScroll } from '@/hooks/animations';

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  useRevealOnScroll(ref);
  useImageReveal(ref);
  useParallax(ref);

  return (
    <div ref={ref}>
      <section className="bg-ink pb-16 pt-40 lg:pb-24 lg:pt-52">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p data-reveal className="eyebrow mb-6 flex items-center gap-3 text-accent">
            <span className="inline-block h-px w-10 bg-current" />
            About Us
          </p>
          <h1 data-reveal className="max-w-4xl font-display text-display-xl font-extrabold text-paper">
            HVAC ENGINEERING,
            <br />
            <span className="text-accent">EXECUTED WITH PRECISION.</span>
          </h1>
          <p data-reveal className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/60">
            A Delhi NCR based engineering and installation company delivering commercial and industrial HVAC
            systems across demanding environments.
          </p>
        </div>
      </section>

      <section className="bg-paper py-section">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="Our Background"
                title={
                  <>
                    BUILT ON HANDS-ON <span className="text-accent">ENGINEERING.</span>
                  </>
                }
              />
              <p data-reveal className="mt-8 text-lg leading-relaxed text-ink/70">
                Kashyap Cooling Point is an HVAC engineering and installation company based in Delhi NCR, India.
                We specialise in commercial and industrial air conditioning — VRV / VRF systems, centralized air
                conditioning, and ventilation — for clients who need systems that perform reliably under real
                commercial loads.
              </p>
              <p data-reveal className="mt-5 leading-relaxed text-ink/60">
                Our project portfolio includes HVAC installation works at Indira Gandhi International Airport, New
                Delhi — among the most demanding infrastructure environments in the country — alongside commercial
                complexes, offices and industrial facilities across the region.
              </p>
              <p data-reveal className="mt-5 leading-relaxed text-ink/60">
                We approach every project the same way: understand the space, engineer the system around it, and
                execute the installation with the discipline that long-term performance demands.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div data-img-reveal className="overflow-hidden rounded-2xl">
                <img
                  src="https://images.pexels.com/photos/3862384/pexels-photo-3862384.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Engineers reviewing HVAC installation drawings and plans"
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                />
              </div>
              <p data-reveal className="mt-4 flex items-center gap-2 text-xs uppercase tracking-eyebrow text-ink/40">
                <span className="inline-block h-px w-8 bg-accent" />
                Engineering coordination · Project planning
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-dark py-section">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeader
            dark
            eyebrow="Engineering Philosophy"
            title={
              <>
                THE SYSTEM IS ONLY AS GOOD AS <span className="text-accent">ITS INSTALLATION.</span>
              </>
            }
          />
          <div className="mt-14 grid gap-px border border-paper/10 bg-paper/10 md:grid-cols-3">
            {[
              {
                title: 'Engineer the Space',
                text: 'Every building behaves differently. We study load patterns, occupancy and architecture before a single unit is placed.',
              },
              {
                title: 'Install with Discipline',
                text: 'Piping runs, ducting routes, drainage and clearances — executed to specification, because workmanship decides reliability.',
              },
              {
                title: 'Commission to Perform',
                text: 'Testing, balancing and documentation before handover. A system isn\'t finished when it runs — it\'s finished when it performs.',
              },
            ].map((item) => (
              <div key={item.title} data-reveal className="bg-slate-dark p-8 lg:p-10">
                <h3 className="font-display text-xl font-bold text-paper">{item.title}</h3>
                <p className="mt-4 leading-relaxed text-paper/60">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-section">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div data-img-reveal className="relative order-2 overflow-hidden rounded-2xl lg:order-1">
              <img
                src="https://images.pexels.com/photos/2464420/pexels-photo-2464420.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Exposed ductwork and services installed across a commercial ceiling"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="order-1 lg:order-2">
              <SectionHeader
                eyebrow="Capabilities"
                title={
                  <>
                    WHAT WE BRING TO <span className="text-accent">YOUR PROJECT.</span>
                  </>
                }
              />
              <ul className="mt-10 space-y-6">
                {[
                  'Commercial and infrastructure project experience, including works at IGI Airport, New Delhi',
                  'Full-scope HVAC installation — equipment, piping, ducting, insulation and controls',
                  'VRV / VRF and centralized system expertise',
                  'Coordination with consultants, main contractors and other trades',
                  'Tested, balanced and commissioned handovers',
                ].map((item) => (
                  <li key={item} data-reveal className="flex gap-4 border-b border-ink/10 pb-6">
                    <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span className="leading-relaxed text-ink/70">{item}</span>
                  </li>
                ))}
              </ul>
              <div data-reveal className="mt-10">
                <Link to="/projects" className="btn-outline-dark group">
                  See Our Projects
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EnquiryCTA />
    </div>
  );
}
