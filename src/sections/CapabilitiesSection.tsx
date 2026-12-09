import { useRef } from 'react';
import { Check } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import { useImageReveal, useRevealOnScroll } from '@/hooks/animations';

const capabilities = [
  {
    title: 'Hands-On Project Experience',
    text: 'Our work includes HVAC installation at Indira Gandhi International Airport, New Delhi, along with other commercial projects across the region.',
  },
  {
    title: 'Practical Installation Expertise',
    text: 'From refrigerant piping to ducting and commissioning, we focus on proper installation practices — the workmanship long-term performance depends on.',
  },
  {
    title: 'Direct Client Working',
    text: 'As a proprietor-led business, you work directly with the people executing your project. Clear communication from first discussion to handover.',
  },
  {
    title: 'Quality-Focused Execution',
    text: 'We coordinate with other teams, plan around site conditions and complete work to the applicable project requirements.',
  },
];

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
              eyebrow="Why Work With Us"
              title={
                <>
                  SMALL BUSINESS.
                  <br />
                  <span className="text-accent">PROFESSIONAL EXECUTION.</span>
                </>
              }
            />
            <div data-img-reveal className="mt-12 hidden overflow-hidden rounded-2xl lg:block">
              <img
                src="https://images.pexels.com/photos/8961065/pexels-photo-8961065.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Site team in safety gear coordinating HVAC installation works"
                className="aspect-[4/5] w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div className="flex flex-col justify-center gap-10 lg:col-span-7 lg:pl-10">
            {capabilities.map((cap) => (
              <div key={cap.title} data-reveal className="flex gap-6 border-b border-paper/10 pb-10 last:border-0">
                <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <div>
                  <h3 className="font-display text-xl font-bold text-paper lg:text-2xl">{cap.title}</h3>
                  <p className="mt-3 leading-relaxed text-paper/60">{cap.text}</p>
                </div>
              </div>
            ))}
            <div data-reveal className="flex items-center gap-3 text-sm text-paper/50">
              <Check className="h-4 w-4 text-accent" />
              Tested before handover — every installation.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
