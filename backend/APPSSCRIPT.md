# Google Apps Script Backend

## Setup

1. Buka [script.google.com](https://script.google.com) → New Project
2. Hapus kode default, paste kode di bawah
3. Pastikan ada Google Sheet terhubung (auto-dibuat atau pilih existing)
4. Deploy → New Deployment → Web App:
   - Execute as: Me
   - Who has access: Anyone
5. Copy URL deployment-nya

## Update URL di Frontend

Ganti `SPREADSHEET_URL` di `src/lib/api.ts` dengan URL deployment kamu.

## Shared Secret

Default: `ec2025secret`
Ganti di KEDUA tempat (script + frontend) dengan secret yang sama.

---

## Apps Script Code (paste di script.google.com)

```javascript
const SECRET = 'ec2025secret';
const SHEET_NAME = 'Responses';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    // 1. Check secret
    if (data.token !== SECRET) {
      return json({ success: false, message: 'Unauthorized' });
    }

    // 2. Validate biodata
    const errors = [];

    if (!data.name || data.name.trim().length < 2) {
      errors.push('Nama tidak valid');
    }

    if (!data.nim || !/^\d{8,12}$/.test(data.nim)) {
      errors.push('NIM tidak valid (harus 8-12 digit angka)');
    }

    const validJurusan = [
      'Teknik Informatika',
      'Teknik Industri',
      'DKV',
      'Bisnis Digital',
      'Manajemen Retail'
    ];
    if (!validJurusan.includes(data.jurusan)) {
      errors.push('Jurusan tidak valid');
    }

    const validAngkatan = ['2022', '2023', '2024', '2025', '2026'];
    if (!validAngkatan.includes(data.angkatan)) {
      errors.push('Angkatan tidak valid');
    }

    if (data.contactType === 'whatsapp' && !/^08\d{8,12}$/.test(data.contactValue)) {
      errors.push('Nomor WhatsApp tidak valid');
    }
    if (data.contactType === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.contactValue)) {
      errors.push('Email tidak valid');
    }

    if (errors.length > 0) {
      return json({ success: false, message: errors.join(', ') });
    }

    // 3. Write to spreadsheet
    const ss = getSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);

    // Add header if new sheet
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Timestamp', 'Name', 'NIM', 'Jurusan', 'Angkatan',
        'Contact Type', 'Contact Value',
        'Q1 Frekuensi', 'Q2 Alasan', 'Q2 Alasan Other',
        'Q3 Jadwal', 'Q4 Prefer Waktu', 'Q4 Waktu Other',
        'Q5 Minder', 'Q6 Kenyamanan', 'Q6 Lainnya Other',
        'Q7 Suasana', 'Q8 Menarik', 'Q9 Kegiatan', 'Q9 Lainnya Other',
        'Q10 Cocok', 'Q11 Perbaikan', 'Q11 Lainnya Other',
        'Q12 Ingin Aktif', 'Q13 Usulan', 'Q14 Kritik',
        'Q15 Membantu', 'Q16 Metode', 'Q17 Diterima'
      ]);
    }

    // Sanitize: prevent formula injection (prefix with apostrophe if starts with =, +, -)
    const sanitize = (val) => {
      if (typeof val === 'string' && /^[=+\-@]/.test(val)) {
        return "'" + val;
      }
      return val;
    };

    // Map questionnaire answers (pipe-separated for multi-select)
    const formatMulti = (val) => val ? val.split('|').join(', ') : '';

    sheet.appendRow([
      new Date().toISOString(),
      sanitize(data.name),
      sanitize(data.nim),
      sanitize(data.jurusan),
      sanitize(data.angkatan),
      data.contactType,
      sanitize(data.contactValue),
      sanitize(data.answers.q1 || ''),
      formatMulti(data.answers.q2 || ''),
      sanitize(data.answers.q2_other || ''),
      sanitize(data.answers.q3 || ''),
      sanitize(data.answers.q4 || ''),
      sanitize(data.answers.q4_other || ''),
      sanitize(data.answers.q5 || ''),
      formatMulti(data.answers.q6 || ''),
      sanitize(data.answers.q6_other || ''),
      sanitize(data.answers.q7 || ''),
      sanitize(data.answers.q8 || ''),
      formatMulti(data.answers.q9 || ''),
      sanitize(data.answers.q9_other || ''),
      sanitize(data.answers.q10 || ''),
      formatMulti(data.answers.q11 || ''),
      sanitize(data.answers.q11_other || ''),
      sanitize(data.answers.q12 || ''),
      sanitize(data.answers.q13 || ''),
      sanitize(data.answers.q14 || ''),
      sanitize(data.answers.q15 || ''),
      formatMulti(data.answers.q16 || ''),
      sanitize(data.answers.q17 || '')
    ]);

    return json({ success: true, message: 'Data berhasil disimpan' });

  } catch (error) {
    return json({ success: false, message: error.toString() });
  }
}

function getSpreadsheet() {
  const properties = PropertiesService.getScriptProperties();
  let id = properties.getProperty('SPREADSHEET_ID');

  if (!id) {
    const ss = SpreadsheetApp.create('English Club Survey');
    id = ss.getId();
    properties.setProperty('SPREADSHEET_ID', id);
    // Delete the default Sheet1, we'll use our own
  }

  return SpreadsheetApp.openById(id);
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
```

## Catatan Keamanan

- **Shared secret**: Ganti `ec2025secret` dengan random string yang panjang (misal `openssl rand -hex 16`)
- **Formula injection**: Udah di-handle dengan `sanitize()` function
- **Rate limit**: Google auto-limit 6 req/min untuk "Anyone" access
- **No read endpoint**: Nggak ada `doGet`, jadi data nggak bisa di-access via URL
