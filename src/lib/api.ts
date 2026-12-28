// API configuration — replace with your Apps Script deployment URL
const SPREADSHEET_URL = 'YOUR_APPSSCRIPT_WEB_APP_URL_HERE';
const SECRET_TOKEN = 'ec2025secret';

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
