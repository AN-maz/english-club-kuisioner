// API configuration via environment variables
const SPREADSHEET_URL = import.meta.env.VITE_API_URL as string;
const SECRET_TOKEN = import.meta.env.VITE_SECRET_TOKEN as string;

export interface SubmissionPayload {
  token: string;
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
  if (!SPREADSHEET_URL || !SECRET_TOKEN) {
    return {
      success: false,
      message: 'Server belum dikonfigurasi. Hubungi admin.',
    };
  }

  const body: SubmissionPayload = {
    ...payload,
    token: SECRET_TOKEN,
  };

  try {
    const res = await fetch(SPREADSHEET_URL, {
      method: 'POST',
      // Important: use text/plain to avoid CORS preflight (OPTIONS)
      // Apps Script doesn't handle preflight requests
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(body),
    });

    const data = await res.json();
    return data as SubmissionResponse;
  } catch (error) {
    return {
      success: false,
      message: 'Gagal terhubung ke server. Coba lagi.',
    };
  }
}
