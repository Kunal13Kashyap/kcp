import { getSupabase } from './supabase';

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
  const { error } = await getSupabase().from('enquiries').insert({
    name: payload.name,
    company_name: payload.companyName || null,
    email: payload.email,
    phone: payload.phone,
    project_type: payload.projectType || null,
    project_location: payload.projectLocation || null,
    message: payload.message,
  });

  if (error) {
    throw new Error(error.message || 'Something went wrong. Please try again.');
  }
}
