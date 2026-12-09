import { useRef } from 'react';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import EnquiryForm from '@/components/EnquiryForm';
import { company } from '@/data/company';
import { useRevealOnScroll } from '@/hooks/animations';

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  useRevealOnScroll(ref);

  return (
    <section ref={ref} id="contact" className="scroll-mt-20 bg-paper py-section">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="Let's Discuss Your Project"
          title={
            <>
              HAVE AN HVAC PROJECT <span className="text-accent">IN MIND?</span>
            </>
          }
          description="Get in touch to discuss your commercial air conditioning or HVAC installation requirements."
        />

        <div className="mt-10 grid gap-10 sm:mt-14 sm:gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="space-y-6">
              <div className="flex gap-4">
                <Phone className="h-5 w-5 shrink-0 text-accent" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-eyebrow text-ink/40">Phone</p>
                  <a href={company.phoneHref} className="mt-1 block text-ink transition-colors hover:text-accent">
                    {company.phone}
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <Mail className="h-5 w-5 shrink-0 text-accent" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-eyebrow text-ink/40">Email</p>
                  <a href={`mailto:${company.email}`} className="mt-1 block text-ink transition-colors hover:text-accent">
                    {company.email}
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <MessageCircle className="h-5 w-5 shrink-0 text-accent" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-eyebrow text-ink/40">WhatsApp</p>
                  <a
                    href={company.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-ink transition-colors hover:text-accent"
                  >
                    Message us directly
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <MapPin className="h-5 w-5 shrink-0 text-accent" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-eyebrow text-ink/40">Location</p>
                  <p className="mt-1 text-ink">{company.address}</p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <p className="text-xs font-semibold uppercase tracking-eyebrow text-ink/40">Find Us</p>
              <div className="mt-3 overflow-hidden rounded-xl border border-ink/10 bg-paper-dark">
                <iframe
                  title="Business location map"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&output=embed`}
                  className="aspect-[4/3] w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-ink/10 bg-paper-light p-5 sm:p-8 lg:p-12">
              <h3 className="font-display text-display-sm text-ink">Project Enquiry Form</h3>
              <p className="mt-2 text-ink/50">Fields marked with * are required.</p>
              <div className="mt-8">
                <EnquiryForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
