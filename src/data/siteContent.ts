import { SupportedLanguage, GovService, TeamMember, FAQItem } from '../types/voice';

export const SUPPORTED_LANGUAGES: SupportedLanguage[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇮🇳', speechCode: 'en-IN', greeting: 'Hello! How can I assist you with government schemes and rural services today?' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳', speechCode: 'ta-IN', greeting: 'வணக்கம்! அரசு நலத்திட்டங்கள், விவசாயம் மற்றும் கிராமப்புற சேவைகளில் உங்களுக்கு எவ்வாறு உதவலாம்?' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳', speechCode: 'te-IN', greeting: 'నమస్కారం! ప్రభుత్వ పథకాలు, రైతు సాయం మరియు గ్రామీణ సేవలలో నేను మీకు ఎలా సహాయపడగలను?' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', flag: '🇮🇳', speechCode: 'ml-IN', greeting: 'നമസ്കാരം! സർക്കാർ പദ്ധതികളിലും കർഷക ആനുകൂല്യങ്ങളിലും എനിക്ക് നിങ്ങളെ എങ്ങനെ സഹായിക്കാനാകും?' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🇮🇳', speechCode: 'kn-IN', greeting: 'ನಮಸ್ಕಾರ! ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು, ಕೃಷಿ ಸಹಾಯ ಮತ್ತು ಗ್ರಾಮೀಣ ಸೇವೆಗಳಲ್ಲಿ ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', flag: '🇮🇳', speechCode: 'mr-IN', greeting: 'नमस्कार! सरकारी योजना, शेतकरी अनुदान आणि ग्रामीण सेवांमध्ये मी तुम्हाला कशी मदत करू शकतो?' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', flag: '🇮🇳', speechCode: 'bn-IN', greeting: 'নমস্কার! সরকারি প্রকল্প, কৃষক সহায়তা ও গ্রামীণ সেবার বিষয়ে আমি আপনাকে কীভাবে সাহায্য করতে পারি?' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳', speechCode: 'hi-IN', greeting: 'नमस्ते! आज मैं सरकारी योजनाओं, राशन, किसान सम्मान निधि और ग्रामीण सेवाओं में आपकी कैसे मदद कर सकता हूँ?' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', flag: '🇮🇳', speechCode: 'gu-IN', greeting: 'નમસ્તે! સરકારી યોજનાઓ, ખેડૂત સહાય અને ગ્રામીણ સેવાઓમાં હું તમને કેવી રીતે મદદ કરી શકું?' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', flag: '🇮🇳', speechCode: 'pa-IN', greeting: 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ, ਕਿਸਾਨ ਭਲਾਈ ਅਤੇ ਪੇਂਡੂ ਸੇਵਾਵਾਂ ਵਿੱਚ ਮੈਂ ਤੁਹਾਡੀ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?' }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Ajay V',
    registerNumber: '145120037',
    role: 'Team Head',
    initials: 'AV',
    leadershipLevel: 'head',
    bio: 'Project Architect driving real-time voice orchestration, conversational architecture, and accessibility protocols for citizen governance.',
    responsibilities: ['Overall Architecture', 'Speech Pipeline Lead', 'System Integration']
  },
  {
    name: 'Dharunkumar M',
    registerNumber: '145120005',
    role: 'Team Member',
    initials: 'DM',
    leadershipLevel: 'member',
    bio: 'Frontend Experience & Visuals Developer specializing in responsive interface engineering, audio visualizers, and interactive state performance.',
    responsibilities: ['Visual Engine', 'UI/UX Engineering', 'State Management']
  },
  {
    name: 'Aniruthan A.A',
    registerNumber: '145120042',
    role: 'Team Member',
    initials: 'AA',
    leadershipLevel: 'member',
    bio: 'Citizen Service Knowledge Engineer focusing on public scheme datasets, multilingual query mapping, and verified eligibility pipelines.',
    responsibilities: ['Service Data Modeling', 'Multilingual Corpus', 'API Integration']
  },
  {
    name: 'Deepan P',
    registerNumber: '145120029',
    role: 'Team Member',
    initials: 'DP',
    leadershipLevel: 'member',
    bio: 'Accessibility & Speech Synthesis Engineer delivering low-latency Web Speech APIs, device compatibility, and responsive design systems.',
    responsibilities: ['Web Speech API', 'Audio Processing', 'Performance Auditing']
  },
  {
    name: 'Harish P',
    registerNumber: '145120027',
    role: 'Team Member',
    initials: 'HP',
    leadershipLevel: 'member',
    bio: 'Grievance Redressal & Security Specialist managing tracking workflows, form validation modules, and cross-browser testing.',
    responsibilities: ['Tracking Subsystem', 'Form Validation', 'Quality Assurance']
  }
];

export const GOV_SERVICES: GovService[] = [
  {
    id: 'pm-kisan',
    title: 'PM Kisan Samman Nidhi',
    department: 'Ministry of Agriculture & Farmers Welfare',
    category: 'agriculture',
    description: 'Direct annual income support of ₹6,000 in 3 equal installments of ₹2,000 directly transferred to farmers bank accounts through DBT for seeds, fertilizers and farming needs.',
    eligibility: 'All small, marginal, and landholding farmer families having cultivable land registered in state revenue records.',
    documents: ['Aadhaar Card', 'Land Record / Khatauni Copy (Bhulekh)', 'Aadhaar-Linked Bank Account (NPCI Active)', 'Mobile Number'],
    processingTime: '3-7 working days after verification',
    fee: '100% Free of Cost',
    portalUrl: 'https://pmkisan.gov.in',
    helpline: '155261 / 1800-115-526',
    iconName: 'Sprout',
    samplePrompt: 'Check status of my PM Kisan installment and e-KYC',
    popular: true
  },
  {
    id: 'mgnrega-jobcard',
    title: 'MGNREGA 100 Days Work Job Card',
    department: 'Ministry of Rural Development',
    category: 'agriculture',
    description: 'Guarantees 100 days of wage employment in a financial year to every rural household whose adult members volunteer to do unskilled manual work with direct bank wage transfer.',
    eligibility: 'Adult members of any rural household residing in the Gram Panchayat area ready for manual labor work.',
    documents: ['Aadhaar Card of adult members', 'Gram Panchayat residence proof', 'Joint family photograph', 'Bank or Post Office Passbook'],
    processingTime: 'Job Card issued within 15 days of application',
    fee: '100% Free at Gram Panchayat',
    portalUrl: 'https://nrega.nic.in',
    helpline: '1800-345-6527',
    iconName: 'Hammer',
    samplePrompt: 'How to apply for MGNREGA Job Card and check wage payment?',
    popular: true
  },
  {
    id: 'pm-awas-gramin',
    title: 'PM Awas Yojana Gramin (PMAY-G)',
    department: 'Ministry of Rural Development',
    category: 'welfare',
    description: 'Provides ₹1,20,000 (plains) to ₹1,30,000 (hilly areas) direct financial grant in 3 installments to construct a pucca house with toilet and 90 days MGNREGA labor wages.',
    eligibility: 'Houseless families or households living in kutcha/dilapidated houses listed in SECC 2011 / Awaas+ survey.',
    documents: ['Aadhaar Card', 'Job Card Number', 'Bank Account Passbook (Aadhaar linked)', 'Affidavit of not owning pucca house', 'Land photo'],
    processingTime: 'Fund released in 3 geo-tagged stages',
    fee: '100% Free of Cost',
    portalUrl: 'https://pmayg.nic.in',
    helpline: '1800-11-6446',
    iconName: 'Home',
    samplePrompt: 'How to check my name in PM Awas Gramin list and get ₹1.20 Lakh grant?',
    popular: true
  },
  {
    id: 'ayushman-bharat',
    title: 'Ayushman Bharat PM-JAY Golden Card',
    department: 'National Health Authority (NHA)',
    category: 'health',
    description: 'Provides annual health cover of ₹5 Lakh per family for secondary and tertiary care hospitalization across 28,000+ government and private empaneled hospitals.',
    eligibility: 'Families identified in SECC rural database (D1-D7 deprivation), active NFSA ration card holders, and senior citizens aged 70+.',
    documents: ['Aadhaar Card', 'Ration Card (NFSA/BPL)', 'Active Mobile Number', 'Passport Photograph'],
    processingTime: 'Instant / 24 Hours online',
    fee: '100% Free of Cost',
    portalUrl: 'https://beneficiary.nha.gov.in',
    helpline: '14555 / 1800-111-565',
    iconName: 'HeartPulse',
    samplePrompt: 'How can I apply for Ayushman Bharat Golden Card?',
    popular: true
  },
  {
    id: 'ration-card',
    title: 'Digital Ration Card & NFSA Food Grain',
    department: 'Department of Food & Public Distribution',
    category: 'welfare',
    description: 'Provides subsidized or free food grains (wheat, rice, coarse grains) under the One Nation One Ration Card (ONORC) scheme at any Fair Price Shop across India.',
    eligibility: 'Rural and urban households categorized under Antyodaya Anna Yojana (AAY 35kg/family) or Priority Household (PHH 5kg/person).',
    documents: ['Aadhaar of all family members', 'Income Certificate / Gram Pradhan verification', 'Electricity / LPG consumer number', 'Bank Passbook'],
    processingTime: '15 to 30 working days',
    fee: 'Free of cost',
    portalUrl: 'https://nfsa.gov.in',
    helpline: '1967 / 1800-180-2087',
    iconName: 'ShoppingBag',
    samplePrompt: 'How to apply for new digital Ration Card or add family member?',
    popular: true
  },
  {
    id: 'pm-ujjwala',
    title: 'PM Ujjwala Yojana 2.0 (Free LPG Connection)',
    department: 'Ministry of Petroleum & Natural Gas',
    category: 'welfare',
    description: 'Deposit-free LPG gas connection with first cylinder and gas stove (chulha) completely free of cost, plus ₹300 per cylinder DBT subsidy.',
    eligibility: 'Adult women belonging to rural BPL, SC/ST, PMAY beneficiary, or Most Backward Class households without an existing LPG connection.',
    documents: ['Aadhaar Card of adult woman applicant & family members', 'Ration Card / Family composition proof', 'Bank Account Passbook (Aadhaar linked)'],
    processingTime: '7 to 10 working days',
    fee: '100% Free of Cost',
    portalUrl: 'https://pmuy.gov.in',
    helpline: '1800-266-6696 / 1906',
    iconName: 'Flame',
    samplePrompt: 'How to get free gas cylinder and stove under PM Ujjwala Yojana?',
    popular: true
  },
  {
    id: 'rural-pension',
    title: 'National Social Assistance Pension (NSAP)',
    department: 'Ministry of Rural Development',
    category: 'welfare',
    description: 'Monthly direct financial pension of ₹1,000 to ₹3,000 for destitute senior citizens (Old Age IGNOAPS), Widows (IGNWPS), and Persons with Disabilities (IGNDPS).',
    eligibility: 'Citizens aged 60+ for old age pension, widows aged 40+, or persons with 40%+ disability living below poverty line (BPL).',
    documents: ['Aadhaar Card', 'Age Proof / Medical Board Certificate', 'BPL Ration Card / Income Certificate', 'Bank Passbook with DBT active'],
    processingTime: '30 working days upon Panchayat verification',
    fee: '100% Free of Cost',
    portalUrl: 'https://nsap.nic.in',
    helpline: '1800-180-5122',
    iconName: 'UserCheck',
    samplePrompt: 'How to apply for Old Age or Widow pension in village?',
    popular: true
  },
  {
    id: 'kisan-credit-card',
    title: 'Kisan Credit Card (KCC) 4% Crop & Cattle Loan',
    department: 'Department of Agriculture & Farmers Welfare',
    category: 'agriculture',
    description: 'Provides timely short-term credit for crop cultivation, animal husbandry (cow/buffalo dairy), and fisheries at a concessional interest rate of 4% (with 3% subvention).',
    eligibility: 'All farmers, individual/joint cultivators, tenant farmers, oral lessees, and self-help groups involved in farming and animal rearing.',
    documents: ['KCC Application Form', 'Aadhaar Card & PAN', 'Land Record (Khasra/Khatauni) or Animal ownership proof', 'Passport Photos'],
    processingTime: 'Sanctioned within 14 working days',
    fee: 'Zero processing fee up to ₹3 Lakh',
    portalUrl: 'https://pmkisan.gov.in',
    helpline: '1800-180-1551',
    iconName: 'CreditCard',
    samplePrompt: 'How to apply for Kisan Credit Card (KCC) 4% crop loan?',
    popular: true
  },
  {
    id: 'jal-jeevan-mission',
    title: 'Jal Jeevan Mission: Har Ghar Jal Tap Water',
    department: 'Department of Drinking Water and Sanitation',
    category: 'grievances',
    description: 'Provides functional household tap connection (FHTC) providing 55 liters per capita per day potable drinking water to every rural household.',
    eligibility: 'All rural households in villages across India without clean tap water access.',
    documents: ['Gram Panchayat residence proof', 'Aadhaar Card', 'Location / Village Ward details'],
    processingTime: 'Connection provided as per Village Water Sanitation Committee (VWSC) plan',
    fee: '100% Free connection for households',
    portalUrl: 'https://ejalshakti.gov.in',
    helpline: '1800-180-1551',
    iconName: 'Droplet',
    samplePrompt: 'How to get tap water connection or report handpump failure in village?',
    popular: true
  },
  {
    id: 'aadhaar-services',
    title: 'Aadhaar Gaon Post Office & CSC Services',
    department: 'Unique Identification Authority of India (UIDAI)',
    category: 'identity',
    description: 'Update mobile number at your doorstep via Gramin Dak Sevak (Postman), biometric updates for children, and address update through village Panchayat.',
    eligibility: 'All resident citizens holding a 12-digit Aadhaar number.',
    documents: ['Proof of Identity (POI)', 'Proof of Address (POA)', 'Current Aadhaar Number', 'Registered Mobile for OTP'],
    processingTime: 'Instant to 5 working days',
    fee: '₹50 for demographic updates / ₹100 for biometric',
    portalUrl: 'https://myaadhaar.uidai.gov.in',
    helpline: '1947',
    iconName: 'ShieldCheck',
    samplePrompt: 'How to update mobile number or address in Aadhaar at village post office?',
    popular: true
  },
  {
    id: 'pm-surya-ghar',
    title: 'PM Surya Ghar: Muft Bijli Yojana & Solar Agriculture',
    department: 'Ministry of New and Renewable Energy',
    category: 'utilities',
    description: 'Provides up to ₹78,000 direct subsidy for installing rooftop solar panels, providing up to 300 units of free electricity per month for 1 Crore households.',
    eligibility: 'Households with a dedicated roof space and active residential electricity connection.',
    documents: ['Electricity Bill', 'Aadhaar Card', 'Bank Passbook / Cancelled Cheque', 'Roof photo / Electricity meter photo'],
    processingTime: '15 to 30 days for inspection and meter installation',
    fee: 'Subsidy credited directly to bank after commissioning',
    portalUrl: 'https://pmsuryaghar.gov.in',
    helpline: '15555',
    iconName: 'Sun',
    samplePrompt: 'How to get subsidy for rooftop solar under PM Surya Ghar?',
    popular: true
  },
  {
    id: 'cpgrams-grievance',
    title: 'CPGRAMS Citizen & Rural Grievance Redressal',
    department: 'Department of Administrative Reforms and Public Grievances (DARPG)',
    category: 'grievances',
    description: 'Centralised 24x7 online portal for citizens to lodge complaints against public departments, electricity cuts, delayed pensions, rationing fraud, and roads.',
    eligibility: 'Any citizen facing unresolved issues with government departments or public utilities.',
    documents: ['Brief description of grievance', 'Supporting PDF/Photo evidence', 'Previous reference or complaint numbers'],
    processingTime: 'Maximum 30 days mandatory resolution timeline',
    fee: '100% Free of Cost',
    portalUrl: 'https://pgportal.gov.in',
    helpline: '1800-11-0031',
    iconName: 'FileText',
    samplePrompt: 'Register a complaint about delayed public service or village water issue',
    popular: true
  }
];

export const SUGGESTED_QUERIES = [
  'How to check PM Kisan installment and e-KYC status?',
  'How to apply for new MGNREGA Job Card in village?',
  'How to check my name in PM Awas Yojana Gramin list?',
  'How do I apply for Ayushman Bharat Golden Card?',
  'How to add family member or new child name in Ration Card?',
  'How to get free gas cylinder under PM Ujjwala Yojana?',
  'How to apply for Old Age or Widow pension in village?',
  'How to get 4% crop loan on Kisan Credit Card (KCC)?',
  'How to link mobile number with Aadhaar at village post office?',
  'How to report broken handpump or water issue on Jal Jeevan?'
];

export const KNOWLEDGE_BASE_RESPONSES: Record<string, any> = {
  'pmkisan': {
    speechSummary: 'Under PM-Kisan, eligible landholding farmers receive ₹6,000 annually in 3 installments of ₹2,000 via Direct Benefit Transfer. Ensure your e-KYC and Aadhaar bank seeding are active.',
    detailedAnswer: `### Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)
PM-KISAN provides **₹6,000 per year** in 3 equal installments of ₹2,000 directly to the bank accounts of all landholding farmers across India.

#### Mandatory Checklist for Installment Release:
1. Land record (Khasra/Khatauni) seeded in State Revenue Database.
2. Aadhaar-Bank Account linked with NPCI Direct Benefit Transfer (DBT).
3. Completed biometric or OTP-based e-KYC.`,
    category: 'Agriculture & Rural',
    steps: [
      'Open **pmkisan.gov.in** and click on "Know Your Status" or "e-KYC".',
      'Enter your PM-Kisan Registration Number or Aadhaar Number with Captcha.',
      'Review your FTO (Fund Transfer Order) generated status and e-KYC status.',
      'If e-KYC is pending, enter your Aadhaar and OTP to finish verification in 60 seconds.',
      'Visit your nearest CSC centre, Gram Panchayat or bank branch if NPCI bank seeding shows inactive.'
    ],
    documentsRequired: ['Aadhaar Card', 'Land Record / Khatauni Copy (Bhulekh)', 'Aadhaar-Seeded Bank Passbook'],
    officialPortal: 'https://pmkisan.gov.in',
    helpline: '155261 / 1800-115-526',
    estimatedDays: '3 to 7 working days'
  },
  'mgnrega': {
    speechSummary: 'MGNREGA guarantees 100 days of unskilled wage employment every financial year to rural households. Apply at your Gram Panchayat to receive your free Job Card within 15 days.',
    detailedAnswer: `### MGNREGA (Mahatma Gandhi National Rural Employment Guarantee Scheme)
Guarantees 100 days of wage employment per financial year to adult members of rural households willing to do unskilled manual work.

#### Key Benefits:
- Equal wages for men and women paid directly to bank/post office accounts via DBT.
- Unemployment allowance if work is not allotted within 15 days of applying.
- Free medical aid, drinking water, and shade at work sites.`,
    category: 'Agriculture & Rural',
    steps: [
      'Visit your Gram Panchayat office and submit Form 1 (Application for Job Card).',
      'Provide Aadhaar and names of adult family members willing to do manual work.',
      'Panchayat secretary will verify residence and issue the laminated Job Card within 15 days.',
      'Submit a written work application for at least 14 days of employment.',
      'Receive wages directly in your Aadhaar-linked bank account within 15 days of work completion.'
    ],
    documentsRequired: ['Aadhaar Card', 'Ration Card / Gram Panchayat Residence Proof', 'Bank / Post Office Passbook', 'Family Photo'],
    officialPortal: 'https://nrega.nic.in',
    helpline: '1800-345-6527',
    estimatedDays: '15 days for Job Card issuance'
  },
  'awas': {
    speechSummary: 'PM Awas Yojana Gramin provides ₹1,20,000 financial grant in 3 installments to rural families living in kutcha houses to build a pucca home, plus 90 days MGNREGA labor wages.',
    detailedAnswer: `### Pradhan Mantri Awas Yojana - Gramin (PMAY-G)
Provides direct financial assistance of **₹1,20,000** (plains) to **₹1,30,000** (hilly/difficult areas) to construct a 25 sq.m pucca house with hygienic cooking space and toilet.

#### Additional Benefits:
- ₹12,000 for toilet construction under Swachh Bharat Mission (Gramin).
- 90-95 person-days of unskilled labor wages under MGNREGA (~₹20,000+).
- Free LPG connection under PM Ujjwala Yojana and electricity connection under Saubhagya.`,
    category: 'Rural Housing',
    steps: [
      'Check if your name is in the SECC 2011 / Awaas+ list at your Gram Panchayat or on **pmayg.nic.in**.',
      'Gram Sabha verifies beneficiary eligibility and geo-tags the existing kutcha house.',
      'Installment 1 (₹40,000) is released upon sanction to start foundation work.',
      'Installment 2 (₹70,000) is released after lintel level geo-tagging.',
      'Installment 3 (₹10,000) is released after roof and toilet completion.'
    ],
    documentsRequired: ['Aadhaar Card', 'MGNREGA Job Card Number', 'Aadhaar-linked Bank Passbook', 'Land / House site photo'],
    officialPortal: 'https://pmayg.nic.in',
    helpline: '1800-11-6446',
    estimatedDays: 'Disbursed in 3 milestone stages'
  },
  'ayushman': {
    speechSummary: 'Ayushman Bharat PM-JAY gives eligible families up to ₹5 Lakh free annual medical coverage at 28,000+ empaneled hospitals. You can verify your eligibility on beneficiary.nha.gov.in using your Aadhaar or Ration card.',
    detailedAnswer: `### Ayushman Bharat PM-JAY Health Protection Scheme
Provides cashless treatment up to **₹5,00,000 per family per year** at 28,000+ empaneled government and private hospitals across India.

#### Key Benefits:
- 100% cashless & paperless hospitalization coverage.
- Covers pre-existing diseases from day one.
- Covers 3 days pre-hospitalization and 15 days post-hospitalization medicines/diagnostics.`,
    category: 'Healthcare',
    steps: [
      'Visit the official portal **beneficiary.nha.gov.in** or open the Ayushman App on your phone.',
      'Log in with your Mobile Number and verify using Aadhaar OTP.',
      'Select your State, Scheme (PMJAY), and search using your Aadhaar Number, Family ID, or Ration Card number.',
      'If your name appears, complete the instant Facial e-KYC or Aadhaar OTP authentication.',
      'Download your Digital Ayushman Golden PVC Card instantly for cashless medical treatment.'
    ],
    documentsRequired: ['Aadhaar Card', 'Ration Card (NFSA)', 'Active Mobile Number for OTP'],
    officialPortal: 'https://beneficiary.nha.gov.in',
    helpline: '14555 / 1800-111-565',
    estimatedDays: 'Instant download after e-KYC'
  },
  'ration': {
    speechSummary: 'You can apply for a new digital Ration card or add family members on your state Food & Civil Supplies portal under the One Nation One Ration Card system.',
    detailedAnswer: `### National Food Security Act (NFSA) Digital Ration Card
Digital ration cards allow citizen families to purchase subsidized or free food grains from any Fair Price Shop (FPS) across the nation.

#### Categories:
- **AAY (Antyodaya Anna Yojana):** Poorest of the poor families (35kg grain/month).
- **PHH (Priority Household):** 5kg grain per member per month.`,
    category: 'Ration & Welfare',
    steps: [
      'Visit your respective State Food and Civil Supplies portal or **nfsa.gov.in**.',
      'Select "Citizen Corner" -> "Apply for New Ration Card" or "Member Addition".',
      'Fill in Head of Household details, family members, and bank account info.',
      'Upload Aadhaar copies for all family members and valid income / Panchayat certificate.',
      'Submit the application and download the acknowledgment receipt for doorstep inspection.'
    ],
    documentsRequired: ['Aadhaar of all family members', 'Income / Gram Pradhan Certificate', 'Proof of Residence', 'Family group photo'],
    officialPortal: 'https://nfsa.gov.in',
    helpline: '1967 / 1800-180-2087',
    estimatedDays: '15 to 30 working days'
  },
  'ujjwala': {
    speechSummary: 'Under PM Ujjwala Yojana 2.0, eligible rural women receive a free LPG gas connection with first cylinder and stove at no cost, along with ₹300 DBT cylinder subsidy.',
    detailedAnswer: `### Pradhan Mantri Ujjwala Yojana 2.0 (PMUY)
Provides deposit-free LPG gas connections to adult women from poor rural households across India.

#### Key Benefits:
- Free LPG cylinder (14.2kg) and free two-burner gas stove (chulha).
- Free safety hose pipe and regulator installation.
- ₹300 per refill direct subsidy credited to bank account.`,
    category: 'Ration & Welfare',
    steps: [
      'Visit your nearest Indane, Bharat Gas, or HP Gas distributor or **pmuy.gov.in**.',
      'Fill Ujjwala 2.0 Application Form 1 with adult woman family member details.',
      'Provide Aadhaar copies of all adult family members and bank passbook.',
      'Distributor will verify and deliver the LPG connection and stove to your home.'
    ],
    documentsRequired: ['Aadhaar Card of woman applicant & family members', 'Ration Card / BPL card', 'Aadhaar-linked Bank Passbook'],
    officialPortal: 'https://pmuy.gov.in',
    helpline: '1800-266-6696 / 1906',
    estimatedDays: '7 to 10 working days'
  },
  'pension': {
    speechSummary: 'Rural seniors aged 60+, widows, and disabled citizens can receive monthly financial assistance of ₹1,000 to ₹3,000 under National Social Assistance Pension via DBT.',
    detailedAnswer: `### National Social Assistance Programme (NSAP)
Provides monthly social pensions to destitute rural citizens under 3 major schemes:
- **IGNOAPS:** Indira Gandhi National Old Age Pension (60+ years).
- **IGNWPS:** Indira Gandhi National Widow Pension (40+ years).
- **IGNDPS:** Indira Gandhi National Disability Pension (40%+ disability).`,
    category: 'Ration & Welfare',
    steps: [
      'Obtain the Pension Application Form from your Gram Panchayat or Block Development Office (BDO).',
      'Attach Aadhaar, age certificate, death certificate of husband (for widow pension), or disability certificate.',
      'Gram Sabha verifies BPL status and submits to the District Social Welfare Officer.',
      'Pension is sanctioned and credited directly every month to your Aadhaar-linked bank account.'
    ],
    documentsRequired: ['Aadhaar Card', 'Age Proof (Birth Certificate / Voter ID / 10th marksheet)', 'BPL Ration Card', 'Bank Passbook'],
    officialPortal: 'https://nsap.nic.in',
    helpline: '1800-180-5122',
    estimatedDays: '30 working days'
  },
  'kcc': {
    speechSummary: 'Kisan Credit Card gives farmers loans at a low 4% interest rate for crop seeds, fertilizers, and livestock (cow, buffalo, poultry). Apply with land records at your bank or CSC.',
    detailedAnswer: `### Kisan Credit Card (KCC) Concessional Loan
Provides affordable credit up to ₹3,00,000 for crop cultivation and ₹2,00,000 for animal husbandry/dairy at an effective interest rate of **4%** (with prompt repayment subvention).

#### Features:
- No collateral security required for loans up to ₹1.60 Lakh.
- ATM-enabled RuPay Kisan Card for easy cash withdrawal at village ATMs.
- Automatic crop insurance coverage under PM Fasal Bima Yojana.`,
    category: 'Agriculture & Rural',
    steps: [
      'Download the KCC 1-page form from **pmkisan.gov.in** or get it from your local bank branch / CSC.',
      'Fill in land record details (Khasra/Khatauni) and crop / livestock details.',
      'Submit with Aadhaar and land revenue copy to your bank branch.',
      'Bank issues the KCC limit and RuPay card within 14 working days.'
    ],
    documentsRequired: ['Aadhaar Card', 'Land Record (Khatauni) / Animal ownership proof', 'Two Passport Photos', 'Bank Account details'],
    officialPortal: 'https://pmkisan.gov.in',
    helpline: '1800-180-1551',
    estimatedDays: '14 working days'
  },
  'aadhaar': {
    speechSummary: 'To update your Aadhaar address online, visit myaadhaar.uidai.gov.in with valid address proof. For mobile number and biometric updates, visit your nearest village post office or Aadhaar centre.',
    detailedAnswer: `### UIDAI Aadhaar e-Services & Profile Updates
You can update your demographics (Address, Document Verification) online via the **myAadhaar Portal** or at your village post office.

#### Online vs Post Office / CSC Services:
- **Online:** Address update, Document update, e-Aadhaar download, Biometric lock.
- **Village Post Office / CSC:** Mobile number linking, Email update, Fingerprint/Iris update, Child mandatory biometrics (age 5 & 15).`,
    category: 'Identity & Aadhaar',
    steps: [
      'Visit **myaadhaar.uidai.gov.in** or visit your local Post Office / Gramin Dak Sevak.',
      'For online address update: log in with 12-digit Aadhaar and OTP.',
      'Upload a clear scanned copy of a valid address proof (Gram Pradhan letter, Electricity bill, Voter ID, Bank statement).',
      'Pay the nominal government fee of ₹50 via UPI/Netbanking.',
      'Note down the 14-digit Service Request Number (SRN) to track progress.'
    ],
    documentsRequired: ['Aadhaar Number', 'Proof of Address', 'Active mobile number for OTP'],
    officialPortal: 'https://myaadhaar.uidai.gov.in',
    helpline: '1947',
    estimatedDays: '2 to 5 working days'
  },
  'water': {
    speechSummary: 'Under Jal Jeevan Mission, every rural household is entitled to a functional clean tap water connection. Report dry pipelines or broken handpumps on ejalshakti.gov.in or to your Panchayat.',
    detailedAnswer: `### Jal Jeevan Mission (Har Ghar Jal)
Ensures 55 liters per capita per day potable tap water supply to every rural home through Functional Household Tap Connections (FHTC).

#### Village Grievance Support:
- Maintenance of village solar pump, overhead tank, and pipeline leaks.
- Periodic water quality testing using Field Test Kits (FTKs).`,
    category: 'Grievances & Water',
    steps: [
      'Contact your Village Water and Sanitation Committee (VWSC) or Gram Panchayat Secretary.',
      'If pipeline is delayed or water quality is bad, register complaint on **ejalshakti.gov.in** or toll-free 1800-180-1551.',
      'Complaint is assigned to the District Jal Nigam engineer for on-site inspection within 48 hours.'
    ],
    documentsRequired: ['Village Name, Block & District', 'Household location / Ward number', 'Aadhaar / Mobile number'],
    officialPortal: 'https://ejalshakti.gov.in',
    helpline: '1800-180-1551',
    estimatedDays: 'Resolved within 3 to 7 days'
  },
  'solar': {
    speechSummary: 'Under PM Surya Ghar Muft Bijli Yojana, you can get up to ₹78,000 subsidy for residential rooftop solar systems to save up to 300 units of power each month.',
    detailedAnswer: `### PM Surya Ghar: Muft Bijli Yojana
A national initiative to provide solar power to 1 Crore households with direct bank subsidies and free electricity up to 300 units monthly.

#### Subsidy Structure:
- **1 kW System:** ₹30,000 subsidy
- **2 kW System:** ₹60,000 subsidy
- **3 kW or higher:** ₹78,000 maximum subsidy`,
    category: 'Electricity & Solar',
    steps: [
      'Register on **pmsuryaghar.gov.in** with your State, Electricity Distribution Company (DISCOM), and Consumer Account Number.',
      'Apply for Rooftop Solar installation and wait for DISCOM Technical Feasibility Approval.',
      'Select a registered vendor to install the solar plant with net meter.',
      'DISCOM will inspect the setup and generate the commissioning certificate.',
      'Submit your bank account details & cancelled cheque on the portal to receive the subsidy within 30 days.'
    ],
    documentsRequired: ['Latest Electricity Bill', 'Aadhaar Card', 'Bank Passbook/Cancelled Cheque', 'Roof access proof'],
    officialPortal: 'https://pmsuryaghar.gov.in',
    helpline: '15555',
    estimatedDays: '15 to 30 days'
  },
  'grievance': {
    speechSummary: 'CPGRAMS allows citizens to lodge online grievances for any public department or utility. Officials must investigate and resolve grievances within 30 days.',
    detailedAnswer: `### CPGRAMS (Centralised Public Grievance Redress and Monitoring System)
CPGRAMS is a single online window managed by DARPG to resolve complaints against Central ministries, state departments, banks, post offices, railways, and municipal authorities.

#### Grievance Rights:
- Guaranteed time-bound response (maximum 30 days).
- Appeal mechanism if citizen is unsatisfied with resolution.
- Direct SMS and email status notifications.`,
    category: 'Grievances & Water',
    steps: [
      'Visit **pgportal.gov.in** and click "Lodge Public Grievance".',
      'Register/Sign in with your mobile number and email.',
      'Select the relevant Ministry, Department, or State Government.',
      'Choose the category of grievance and enter a clear description (up to 4,000 characters).',
      'Attach supporting documents or previous token references (PDF up to 4MB).',
      'Submit to generate a unique Registration Number (e.g., CPG-2026-XXXXX).'
    ],
    documentsRequired: ['Clear description of issue', 'Department name/ward', 'Photos or previous complaint reference'],
    officialPortal: 'https://pgportal.gov.in',
    helpline: '1800-11-0031',
    estimatedDays: 'Resolved within 30 days'
  }
};

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    titleKey: 'step1Title',
    descKey: 'step1Desc',
    iconName: 'Mic'
  },
  {
    step: '02',
    titleKey: 'step2Title',
    descKey: 'step2Desc',
    iconName: 'Cpu'
  },
  {
    step: '03',
    titleKey: 'step3Title',
    descKey: 'step3Desc',
    iconName: 'Volume2'
  },
  {
    step: '04',
    titleKey: 'step4Title',
    descKey: 'step4Desc',
    iconName: 'CheckCircle2'
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Voice Facilitation',
    question: 'How do I use the voice assistant if my microphone is not working?',
    answer: 'If your device microphone is unavailable or permissions are denied, you can use the built-in text input box in the voice assistant console. You can also click on any suggested rural query chip or service card to trigger instant answers.'
  },
  {
    id: 'faq-2',
    category: 'Languages',
    question: 'Which Indian regional languages are supported for voice queries?',
    answer: 'FlowCODE Voice currently supports 10 languages: English (Indian accent), Hindi, Tamil, Telugu, Kannada, Malayalam, Bengali, Marathi, Gujarati, and Punjabi. When you change your language in the top header, the entire portal translates into your chosen language.'
  },
  {
    id: 'faq-3',
    category: 'Rural Schemes & Agriculture',
    question: 'How can rural farmers check PM-Kisan, KCC, and NREGA status here?',
    answer: 'You can simply tap the microphone and ask: "Check my PM Kisan installment" or "How to get 100 days job card". The voice engine provides official verification steps, required documents, and direct links to official government portals.'
  },
  {
    id: 'faq-4',
    category: 'Privacy & Security',
    question: 'Is my voice data or personal information stored on external servers?',
    answer: 'No. Speech-to-text processing occurs securely on-device using standard Web Speech APIs. We do not store biometric records or unencrypted personal identification data.'
  },
  {
    id: 'faq-5',
    category: 'Grievance Redressal',
    question: 'What is the standard resolution time for a grievance lodged on CPGRAMS?',
    answer: 'Under government administrative mandates, public grievances submitted via CPGRAMS must be reviewed and resolved by the designated nodal officer within a maximum of 30 days.'
  },
  {
    id: 'faq-6',
    category: 'Accessibility & Pronunciation',
    question: 'Does the portal provide natural audio pronunciation for elderly citizens?',
    answer: 'Yes! The portal includes real-time Text-to-Speech (TTS) audio narration with clean regional dialect phonetic mapping, speed control, pitch control, and large text display options.'
  }
];
