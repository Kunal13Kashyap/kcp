import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import { useImageReveal, useParallax, useRevealOnScroll } from '@/hooks/animations';
import { useAnchorNav } from '@/hooks/useAnchorNav';

export default function IntroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollTo } = useAnchorNav();
  useRevealOnScroll(ref);
  useImageReveal(ref);
  useParallax(ref);

  return (
    <section ref={ref} id="about" className="scroll-mt-20 bg-paper py-section">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="Who We Are"
              title={
                <>
                  ENGINEERING ENVIRONMENTS
                  <br />
                  WHERE PERFORMANCE <span className="text-accent">MATTERS.</span>
                </>
              }
            />
            <p data-reveal className="mt-8 max-w-xl text-lg leading-relaxed text-ink/70">
              Kashyap Cooling Point is a proprietor-led HVAC engineering and installation business based in
              Delhi NCR. We undertake commercial and industrial air conditioning work, including VRV / VRF
              systems, centralized air conditioning and ventilation installations.
            </p>
            <p data-reveal className="mt-5 max-w-xl leading-relaxed text-ink/60">
              Our work includes projects at Indira Gandhi International Airport, New Delhi, along with other
              commercial installations. We focus on understanding project requirements, practical execution and
              delivering reliable HVAC installation work.
            </p>
            <div data-reveal className="mt-10">
              <a href="#services" onClick={(e) => scrollTo(e, 'services')} className="btn-outline-dark group">
                Explore Our Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div data-img-reveal className="relative overflow-hidden rounded-2xl">
              <img
                src="https://images.pexels.com/photos/1000753/pexels-photo-1000753.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Industrial building facade with large-scale ventilation ducting installed"
                className="aspect-[4/5] w-full object-cover"
                loading="lazy"
              />
            </div>
            <p data-reveal className="mt-4 flex items-center gap-2 text-xs uppercase tracking-eyebrow text-ink/40">
              <span className="inline-block h-px w-8 bg-accent" />
              Installation works · Delhi NCR
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
