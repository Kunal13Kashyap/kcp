import { useRef } from 'react';
import { Check } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import { capabilities } from '@/data/company';
import { useImageReveal, useRevealOnScroll } from '@/hooks/animations';

export default function CapabilitiesSection() {
  const ref = useRef<HTMLElement>(null);
  useRevealOnScroll(ref);
  useImageReveal(ref);

  return (
    <section ref={ref} className="bg-ink py-section">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              dark
              eyebrow="Why Kashyap Cooling Point"
              title={
                <>
                  ENGINEERING DISCIPLINE,
                  <br />
                  <span className="text-accent">DELIVERED ON SITE.</span>
                </>
              }
            />
            <div data-img-reveal className="mt-12 hidden overflow-hidden rounded-2xl lg:block">
              <img
                src="https://images.pexels.com/photos/8961065/pexels-photo-8961065.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Site engineers in safety gear coordinating works on an active project"
                className="aspect-[4/5] w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div className="flex flex-col justify-center gap-10 lg:col-span-7 lg:pl-10">
            {capabilities.map((cap, i) => (
              <div key={cap.title} data-reveal className="flex gap-6 border-b border-paper/10 pb-10 last:border-0">
                <span className="font-display text-sm font-bold text-accent">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-xl font-bold text-paper lg:text-2xl">{cap.title}</h3>
                  <p className="mt-3 leading-relaxed text-paper/60">{cap.text}</p>
                </div>
              </div>
            ))}
            <div data-reveal className="flex items-center gap-3 text-sm text-paper/50">
              <Check className="h-4 w-4 text-accent" />
              Tested, balanced and commissioned before handover — every installation.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
