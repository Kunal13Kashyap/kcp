import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import EnquiryCTA from '@/sections/EnquiryCTA';
import { useImageReveal, useRevealOnScroll } from '@/hooks/animations';

const approach = [
  {
    title: 'Understanding Requirements',
    text: "Every project begins with understanding the site's requirements and the intended HVAC application.",
  },
  {
    title: 'Practical Execution',
    text: 'Focus on proper installation practices, coordination and attention to project requirements.',
  },
  {
    title: 'Client Communication',
    text: 'Clear communication maintained throughout the project — from first discussion to handover.',
  },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  useRevealOnScroll(ref);
  useImageReveal(ref);

  return (
    <div ref={ref}>
      <section className="bg-ink pb-16 pt-40 lg:pb-24 lg:pt-52">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p data-reveal className="eyebrow mb-6 flex items-center gap-3 text-accent">
            <span className="inline-block h-px w-10 bg-current" />
            About Kashyap Cooling Point
          </p>
          <h1 data-reveal className="max-w-4xl font-display text-display-xl font-extrabold text-paper">
            EXPERIENCE THAT GOES INTO
            <br />
            <span className="text-accent">EVERY INSTALLATION.</span>
          </h1>
          <p data-reveal className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/60">
            HVAC installation and air conditioning projects across commercial and industrial environments in
            Delhi NCR.
          </p>
        </div>
      </section>

      <section className="bg-paper py-section-sm">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p data-reveal className="text-lg leading-relaxed text-ink/70">
                Kashyap Cooling Point undertakes HVAC installation and air conditioning projects across
                commercial and industrial environments.
              </p>
              <p data-reveal className="mt-5 leading-relaxed text-ink/60">
                Based in Delhi NCR, the business focuses on practical HVAC solutions, careful installation work
                and understanding the requirements of each project.
              </p>
              <p data-reveal className="mt-5 leading-relaxed text-ink/60">
                With hands-on experience that includes work at IGI Airport, the business continues to undertake
                HVAC projects with a focus on dependable execution.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div data-img-reveal className="overflow-hidden rounded-2xl">
                <img
                  src="https://images.pexels.com/photos/3862384/pexels-photo-3862384.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Project planning and drawings for HVAC installation work"
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-dark py-section-sm">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeader
            dark
            eyebrow="Our Approach"
            title={
              <>
                HOW WE <span className="text-accent">WORK.</span>
              </>
            }
          />
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-paper/10 bg-paper/10 md:grid-cols-3">
            {approach.map((item, i) => (
              <div key={item.title} data-reveal className="bg-slate-dark p-8 lg:p-10">
                <span className="font-display text-sm font-bold text-accent">0{i + 1}</span>
                <h3 className="mt-4 font-display text-xl font-bold text-paper">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-paper/60">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-section-sm">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div data-img-reveal className="relative order-2 overflow-hidden rounded-2xl lg:order-1">
              <img
                src="https://images.pexels.com/photos/14018325/pexels-photo-14018325.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Placeholder photograph — replace with actual IGI Airport installation photograph"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="order-1 lg:order-2">
              <SectionHeader
                eyebrow="Project Experience"
                title={
                  <>
                    INCLUDING WORK AT <span className="text-accent">IGI AIRPORT.</span>
                  </>
                }
              />
              <p data-reveal className="mt-6 leading-relaxed text-ink/60">
                Our project experience includes HVAC installation work at Indira Gandhi International Airport,
                New Delhi — along with commercial installations across Delhi NCR.
              </p>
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
