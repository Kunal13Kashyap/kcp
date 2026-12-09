import { FormEvent, useState } from 'react';
import { CheckCircle2, Loader2, AlertCircle, MessageCircle } from 'lucide-react';
import { submitEnquiry } from '@/services/enquiryService';
import { company } from '@/data/company';

const projectTypes = [
  'VRV / VRF System',
  'Centralized Air Conditioning',
  'Ventilation System',
  'HVAC Installation & Commissioning',
  'Maintenance / AMC',
  'Other',
];

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function EnquiryForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (data: Record<string, string>) => {
    const next: Record<string, string> = {};
    if (!data.name?.trim()) next.name = 'Please enter your name.';
    if (!data.email?.trim()) next.email = 'Please enter your email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) next.email = 'Please enter a valid email address.';
    if (!data.phone?.trim()) next.phone = 'Please enter your phone number.';
    if (!data.message?.trim()) next.message = 'Please tell us about your project.';
    return next;
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const validation = validate(raw);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setStatus('loading');
    setErrorMessage('');
    try {
      await submitEnquiry({
        name: raw.name,
        companyName: raw.companyName,
        email: raw.email,
        phone: raw.phone,
        projectType: raw.projectType,
        projectLocation: raw.projectLocation,
        message: raw.message,
      });
      setStatus('success');
      form.reset();
    } catch (err) {
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  };

  if (status === 'success') {
    return (
      <div className="border border-accent/30 bg-accent/5 rounded-2xl p-10 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-accent" />
        <h3 className="mt-5 font-display text-2xl font-bold text-ink">Enquiry Received</h3>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-ink/60">
          Thank you. Your enquiry has been submitted and our team will get back to you shortly.
        </p>
        <button type="button" onClick={() => setStatus('idle')} className="btn-outline-dark mt-8">
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="field-label">Name *</label>
          <input id="name" name="name" type="text" autoComplete="name" className="field-input" aria-invalid={!!errors.name} />
          {errors.name && <p className="mt-2 text-sm text-red-600">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="companyName" className="field-label">Company</label>
          <input id="companyName" name="companyName" type="text" autoComplete="organization" className="field-input" />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="field-label">Email *</label>
          <input id="email" name="email" type="email" autoComplete="email" className="field-input" aria-invalid={!!errors.email} />
          {errors.email && <p className="mt-2 text-sm text-red-600">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="phone" className="field-label">Phone *</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className="field-input" aria-invalid={!!errors.phone} />
          {errors.phone && <p className="mt-2 text-sm text-red-600">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="projectType" className="field-label">Project Type</label>
          <select id="projectType" name="projectType" className="field-input" defaultValue="">
            <option value="">Select project type</option>
            {projectTypes.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="projectLocation" className="field-label">Project Location</label>
          <input id="projectLocation" name="projectLocation" type="text" className="field-input" placeholder="City / Site" />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="field-label">Project Details *</label>
        <textarea id="message" name="message" rows={5} className="field-input resize-y" placeholder="Tell us about your requirement — building type, area, systems needed…" aria-invalid={!!errors.message} />
        {errors.message && <p className="mt-2 text-sm text-red-600">{errors.message}</p>}
      </div>

      {status === 'error' && (
        <div className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          {errorMessage || 'Something went wrong. Please try again.'}
        </div>
      )}

      <div className="flex flex-col items-stretch gap-5 sm:flex-row sm:items-center sm:gap-6">
        <button type="submit" disabled={status === 'loading'} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
          {status === 'loading' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending…
            </>
          ) : (
            'Submit Enquiry'
          )}
        </button>
        <a
          href={company.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 text-center text-sm font-semibold text-ink/60 transition-colors hover:text-accent sm:justify-start"
        >
          <MessageCircle className="h-4 w-4" />
          Or reach us on WhatsApp
        </a>
      </div>
    </form>
  );
}
