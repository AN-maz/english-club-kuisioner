// API configuration via environment variables
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_KEY as string;

// Lazy client initialization to avoid errors during dev when .env is empty
let _supabase: SupabaseClient | null = null;
function getSupabase(): SupabaseClient | null {
  if (!SUPABASE_URL || !SUPABASE_KEY) return null;
  if (!_supabase) {
    _supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
  }
  return _supabase;
}

export interface SubmissionPayload {
  name: string;
  nim: string;
  jurusan: string;
  angkatan: string;
  contactType: 'whatsapp' | 'email';
  contactValue: string;
  answers: {
    [key: string]: string;
  };
}

export interface SubmissionResponse {
  success: boolean;
  message: string;
}

export async function submitSurvey(payload: Omit<SubmissionPayload, 'token'>): Promise<SubmissionResponse> {
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    return {
      success: false,
      message: 'Server belum dikonfigurasi. Hubungi admin.',
    };
  }

  // Map answers to flat columns (q1..q20 + _other variants)
  const a = payload.answers;
  const row = {
    name: payload.name,
    nim: payload.nim,
    jurusan: payload.jurusan,
    angkatan: payload.angkatan,
    contact_type: payload.contactType,
    contact_value: payload.contactValue,
    q1: a.q1 || '',
    q2: a.q2 || '',
    q3: a.q3 ? a.q3.split('|').join(', ') : '',
    q3_other: a.q3_other || '',
    q4: a.q4 || '',
    q5: a.q5 || '',
    q6: a.q6 || '',
    q6_other: a.q6_other || '',
    q7: a.q7 || '',
    q8: a.q8 || '',
    q9: a.q9 ? a.q9.split('|').join(', ') : '',
    q9_other: a.q9_other || '',
    q10: a.q10 || '',
    q11: a.q11 || '',
    q12: a.q12 ? a.q12.split('|').join(', ') : '',
    q12_other: a.q12_other || '',
    q13: a.q13 || '',
    q14: a.q14 ? a.q14.split('|').join(', ') : '',
    q14_other: a.q14_other || '',
    q15: a.q15 || '',
    q16: a.q16 || '',
    q17: a.q17 || '',
    q18: a.q18 || '',
    q19: a.q19 ? a.q19.split('|').join(', ') : '',
    q19_other: a.q19_other || '',
    q20: a.q20 || '',
  };

  try {
    const client = getSupabase();
    if (!client) {
      return { success: false, message: 'Server belum dikonfigurasi.' };
    }
    const { error } = await client
      .from('responses')
      .insert(row);

    if (error) {
      return { success: false, message: error.message };
    }

    return { success: true, message: 'Data berhasil disimpan' };
  } catch (error) {
    return {
      success: false,
      message: 'Gagal terhubung ke server. Coba lagi.',
    };
  }
}
