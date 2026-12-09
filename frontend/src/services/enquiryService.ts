const API_BASE = import.meta.env.VITE_API_URL || '/api';

export interface EnquiryPayload {
  name: string;
  companyName?: string;
  email: string;
  phone: string;
  projectType?: string;
  projectLocation?: string;
  message: string;
}

export async function submitEnquiry(payload: EnquiryPayload): Promise<void> {
  const response = await fetch(`${API_BASE}/enquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const body = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      body && typeof body === 'object' && 'errors' in body && Array.isArray(body.errors) && body.errors.length
        ? String(body.errors[0])
        : 'Something went wrong. Please try again or contact us directly.';
    throw new Error(message);
  }

  if (!body || body.ok !== true) {
    throw new Error('Something went wrong. Please try again or contact us directly.');
  }
}
