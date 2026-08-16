import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy Gemini AI initialization
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
  return aiClient;
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Voice Query AI Endpoint
app.post('/api/voice-query', async (req, res) => {
  try {
    const { query, language = 'en', category = 'general' } = req.body;

    if (!query || typeof query !== 'string') {
      return res.status(400).json({ error: 'Query is required' });
    }

    const languageNames: Record<string, string> = {
      ta: 'Tamil (தமிழ்)',
      te: 'Telugu (తెలుగు)',
      ml: 'Malayalam (മലയാളം)',
      kn: 'Kannada (ಕನ್ನಡ)',
      mr: 'Marathi (मराठी)',
      bn: 'Bengali (বাংলা)',
      hi: 'Hindi (हिन्दी)',
      gu: 'Gujarati (ગુજરાતી)',
      pa: 'Punjabi (ਪੰਜਾਬੀ)',
      en: 'English'
    };

    const targetLangName = languageNames[language] || 'Tamil (தமிழ்) or English';

    const ai = getGeminiClient();

    if (ai) {
      const prompt = `You are "FlowCODE Voice Assistant", an authoritative, compassionate citizen voice facilitator for government schemes, rural welfare, agriculture, healthcare, identity cards, pensions, and public services in India.

Citizen's Query: "${query}"
Selected Target Language: ${targetLangName} (Language Code: ${language})
Context/Category: ${category}

STRICT LANGUAGE LOCALIZATION MANDATE:
The user has selected the language: ${targetLangName} (code: ${language}).
YOU MUST TRANSLATE AND GENERATE 100% OF ALL CONTENT IN ${targetLangName} SCRIPT.
- Do NOT translate only the heading or summary.
- Every single line, sentence, bullet point, step, document requirement, category label, and timeline estimate MUST BE WRITTEN IN ${targetLangName}.
- For Tamil (ta): Write entirely in Tamil script (தமிழ்). Every single sentence and list item must be in Tamil.
- For Telugu (te): Write entirely in Telugu script (తెలుగు).
- For Malayalam (ml): Write entirely in Malayalam script (മലയാളം).
- For Kannada (kn): Write entirely in Kannada script (ಕನ್ನಡ).
- For Marathi (mr): Write entirely in Marathi (मराठी).
- For Bengali (bn): Write entirely in Bengali (বাংলা).
- For Hindi (hi): Write entirely in Hindi (हिन्दी).
- For English (en): Write in clear Indian English.

Structure of response fields:
1. "speechSummary": 2 to 3 concise, spoken sentences in ${targetLangName} designed to be read out loud naturally via voice text-to-speech. Must directly answer the question with actionable advice.
2. "detailedAnswer": Clear step-by-step explanation with eligibility criteria and practical guidelines in ${targetLangName}. All paragraphs and bullet points must be fully in ${targetLangName}.
3. "steps": An array of 3 to 5 sequential action steps in ${targetLangName}. Every item must be in ${targetLangName}.
4. "documentsRequired": List of necessary documents (e.g. Aadhaar, Ration Card, Land Patta, Bank Passbook, etc.) in ${targetLangName}.
5. "officialPortal": The exact official government website URL (e.g. https://pmkisan.gov.in, https://beneficiary.nha.gov.in, https://nrega.nic.in, https://pmayg.nic.in, https://uidai.gov.in, https://pgportal.gov.in, etc.).
6. "helpline": Official Toll-free telephone helpline number.
7. "estimatedDays": Expected processing timeline translated into ${targetLangName} (e.g. "உடனடி", "7-15 வேலை நாட்கள்", "30 நாட்கள்").

Respond ONLY in valid JSON matching this schema:
{
  "speechSummary": "...",
  "detailedAnswer": "...",
  "category": "...",
  "steps": ["...", "...", "..."],
  "documentsRequired": ["...", "..."],
  "officialPortal": "https://...",
  "helpline": "1800-...",
  "estimatedDays": "..."
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        }
      });

      const text = response.text || '';
      try {
        const parsed = JSON.parse(text);
        return res.json({ success: true, data: parsed, source: 'voice-engine' });
      } catch (parseErr) {
        console.warn('JSON parsing error from Gemini:', parseErr);
      }
    }

    // Return status to let client use rich multilingual offline engine if API key not available
    return res.json({
      success: true,
      source: 'local-knowledge-base',
      message: 'Using built-in verified government service database'
    });
  } catch (error: any) {
    console.error('Error in /api/voice-query:', error);
    return res.json({
      success: true,
      source: 'local-knowledge-base',
      error: error?.message
    });
  }
});

// Citizen Service Application / Grievance Tracker Endpoint
app.get('/api/track-status/:id', (req, res) => {
  const { id } = req.params;
  const mockTrackData: Record<string, any> = {
    'PMK-98231': {
      id: 'PMK-98231',
      applicantName: 'Ramesh Kumar',
      serviceName: 'PM-Kisan 17th Installment e-KYC Verification',
      department: 'Ministry of Agriculture & Farmers Welfare',
      submittedDate: '2026-08-02',
      currentStatus: 'Approved & Disbursement Queued',
      statusCode: 'APPROVED',
      progressPercent: 85,
      timeline: [
        { date: '2026-08-02', title: 'Application Submitted', desc: 'Online portal registration verified via Aadhaar OTP', completed: true },
        { date: '2026-08-05', title: 'Land Record Verification', desc: 'State revenue department verified 2.4-acre holding', completed: true },
        { date: '2026-08-09', title: 'e-KYC & Bank Seeding', desc: 'NPCI Aadhaar link active with State Bank of India', completed: true },
        { date: '2026-08-14', title: 'Approved by Nodal Officer', desc: 'Direct Benefit Transfer (DBT) batch scheduled', completed: true },
        { date: '2026-08-18', title: 'Disbursement to Bank Account', desc: '₹2,000 credit will be sent via PFMS', completed: false }
      ]
    },
    'AYUSH-44021': {
      id: 'AYUSH-44021',
      applicantName: 'Sunita Devi',
      serviceName: 'Ayushman Bharat PM-JAY Golden Card Generation',
      department: 'National Health Authority',
      submittedDate: '2026-08-10',
      currentStatus: 'Card Ready for Download',
      statusCode: 'READY',
      progressPercent: 100,
      timeline: [
        { date: '2026-08-10', title: 'Ration Card Verification', desc: 'SECC Database match found under NFSA Priority category', completed: true },
        { date: '2026-08-11', title: 'Biometric / Facial Authentication', desc: 'Facial e-KYC completed successfully', completed: true },
        { date: '2026-08-12', title: 'Golden Card Generated', desc: '5 Lakh free annual coverage activated across 28,000+ hospitals', completed: true }
      ]
    },
    'CPG-2026-8819': {
      id: 'CPG-2026-8819',
      applicantName: 'Ananya Sharma',
      serviceName: 'Municipal Water Pipeline Repair Grievance',
      department: 'Department of Drinking Water and Sanitation',
      submittedDate: '2026-08-11',
      currentStatus: 'Field Inspection In Progress',
      statusCode: 'IN_PROGRESS',
      progressPercent: 55,
      timeline: [
        { date: '2026-08-11', title: 'Grievance Registered', desc: 'Assigned to Ward No. 14 Junior Engineer', completed: true },
        { date: '2026-08-13', title: 'Site Inspection Initiated', desc: 'Leakage identified on Main Trunk Line', completed: true },
        { date: '2026-08-16', title: 'Pipeline Replacement', desc: 'Excavation and pipe fitting underway', completed: false },
        { date: '2026-08-17', title: 'Resolution & Water Flow Test', desc: 'Final sign-off with citizen feedback', completed: false }
      ]
    }
  };

  const record = mockTrackData[id.toUpperCase()] || {
    id: id.toUpperCase(),
    applicantName: 'Citizen Applicant',
    serviceName: 'Public Service Request',
    department: 'Digital India Citizen Facilitation',
    submittedDate: '2026-08-12',
    currentStatus: 'Under Active Scrutiny',
    statusCode: 'IN_PROGRESS',
    progressPercent: 50,
    timeline: [
      { date: '2026-08-12', title: 'Request Lodged', desc: 'Application received and token generated', completed: true },
      { date: '2026-08-14', title: 'Document Verification', desc: 'Automated digital verification with DigiLocker', completed: true },
      { date: '2026-08-18', title: 'Officer Approval', desc: 'Final review by competent administrative authority', completed: false }
    ]
  };

  res.json({ success: true, data: record });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FlowCODE Voice Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
