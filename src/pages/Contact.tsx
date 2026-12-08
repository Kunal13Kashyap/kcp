import { MapPin, Mail, Phone, MessageCircle, Clock } from 'lucide-react';
import EnquiryForm from '@/components/EnquiryForm';
import { company } from '@/data/company';

export default function Contact() {
  return (
    <div>
      <section className="bg-ink pb-16 pt-40 lg:pb-20 lg:pt-52">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="eyebrow mb-6 flex items-center gap-3 text-accent">
            <span className="inline-block h-px w-10 bg-current" />
            Contact
          </p>
          <h1 className="max-w-4xl font-display text-display-xl font-extrabold text-paper">
            LET&apos;S DISCUSS
            <br />
            <span className="text-accent">YOUR PROJECT.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/60">
            Have a commercial or industrial HVAC requirement? Send us your project details and our team will respond.
          </p>
        </div>
      </section>

      <section className="bg-paper py-section-sm">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-display-sm text-ink">Business Enquiries</h2>
              <div className="mt-8 space-y-6">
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
                  <Phone className="h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-eyebrow text-ink/40">Phone</p>
                    <a href={company.phoneHref} className="mt-1 block text-ink transition-colors hover:text-accent">
                      {company.phone}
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
                <div className="flex gap-4">
                  <Clock className="h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-eyebrow text-ink/40">Business Hours</p>
                    <p className="mt-1 text-ink">Monday – Saturday · 9:00 AM – 6:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <p className="text-xs font-semibold uppercase tracking-eyebrow text-ink/40">Find Us</p>
                <div className="mt-3 border border-ink/10 bg-paper-dark rounded-xl overflow-hidden">
                  <iframe
                    title="Company location map"
                    src={`https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&output=embed`}
                    className="aspect-[4/3] w-full"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="border border-ink/10 bg-paper-light rounded-2xl p-8 lg:p-12">
                <h2 className="font-display text-display-sm text-ink">Project Enquiry Form</h2>
                <p className="mt-2 text-ink/50">Fields marked with * are required.</p>
                <div className="mt-8">
                  <EnquiryForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
