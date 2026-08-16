export interface TranslationStrings {
  nav: {
    home: string;
    assistant: string;
    services: string;
    status: string;
    howItWorks: string;
    faqs: string;
    team: string;
  };
  header: {
    portalName: string;
    portalTagline: string;
    askVoiceBtn: string;
    accessibility: string;
    highContrast: string;
    soundToggle: string;
  };
  hero: {
    badge: string;
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    startVoiceBtn: string;
    browseSchemesBtn: string;
    speechReady: string;
    speechListening: string;
    speechProcessing: string;
    ruralQueriesHeading: string;
  };
  services: {
    badge: string;
    heading: string;
    subheading: string;
    searchPlaceholder: string;
    allTab: string;
    ruralTab: string;
    healthTab: string;
    welfareTab: string;
    identityTab: string;
    grievanceTab: string;
    utilitiesTab: string;
    viewDetails: string;
    askVoice: string;
    freeFee: string;
    documentsCount: string;
  };
  howItWorks: {
    badge: string;
    heading: string;
    subheading: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    step4Title: string;
    step4Desc: string;
  };
  features: {
    badge: string;
    heading: string;
    subheading: string;
    f1Title: string;
    f1Desc: string;
    f2Title: string;
    f2Desc: string;
    f3Title: string;
    f3Desc: string;
    f4Title: string;
    f4Desc: string;
    f5Title: string;
    f5Desc: string;
    f6Title: string;
    f6Desc: string;
  };
  status: {
    badge: string;
    heading: string;
    subheading: string;
    placeholder: string;
    trackBtn: string;
    quickTokens: string;
    applicant: string;
    submitted: string;
    department: string;
    currentStage: string;
    timelineHeading: string;
    listenStatus: string;
    readyStatus: string;
    inProgressStatus: string;
  };
  assistant: {
    badge: string;
    heading: string;
    subheading: string;
    listeningState: string;
    processingState: string;
    idleState: string;
    tapToSpeak: string;
    stopListening: string;
    clear: string;
    inputPlaceholder: string;
    askBtn: string;
    stepsHeading: string;
    docsHeading: string;
    portalLabel: string;
    helplineLabel: string;
    readAloud: string;
    stopAudio: string;
    speedLabel: string;
    pitchLabel: string;
    ruralQueriesTitle: string;
  };
  faqs: {
    badge: string;
    heading: string;
    subheading: string;
    searchPlaceholder: string;
    listenAnswer: string;
  };
  cta: {
    badge: string;
    heading: string;
    subheading: string;
    launchVoiceBtn: string;
    browseSchemesBtn: string;
  };
  team: {
    badge: string;
    heading: string;
    subheading: string;
    teamLeadTag: string;
    teamMemberTag: string;
    registerNoLabel: string;
    focusAreasLabel: string;
  };
  footer: {
    emergencyStrip: string;
    portalDesc: string;
    certifiedLabel: string;
    navigation: string;
    officialPortals: string;
    supportedLanguages: string;
    copyright: string;
    backToTop: string;
  };
  modal: {
    aboutScheme: string;
    eligibility: string;
    documents: string;
    processingTime: string;
    officialFee: string;
    portalBtn: string;
    askVoiceBtn: string;
  };
}

export const TRANSLATIONS: Record<string, TranslationStrings> = {
  en: {
    nav: {
      home: 'Home',
      assistant: 'Voice Console',
      services: 'Scheme Directory',
      status: 'Status Tracker',
      howItWorks: 'How It Works',
      faqs: 'FAQs',
      team: 'Meet Our Team'
    },
    header: {
      portalName: 'FlowCODE',
      portalTagline: 'Voice-Based Citizen Services Portal',
      askVoiceBtn: 'Speak Query',
      accessibility: 'Accessibility',
      highContrast: 'High Contrast',
      soundToggle: 'Voice Audio'
    },
    hero: {
      badge: 'Official Digital Citizen Voice Gateway',
      titlePrefix: 'Voice-Based Public Schemes &',
      titleHighlight: 'Citizen Services',
      description: 'Speak naturally in your native language. Get verified scheme eligibility, required document checklists, step-by-step application guidance, and live status updates without navigating complex forms.',
      startVoiceBtn: 'Start Spoken Query',
      browseSchemesBtn: 'Browse Rural Schemes',
      speechReady: 'Microphone Ready • Click to Speak',
      speechListening: 'Listening to your voice...',
      speechProcessing: 'Searching government scheme repository...',
      ruralQueriesHeading: 'High-Frequency Rural Citizen Queries (Google Trends)'
    },
    services: {
      badge: 'Public Welfare & Rural Directory',
      heading: 'Government Schemes & Citizen Services',
      subheading: 'Verified procedures directly linked to national, state, and rural welfare portals.',
      searchPlaceholder: 'Search PM-Kisan, NREGA, Ration, PMAY Housing, Ayushman, Pensions, Subsidies...',
      allTab: 'All Services',
      ruralTab: 'Agriculture & Rural',
      healthTab: 'Healthcare',
      welfareTab: 'Ration & Welfare',
      identityTab: 'Identity & Aadhaar',
      grievanceTab: 'Grievances & Water',
      utilitiesTab: 'Electricity & Solar',
      viewDetails: 'View Details & Checklist',
      askVoice: 'Ask with Voice',
      freeFee: '100% Free of Cost',
      documentsCount: 'Required Documents'
    },
    howItWorks: {
      badge: 'Intuitive Citizen Flow',
      heading: 'How FlowCODE Voice Works',
      subheading: 'From spoken question in your native dialect to official scheme resolution in under 10 seconds.',
      step1Title: 'Speak in Your Mother Tongue',
      step1Desc: 'Tap the microphone and ask naturally in Hindi, Tamil, Telugu, Kannada, or your dialect without complex jargon.',
      step2Title: 'Scheme & Eligibility Analysis',
      step2Desc: 'Our language engine parses your query, matching verified government guidelines and documentation rules.',
      step3Title: 'Spoken & Visual Guidance',
      step3Desc: 'Receive clear voice audio readout alongside step-by-step checklists, official helpline numbers, and direct application links.',
      step4Title: 'Track & Resolve',
      step4Desc: 'Track live status of your application or grievance tokens directly with real-time department milestones.'
    },
    features: {
      badge: 'Inclusive Digital Infrastructure',
      heading: 'Engineered for Every Citizen',
      subheading: 'Breaking the literacy barrier so that every rural and urban family receives rightful government benefits.',
      f1Title: 'Speech-First Governance',
      f1Desc: 'No confusing drop-down menus or complex terminology. Speak queries as you would to a helpful village officer.',
      f2Title: 'Multilingual Dialect Intelligence',
      f2Desc: 'Accurately understands and pronounces queries across 10 major Indian regional languages.',
      f3Title: 'Universal Accessibility',
      f3Desc: 'Built-in Text-to-Speech audio reader, dynamic font sizing, high-contrast themes, and screen reader landmarks.',
      f4Title: 'Verified Official Repositories',
      f4Desc: 'Continuously synchronized with central and state portals (PM-Kisan, NHA, UIDAI, NFSA, PMAY-G).',
      f5Title: 'Real-time Voice Feedback',
      f5Desc: 'Instant audio playback with adjustable rate and pitch for senior citizens and visually impaired users.',
      f6Title: 'Citizen Privacy & Security',
      f6Desc: 'Client-side speech processing with no unauthorized biometric harvesting or tracking.'
    },
    status: {
      badge: 'Universal Citizen Tracker',
      heading: 'Track Application & Grievance Status',
      subheading: 'Enter your application token, PM-Kisan ID, or CPGRAMS registration number to inspect live department progress.',
      placeholder: 'Enter Token (e.g. PMK-98231, AYUSH-44021, CPG-2026-8819)',
      trackBtn: 'Track Live Status',
      quickTokens: 'Quick Test Tokens:',
      applicant: 'Applicant',
      submitted: 'Submitted Date',
      department: 'Department',
      currentStage: 'Current Stage',
      timelineHeading: 'Official Department Progress Timeline',
      listenStatus: 'Listen to Status Audio',
      readyStatus: 'Ready / Approved',
      inProgressStatus: 'In Progress'
    },
    assistant: {
      badge: 'Interactive Spoken Console',
      heading: 'Voice Assistant Console',
      subheading: 'Speak or type your question in any regional language to receive instant verified guidance and audio readout.',
      listeningState: 'Listening... Speak your query clearly.',
      processingState: 'Searching verified government scheme repository...',
      idleState: 'Tap the microphone or select a query below to start.',
      tapToSpeak: 'Tap to Speak',
      stopListening: 'Stop Listening',
      clear: 'Clear',
      inputPlaceholder: 'Or type your government scheme query here...',
      askBtn: 'Ask Query',
      stepsHeading: 'Step-by-Step Action Plan:',
      docsHeading: 'Required Documents Checklist:',
      portalLabel: 'Official Portal:',
      helplineLabel: 'Toll-Free Helpline:',
      readAloud: 'Read Aloud',
      stopAudio: 'Stop Audio',
      speedLabel: 'Voice Speed:',
      pitchLabel: 'Voice Pitch:',
      ruralQueriesTitle: 'Top Google Rural Citizen Inquiries (Click to Ask):'
    },
    faqs: {
      badge: 'Frequently Asked Questions',
      heading: 'Have Questions? We Have Answers.',
      subheading: 'Learn how the voice query system works, supported dialects, and official department procedures.',
      searchPlaceholder: 'Search frequently asked questions...',
      listenAnswer: 'Listen to Answer'
    },
    cta: {
      badge: 'Instant Citizen Facilitation',
      heading: 'Ready to Ask Your Government Query?',
      subheading: 'Experience barrier-free citizen governance today. No forms, no waiting in lines. Just tap and speak in your language.',
      launchVoiceBtn: 'Launch Voice Query',
      browseSchemesBtn: 'Browse Scheme Directory'
    },
    team: {
      badge: 'Project Engineering Team',
      heading: 'Meet Our Team',
      subheading: 'Developed by a dedicated team working together to build a smarter voice-based government service experience.',
      teamLeadTag: 'TEAM LEAD',
      teamMemberTag: 'TEAM MEMBER',
      registerNoLabel: 'Register Number:',
      focusAreasLabel: 'Key Focus Areas:'
    },
    footer: {
      emergencyStrip: 'National Citizen Emergency & Toll-Free Helplines:',
      portalDesc: 'Empowering citizens across all demographics with accessible, zero-literacy-barrier speech intelligence for government schemes, public utilities, rural welfare, and grievance redressal.',
      certifiedLabel: 'Certified Digital India Innovation Prototype',
      navigation: 'Navigation',
      officialPortals: 'Official Portals',
      supportedLanguages: 'Supported Dialects',
      copyright: '© 2026 FlowCODE Voice Portal. All public scheme data sourced from official government repositories.',
      backToTop: 'Back to Top'
    },
    modal: {
      aboutScheme: 'About the Scheme / Service',
      eligibility: 'Eligibility Criteria',
      documents: 'Required Documents Checklist',
      processingTime: 'Processing Time:',
      officialFee: 'Official Fee:',
      portalBtn: 'Go to Official Portal',
      askVoiceBtn: 'Ask Voice Portal Now'
    }
  },
  hi: {
    nav: {
      home: 'मुख्य पृष्ठ',
      assistant: 'ध्वनि सहायक',
      services: 'योजना निर्देशिका',
      status: 'स्थिति ट्रैकर',
      howItWorks: 'यह कैसे काम करता है',
      faqs: 'सामान्य प्रश्न',
      team: 'हमारी टीम'
    },
    header: {
      portalName: 'FlowCODE',
      portalTagline: 'आवाज-आधारित नागरिक सेवा पोर्टल',
      askVoiceBtn: 'बोलकर पूछें',
      accessibility: 'सुलभता',
      highContrast: 'उच्च कंट्रास्ट',
      soundToggle: 'आवाज ऑडियो'
    },
    hero: {
      badge: 'आधिकारिक डिजिटल नागरिक आवाज पोर्टल',
      titlePrefix: 'आवाज आधारित सरकारी योजनाएं और',
      titleHighlight: 'नागरिक सेवाएं',
      description: 'अपनी मातृभाषा में सहजता से बोलें। बिना कठिन फॉर्म भरे सरकारी योजनाओं की पात्रता, आवश्यक दस्तावेज सूची, आवेदन प्रक्रिया और लाइव स्थिति की जानकारी तुरंत पाएं।',
      startVoiceBtn: 'बोलकर प्रश्न पूछें',
      browseSchemesBtn: 'ग्रामीण योजनाएं देखें',
      speechReady: 'माइक्रोफोन तैयार है • बोलने के लिए क्लिक करें',
      speechListening: 'आपकी आवाज सुनी जा रही है...',
      speechProcessing: 'सरकारी योजना भंडार में खोजा जा रहा है...',
      ruralQueriesHeading: 'ग्रामीण नागरिकों द्वारा गूगल पर सबसे ज्यादा पूछे गए प्रश्न'
    },
    services: {
      badge: 'लोक कल्याण एवं ग्रामीण योजनाएं',
      heading: 'सरकारी योजनाएं और नागरिक सेवाएं',
      subheading: 'राष्ट्रीय, राज्य एवं ग्रामीण कल्याण पोर्टलों से सीधे जुड़ी सत्यापित प्रक्रियाएं।',
      searchPlaceholder: 'पीएम किसान, नरेगा, राशन कार्ड, आवास, आयुष्मान, पेंशन, सब्सिडी खोजें...',
      allTab: 'सभी सेवाएं',
      ruralTab: 'कृषि एवं ग्रामीण',
      healthTab: 'स्वास्थ्य सेवा',
      welfareTab: 'राशन एवं कल्याण',
      identityTab: 'पहचान एवं आधार',
      grievanceTab: 'शिकायत एवं जल',
      utilitiesTab: 'बिजली एवं सोलर',
      viewDetails: 'विवरण व दस्तावेज देखें',
      askVoice: 'आवाज से पूछें',
      freeFee: '100% निःशुल्क',
      documentsCount: 'आवश्यक दस्तावेज'
    },
    howItWorks: {
      badge: 'सरल नागरिक प्रक्रिया',
      heading: 'FlowCODE वॉइस कैसे काम करता है',
      subheading: 'अपनी भाषा में बोले गए प्रश्न से 10 सेकंड में आधिकारिक योजना समाधान प्राप्त करें।',
      step1Title: 'अपनी भाषा में बोलें',
      step1Desc: 'माइक पर टैप करें और हिंदी, तमिल, तेलुगु या अपनी बोली में बिना किसी झिझक के स्वाभाविक रूप से पूछें।',
      step2Title: 'योजना एवं पात्रता विश्लेषण',
      step2Desc: 'हमारा भाषा इंजन आपके प्रश्न का विश्लेषण कर आधिकारिक नियमों और दस्तावेजों की जांच करता है।',
      step3Title: 'ऑडियो और दृश्य मार्गदर्शन',
      step3Desc: 'चरण-दर-चरण सूची, आधिकारिक हेल्पलाइन नंबर और सीधे आवेदन लिंक के साथ स्पष्ट आवाज में उत्तर सुनें।',
      step4Title: 'ट्रैक और समाधान',
      step4Desc: 'अपने आवेदन या शिकायत टोकन की स्थिति सीधे विभागीय स्तर पर लाइव ट्रैक करें।'
    },
    features: {
      badge: 'समावेशी डिजिटल संरचना',
      heading: 'हर नागरिक के लिए निर्मित',
      subheading: 'अक्षरज्ञान की बाधा को दूर कर हर ग्रामीण और शहरी परिवार तक सरकारी लाभ पहुंचाना।',
      f1Title: 'आवाज-प्रथम शासन',
      f1Desc: 'कोई जटिल मेनू नहीं। ग्राम सेवक या पंचायत अधिकारी की तरह सहजता से पूछें।',
      f2Title: 'बहुभाषी बोली समझ',
      f2Desc: '10 प्रमुख भारतीय भाषाओं में सटीक उच्चारण और समझ के साथ काम करता है।',
      f3Title: 'सार्वभौमिक सुलभता',
      f3Desc: 'इनबिल्ट टेक्स्ट-टू-स्पीच, फॉन्ट साइज समायोजन, उच्च कंट्रास्ट और स्क्रीन रीडर सुविधा।',
      f4Title: 'सत्यापित आधिकारिक भंडार',
      f4Desc: 'केंद्रीय एवं राज्य पोर्टलों (पीएम-किसान, एनएचए, यूआईडीएआई, एनएफएसए, पीएमएवाई) से सीधे जुड़ा।',
      f5Title: 'रियल-टाइम आवाज प्रतिक्रिया',
      f5Desc: 'वरिष्ठ नागरिकों और दृष्टिबाधितों के लिए गति व पिच नियंत्रण के साथ त्वरित ऑडियो प्लेबैक।',
      f6Title: 'नागरिक गोपनीयता व सुरक्षा',
      f6Desc: 'उपकरण पर ही सुरक्षित भाषण प्रसंस्करण, बिना किसी अनधिकृत बायोमेट्रिक संग्रह के।'
    },
    status: {
      badge: 'सार्वभौमिक नागरिक ट्रैकर',
      heading: 'आवेदन एवं शिकायत की स्थिति जांचें',
      subheading: 'विभागीय प्रगति देखने के लिए अपना आवेदन टोकन, पीएम-किसान आईडी या शिकायत संख्या दर्ज करें।',
      placeholder: 'टोकन दर्ज करें (उदा. PMK-98231, AYUSH-44021, CPG-2026-8819)',
      trackBtn: 'लाइव स्थिति देखें',
      quickTokens: 'परीक्षण टोकन:',
      applicant: 'आवेदक',
      submitted: 'जमा करने की तिथि',
      department: 'विभाग',
      currentStage: 'वर्तमान चरण',
      timelineHeading: 'आधिकारिक विभागीय प्रगति समयरेखा',
      listenStatus: 'स्थिति की आवाज सुनें',
      readyStatus: 'तैयार / स्वीकृत',
      inProgressStatus: 'प्रगति पर है'
    },
    assistant: {
      badge: 'इंटरैक्टिव ध्वनि कंसोल',
      heading: 'वॉयस असिस्टेंट कंसोल',
      subheading: 'किसी भी क्षेत्रीय भाषा में बोलें या लिखें और तुरंत सत्यापित सरकारी जानकारी और आवाज सुनें।',
      listeningState: 'सुना जा रहा है... अपना प्रश्न स्पष्ट बोलें।',
      processingState: 'सरकारी योजना भंडार में सत्यापित जानकारी खोजी जा रही है...',
      idleState: 'शुरू करने के लिए माइक पर टैप करें या नीचे किसी प्रश्न पर क्लिक करें।',
      tapToSpeak: 'बोलने के लिए टैप करें',
      stopListening: 'सुनना बंद करें',
      clear: 'साफ़ करें',
      inputPlaceholder: 'या अपनी सरकारी योजना का प्रश्न यहाँ टाइप करें...',
      askBtn: 'प्रश्न पूछें',
      stepsHeading: 'चरण-दर-चरण निर्देश:',
      docsHeading: 'आवश्यक दस्तावेज सूची:',
      portalLabel: 'आधिकारिक पोर्टल:',
      helplineLabel: 'टोल-फ्री हेल्पलाइन:',
      readAloud: 'आवाज में सुनें',
      stopAudio: 'ऑडियो रोकें',
      speedLabel: 'आवाज की गति:',
      pitchLabel: 'आवाज की पिच:',
      ruralQueriesTitle: 'गूगल पर ग्रामीण नागरिकों के शीर्ष प्रश्न (पूछने के लिए क्लिक करें):'
    },
    faqs: {
      badge: 'अक्सर पूछे जाने वाले प्रश्न',
      heading: 'क्या आपके कोई प्रश्न हैं? हमारे पास उत्तर हैं।',
      subheading: 'जानें कि आवाज प्रणाली कैसे काम करती है, समर्थित भाषाएं और आधिकारिक प्रक्रियाएं।',
      searchPlaceholder: 'अक्सर पूछे जाने वाले प्रश्न खोजें...',
      listenAnswer: 'उत्तर सुनें'
    },
    cta: {
      badge: 'त्वरित नागरिक सुविधा',
      heading: 'अपना सरकारी प्रश्न पूछने के लिए तैयार हैं?',
      subheading: 'बिना लाइन और फॉर्म के अपनी भाषा में सीधे बोलकर सरकारी योजनाओं की जानकारी पाएं।',
      launchVoiceBtn: 'आवाज से प्रश्न पूछें',
      browseSchemesBtn: 'योजना सूची देखें'
    },
    team: {
      badge: 'प्रोजेक्ट इंजीनियरिंग टीम',
      heading: 'हमारी टीम से मिलें',
      subheading: 'नागरिकों के लिए बेहतर आवाज-आधारित सरकारी सेवा अनुभव बनाने के लिए समर्पित टीम।',
      teamLeadTag: 'टीम लीड',
      teamMemberTag: 'टीम सदस्य',
      registerNoLabel: 'रजिस्टर नंबर:',
      focusAreasLabel: 'मुख्य फोकस क्षेत्र:'
    },
    footer: {
      emergencyStrip: 'राष्ट्रीय नागरिक आपातकालीन एवं टोल-फ्री हेल्पलाइन:',
      portalDesc: 'सरकारी योजनाओं, सार्वजनिक सेवाओं, ग्रामीण कल्याण और शिकायत निवारण के लिए सुलभ, साक्षरता-बाधा मुक्त आवाज सुविधा।',
      certifiedLabel: 'प्रमाणित डिजिटल इंडिया नवाचार प्रोटोटाइप',
      navigation: 'नेविगेशन',
      officialPortals: 'आधिकारिक पोर्टल',
      supportedLanguages: 'समर्थित भाषाएं',
      copyright: '© 2026 FlowCODE वॉयस पोर्टल। समस्त सरकारी योजना डेटा आधिकारिक स्रोतों से संकलित।',
      backToTop: 'शीर्ष पर जाएं'
    },
    modal: {
      aboutScheme: 'योजना / सेवा के बारे में',
      eligibility: 'पात्रता मापदंड',
      documents: 'आवश्यक दस्तावेज सूची',
      processingTime: 'प्रक्रिया समय:',
      officialFee: 'आधिकारिक शुल्क:',
      portalBtn: 'आधिकारिक पोर्टल पर जाएं',
      askVoiceBtn: 'वॉयस पोर्टल से पूछें'
    }
  },
  ta: {
    nav: {
      home: 'முகப்பு',
      assistant: 'குரல் உதவி',
      services: 'திட்டங்கள் விபரம்',
      status: 'நிலை சரிபார்ப்பு',
      howItWorks: 'எப்படி இயங்குகிறது',
      faqs: 'கேள்வி-பதில்',
      team: 'எங்கள் குழு'
    },
    header: {
      portalName: 'FlowCODE',
      portalTagline: 'குரல் வழி அரசு சேவைகள் தளம்',
      askVoiceBtn: 'பேசி கேட்கவும்',
      accessibility: 'அணுகல்தன்மை',
      highContrast: 'உயர் மாறுபாடு',
      soundToggle: 'குரல் ஒலி'
    },
    hero: {
      badge: 'அதிகாரப்பூர்வ டிஜிட்டல் குடிமக்கள் குரல் தளம்',
      titlePrefix: 'குரல் வழி அரசு திட்டங்கள் &',
      titleHighlight: 'குடிமக்கள் சேவைகள்',
      description: 'உங்கள் தாய்மொழியில் எளிதாகப் பேசுங்கள். கடினமான படிவங்கள் இன்றி அரசு நலத்திட்ட தகுதி, தேவையான ஆவணங்கள் மற்றும் விண்ணப்ப நடைமுறைகளை உடனே தெரிந்து கொள்ளுங்கள்.',
      startVoiceBtn: 'பேசத் தொடங்கவும்',
      browseSchemesBtn: 'கிராமப்புற திட்டங்கள்',
      speechReady: 'மைக் தயார் • பேச கிளிக் செய்யவும்',
      speechListening: 'உங்கள் குரல் கேட்கப்படுகிறது...',
      speechProcessing: 'அரசு திட்டத் தகவல்கள் தேடப்படுகிறது...',
      ruralQueriesHeading: 'கிராமப்புற மக்கள் கூகிளில் அதிகம் கேட்கும் கேள்விகள்'
    },
    services: {
      badge: 'மக்கள் நலம் & கிராமப்புற திட்டங்கள்',
      heading: 'அரசு திட்டங்கள் & குடிமக்கள் சேவைகள்',
      subheading: 'மத்திய, மாநில அரசு நலத்திட்ட போர்ட்டல்களிலிருந்து நேரடியாக சரிபார்க்கப்பட்ட நடைமுறைகள்.',
      searchPlaceholder: 'பிஎம் கிசான், 100 நாள் வேலை, ரேஷன் அட்டை, இலவச வீடு, ஆயுஷ்மான் தேடவும்...',
      allTab: 'அனைத்து சேவைகள்',
      ruralTab: 'விவசாயம் & கிராமப்புறம்',
      healthTab: 'மருத்துவம் & நலம்',
      welfareTab: 'ரேஷன் & நலத்திட்டம்',
      identityTab: 'ஆதார் & அடையாளம்',
      grievanceTab: 'புகார் & குடிநீர்',
      utilitiesTab: 'மின்சாரம் & சோலார்',
      viewDetails: 'விவரம் & ஆவணங்கள்',
      askVoice: 'குரலில் கேட்க',
      freeFee: '100% இலவசம்',
      documentsCount: 'தேவையான ஆவணங்கள்'
    },
    howItWorks: {
      badge: 'எளிய குடிமக்கள் நடைமுறை',
      heading: 'FlowCODE குரல் தளம் எப்படி இயங்குகிறது',
      subheading: 'உங்கள் தாய்மொழியில் பேசப்படும் கேள்வியில் இருந்து 10 வினாடிகளில் அரசு தீர்வு.',
      step1Title: 'உங்கள் மொழியில் பேசுங்கள்',
      step1Desc: 'மைக்கை அழுத்தி தமிழ், தெலுங்கு அல்லது உங்கள் மொழியில் தயக்கமின்றி இயல்பாக பேசுங்கள்.',
      step2Title: 'திட்டம் & தகுதி ஆய்வு',
      step2Desc: 'எங்கள் மொழிப்பொறி உங்கள் தேவையை ஆராய்ந்து அரசு விதிகளுடன் ஒப்பிட்டு வழிகாட்டுகிறது.',
      step3Title: 'குரல் மற்றும் காட்சி வழிகாட்டல்',
      step3Desc: 'படிநிலைகள், அதிகாரப்பூர்வ உதவி எண்கள் மற்றும் நேரடி விண்ணப்ப இணைப்புகளுடன் குரலில் வழிகாட்டல்.',
      step4Title: 'கண்காணிப்பு & தீர்வு',
      step4Desc: 'உங்கள் விண்ணப்பம் அல்லது புகார் நிலையை துறை வாரியாக உடனுக்குடன் தெரிந்து கொள்ளுங்கள்.'
    },
    features: {
      badge: 'அனைவருக்கும் டிஜிட்டல் பொதுக்கட்டமைப்பு',
      heading: 'ஒவ்வொரு குடிமகனுக்கும் ஏற்றது',
      subheading: 'எழுத்தறிவு தடையின்றி ஒவ்வொரு கிராமப்புற மற்றும் நகர்ப்புற குடும்பத்திற்கும் அரசு நலன்களை கொண்டு சேர்த்தல்.',
      f1Title: 'குரல் வழி நிர்வாகம்',
      f1Desc: 'குழப்பமான மெனுக்கள் இல்லை. கிராம நிர்வாக அலுவலரிடம் கேட்பது போல் எளிதாகப் பேசுங்கள்.',
      f2Title: 'பல்மொழி நுண்ணறிவு',
      f2Desc: '10 இந்திய மொழிகளில் துல்லியமான உச்சரிப்புடன் செயல்படுகிறது.',
      f3Title: 'முழுமையான அணுகல்தன்மை',
      f3Desc: 'உள்ளமைக்கப்பட்ட உரை-ஒலி வாசிப்பான், எழுத்து அளவு மாற்றம் மற்றும் உயர் மாறுபாடு வசதிகள்.',
      f4Title: 'அதிகாரப்பூர்வ தகவல்கள்',
      f4Desc: 'அரசு போர்ட்டல்களுடன் (PM-Kisan, NHA, UIDAI, NFSA, PMAY) நேரடியாக இணைக்கப்பட்டுள்ளது.',
      f5Title: 'உடனடி குரல் மறுமொழி',
      f5Desc: 'முதியவர்கள் மற்றும் பார்வை குறைபாடு உள்ளவர்களுக்கான வேக கட்டுப்பாட்டு குரல் வசதி.',
      f6Title: 'குடிமக்கள் பாதுகாப்பு & தனியுரிமை',
      f6Desc: 'சாதனத்திற்குள்ளேயே பாதுகாப்பான குரல் செயலாக்கம், தனிநபர் தரவு திருடப்படுவதில்லை.'
    },
    status: {
      badge: 'குடிமக்கள் நிலை கண்காணிப்பான்',
      heading: 'விண்ணப்பம் & புகார் நிலை அறிய',
      subheading: 'நேரலை நிலையை அறிய உங்கள் டோக்கன் எண், பிஎம் கிசான் எண் அல்லது புகார் எண்ணை உள்ளிடவும்.',
      placeholder: 'டோக்கன் எண் உள்ளிடவும் (எ.கா. PMK-98231, AYUSH-44021)',
      trackBtn: 'நிலை சரிபார்க்க',
      quickTokens: 'மாதிரி டோக்கன்கள்:',
      applicant: 'விண்ணப்பதாரர்',
      submitted: 'சமர்ப்பிக்கப்பட்ட தேதி',
      department: 'துறை',
      currentStage: 'தற்போதைய நிலை',
      timelineHeading: 'அரசு துறை சரிபார்ப்பு காலவரிசை',
      listenStatus: 'நிலையை குரலில் கேட்க',
      readyStatus: 'தயார் / ஒப்புதல்',
      inProgressStatus: 'செயலில் உள்ளது'
    },
    assistant: {
      badge: 'ஊடாடும் குரல் மையம்',
      heading: 'குரல் உதவி மையம்',
      subheading: 'எந்த மொழியிலும் பேசி அல்லது தட்டச்சு செய்து அரசு தகவல்களையும் குரல் விளக்கத்தையும் உடனே பெறுங்கள்.',
      listeningState: 'கேட்கிறது... உங்கள் கேள்வியை தெளிவாக பேசவும்.',
      processingState: 'அரசு திட்ட விவரங்கள் தேடப்படுகிறது...',
      idleState: 'தொடங்க மைக் பட்டனை அழுத்தவும் அல்லது கீழே உள்ள கேள்வியை தேர்வு செய்யவும்.',
      tapToSpeak: 'பேச அழுத்தவும்',
      stopListening: 'நிறுத்தவும்',
      clear: 'அழிக்க',
      inputPlaceholder: 'அல்லது உங்கள் அரசு திட்ட கேள்வியை இங்கே தட்டச்சு செய்யவும்...',
      askBtn: 'கேட்கவும்',
      stepsHeading: 'படிநிலை வழிகாட்டல்:',
      docsHeading: 'தேவையான ஆவணங்கள் பட்டியல்:',
      portalLabel: 'அதிகாரப்பூர்வ தளம்:',
      helplineLabel: 'இலவச உதவி எண்:',
      readAloud: 'குரலில் வாசிக்க',
      stopAudio: 'ஆடியோவை நிறுத்த',
      speedLabel: 'குரல் வேகம்:',
      pitchLabel: 'குரல் தொனி:',
      ruralQueriesTitle: 'கூகிளில் அதிகம் தேடப்படும் கிராமப்புற கேள்விகள் (கேட்க கிளிக் செய்க):'
    },
    faqs: {
      badge: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
      heading: 'கேள்விகள் உள்ளதா? பதில்கள் இதோ.',
      subheading: 'குரல் முறை இயங்கும் விதம், ஆதரிக்கப்படும் மொழிகள் மற்றும் அதிகாரப்பூர்வ நடைமுறைகள்.',
      searchPlaceholder: 'கேள்விகளை தேடவும்...',
      listenAnswer: 'பதிலை கேட்க'
    },
    cta: {
      badge: 'உடனடி குடிமக்கள் உதவி',
      heading: 'உங்கள் அரசு கேள்வியை கேட்க தயாரா?',
      subheading: 'வரிசையில் நிற்காமல் உங்கள் மொழியிலேயே பேசி அரசு திட்ட வழிகாட்டலைப் பெறுங்கள்.',
      launchVoiceBtn: 'குரலில் கேட்கவும்',
      browseSchemesBtn: 'திட்டங்கள் பட்டியல்'
    },
    team: {
      badge: 'திட்ட பொறியியல் குழு',
      heading: 'எங்கள் குழு',
      subheading: 'குடிமக்களுக்காக குரல் வழி அரசு சேவை தளத்தை உருவாக்கும் அர்ப்பணிப்புள்ள குழு.',
      teamLeadTag: 'குழு தலைவர்',
      teamMemberTag: 'குழு உறுப்பினர்',
      registerNoLabel: 'பதிவு எண்:',
      focusAreasLabel: 'முக்கிய பணிகள்:'
    },
    footer: {
      emergencyStrip: 'தேசிய அவசர மற்றும் இலவச உதவி எண்கள்:',
      portalDesc: 'அனைத்து மக்களுக்கும் எழுத்தறிவு தடையின்றி அரசு திட்டங்கள் மற்றும் சேவைகளை எளிதாக்கும் குரல் தளம்.',
      certifiedLabel: 'சான்றளிக்கப்பட்ட டிஜிட்டல் இந்தியா கண்டுபிடிப்பு மாதிரி',
      navigation: 'வழிசெலுத்தல்',
      officialPortals: 'அரசு தளங்கள்',
      supportedLanguages: 'ஆதரிக்கப்படும் மொழிகள்',
      copyright: '© 2026 FlowCODE குரல் தளம். அனைத்து அரசு தகவல்களும் அதிகாரப்பூர்வ தளங்களிலிருந்து பெறப்பட்டவை.',
      backToTop: 'மேலே செல்ல'
    },
    modal: {
      aboutScheme: 'திட்டம் / சேவை பற்றி',
      eligibility: 'தகுதி வரம்புகள்',
      documents: 'தேவையான ஆவணங்கள் பட்டியல்',
      processingTime: 'செயல்முறை காலம்:',
      officialFee: 'அரசு கட்டணம்:',
      portalBtn: 'அரசு தளத்திற்கு செல்ல',
      askVoiceBtn: 'குரலில் கேட்க'
    }
  },
  te: {
    nav: {
      home: 'హోమ్',
      assistant: 'వాయిస్ కన్సోల్',
      services: 'పథకాల జాబితా',
      status: 'స్థితి ట్రాకర్',
      howItWorks: 'ఎలా పనిచేస్తుంది',
      faqs: 'తరచుగా అడిగే ప్రశ్నలు',
      team: 'మా బృందం'
    },
    header: {
      portalName: 'FlowCODE',
      portalTagline: 'వాయిస్ ఆధారిత పౌర సేవల పోర్టల్',
      askVoiceBtn: 'మాట్లాడి అడగండి',
      accessibility: 'సౌలభ్యం',
      highContrast: 'హై కాంట్రాస్ట్',
      soundToggle: 'వాయిస్ ఆడియో'
    },
    hero: {
      badge: 'అధికారిక డిజిటల్ సిటిజన్ వాయిస్ గేట్‌వే',
      titlePrefix: 'వాయిస్ ఆధారిత ప్రభుత్వ పథకాలు &',
      titleHighlight: 'పౌర సేవలు',
      description: 'మీ మాతృభాషలో సులభంగా మాట్లాడండి. కష్టమైన ఫారమ్‌లు లేకుండా ప్రభుత్వ పథకాల అర్హత, అవసరమైన పత్రాలు మరియు ప్రత్యక్ష స్థితిని వెంటనే తెలుసుకోండి.',
      startVoiceBtn: 'వాయిస్ ప్రశ్న ప్రారంభించండి',
      browseSchemesBtn: 'గ్రామీణ పథకాలు చూడండి',
      speechReady: 'మైక్రోఫోన్ సిద్ధంగా ఉంది • మాట్లాడటానికి క్లిక్ చేయండి',
      speechListening: 'మీ వాయిస్ వినబడుతోంది...',
      speechProcessing: 'ప్రభుత్వ పథకాల సమాచారం శోధిస్తోంది...',
      ruralQueriesHeading: 'గ్రామీణ ప్రజలు గూగుల్‌లో ఎక్కువగా అడిగే ప్రశ్నలు'
    },
    services: {
      badge: 'ప్రజా సంక్షేమం & గ్రామీణ డైరెక్టరీ',
      heading: 'ప్రభుత్వ పథకాలు & పౌర సేవలు',
      subheading: 'కేంద్ర, రాష్ట్ర మరియు గ్రామీణ సంక్షేమ పోర్టల్‌ల నుండి నేరుగా ధృవీకరించబడిన విధానాలు.',
      searchPlaceholder: 'పీఎం కిసాన్, ఉపాధి హామీ, రేషన్ కార్డు, ఇళ్లు, ఆయుష్మాన్, పెన్షన్లు శోధించండి...',
      allTab: 'అన్ని సేవలు',
      ruralTab: 'వ్యవసాయం & గ్రామీణం',
      healthTab: 'వైద్యం & ఆరోగ్యం',
      welfareTab: 'రేషన్ & సంక్షేమం',
      identityTab: 'ఆధార్ & గుర్తింపు',
      grievanceTab: 'ఫిర్యాదులు & తాగునీరు',
      utilitiesTab: 'విద్యుత్ & సోలార్',
      viewDetails: 'వివరాలు & పత్రాలు',
      askVoice: 'వాయిస్‌తో అడగండి',
      freeFee: '100% ఉచితం',
      documentsCount: 'అవసరమైన పత్రాలు'
    },
    howItWorks: {
      badge: 'సరళమైన పౌర ప్రక్రియ',
      heading: 'FlowCODE వాయిస్ ఎలా పనిచేస్తుంది',
      subheading: 'మీ భాషలో మాట్లాడే ప్రశ్న నుండి 10 సెకన్లలో అధికారిక పథకం పరిష్కారం.',
      step1Title: 'మీ మాతృభాషలో మాట్లాడండి',
      step1Desc: 'మైక్‌పై నొక్కి తెలుగు, హిందీ లేదా మీ భాషలో సహజంగా అడగండి.',
      step2Title: 'పథకం & అర్హత విశ్లేషణ',
      step2Desc: 'మా లాంగ్వేజ్ ఇంజిన్ మీ ప్రశ్నను విశ్లేషించి అధికారిక నిబంధనలతో పోల్చుతుంది.',
      step3Title: 'వాయిస్ & దృశ్య మార్గదర్శకత్వం',
      step3Desc: 'దశల వారీ చెక్‌లిస్ట్, అధికారిక హెల్ప్‌లైన్ నంబర్‌లు మరియు లింక్‌లతో స్పష్టమైన ఆడియోను వినండి.',
      step4Title: 'ట్రాకింగ్ & పరిష్కారం',
      step4Desc: 'మీ దరఖాస్తు లేదా ఫిర్యాదు స్థితిని లైవ్‌లో ట్రాక్ చేయండి.'
    },
    features: {
      badge: 'సమగ్ర డిజిటల్ పబ్లిక్ ఇన్‌ఫ్రాస్ట్రక్చర్',
      heading: 'ప్రతి పౌరుడి కోసం రూపొందించబడింది',
      subheading: 'అక్షరాస్యత అడ్డంకి లేకుండా ప్రతి గ్రామీణ మరియు పట్టణ కుటుంబానికి ప్రభుత్వ ప్రయోజనాలను చేరవేయడం.',
      f1Title: 'స్పీచ్-ఫస్ట్ పాలన',
      f1Desc: 'గందరగోళ మెనూలు లేవు. గ్రామ అధికారిని అడిగినట్లుగా సులభంగా మాట్లాడండి.',
      f2Title: 'బహుభాషా పరిజ్ఞానం',
      f2Desc: '10 భారతీయ ప్రాంతీయ భాషల్లో ఖచ్చితమైన ఉచ్చారణతో పనిచేస్తుంది.',
      f3Title: 'సార్వత్రిక సౌలభ్యం',
      f3Desc: 'ఇన్‌బిల్ట్ టెక్స్ట్-టు-స్పీచ్, ఫాంట్ పరిమాణ సర్దుబాటు మరియు హై కాంట్రాస్ట్ మోడ్.',
      f4Title: 'ధృవీకరించబడిన అధికారిక సమాచారం',
      f4Desc: 'ప్రభుత్వ పోర్టల్‌లతో (PM-Kisan, NHA, UIDAI, NFSA, PMAY-G) నేరుగా సమకాలీకరించబడింది.',
      f5Title: 'రియల్-టైమ్ ఆడియో ఫీడ్‌బ్యాక్',
      f5Desc: 'వృద్ధులు మరియు దృష్టి లోపం ఉన్నవారి కోసం స్పీడ్ మరియు పిచ్ నియంత్రణతో కూడిన ఆడియో.',
      f6Title: 'పౌర గోప్యత & భద్రత',
      f6Desc: 'పరికరంలోనే సురక్షితమైన వాయిస్ ప్రాసెసింగ్, వ్యక్తిగత డేటా దుర్వినియోగం కాదు.'
    },
    status: {
      badge: 'యూనివర్సల్ సిటిజన్ ట్రాకర్',
      heading: 'దరఖాస్తు & ఫిర్యాదు స్థితిని ట్రాక్ చేయండి',
      subheading: 'లైవ్ ప్రోగ్రెస్ చూడటానికి మీ టోకెన్ లేదా పీఎం కిసాన్ నంబర్ నమోదు చేయండి.',
      placeholder: 'టోకెన్ నమోదు చేయండి (ఉదా. PMK-98231, AYUSH-44021)',
      trackBtn: 'స్థితి చూడండి',
      quickTokens: 'టెస్ట్ టోకెన్లు:',
      applicant: 'దరఖాస్తుదారు',
      submitted: 'సమర్పించిన తేదీ',
      department: 'శాఖ',
      currentStage: 'ప్రస్తుత దశ',
      timelineHeading: 'అధికారిక విభాగ సమయక్రమం',
      listenStatus: 'స్థితి ఆడియో వినండి',
      readyStatus: 'సిద్ధంగా ఉంది / ఆమోదించబడింది',
      inProgressStatus: 'పురోగతిలో ఉంది'
    },
    assistant: {
      badge: 'ఇంటరాక్టివ్ వాయిస్ కన్సోల్',
      heading: 'వాయిస్ అసిస్టెంట్ కన్సోల్',
      subheading: 'ఏ భాషలోనైనా మాట్లాడండి లేదా టైప్ చేసి అధికారిక సమాచారం మరియు వాయిస్ ఆడియోను పొందండి.',
      listeningState: 'వింటోంది... మీ ప్రశ్నను స్పష్టంగా మాట్లాడండి.',
      processingState: 'ప్రభుత్వ పథకాల సమాచారం శోధిస్తోంది...',
      idleState: 'ప్రారంభించడానికి మైక్ నొక్కండి లేదా క్రింద ఉన్న ప్రశ్నను ఎంచుకోండి.',
      tapToSpeak: 'మాట్లాడటానికి నొక్కండి',
      stopListening: 'ఆపండి',
      clear: 'క్లియర్',
      inputPlaceholder: 'లేదా మీ ప్రభుత్వ పథకం ప్రశ్నను ఇక్కడ టైప్ చేయండి...',
      askBtn: 'ప్రశ్న అడగండి',
      stepsHeading: 'దశల వారీ సూచనలు:',
      docsHeading: 'అవసరమైన పత్రాల జాబితా:',
      portalLabel: 'అధికారిక పోర్టల్:',
      helplineLabel: 'టోల్-ఫ్రీ హెల్ప్‌లైన్:',
      readAloud: 'వాయిస్ వినండి',
      stopAudio: 'ఆడియో ఆపండి',
      speedLabel: 'వాయిస్ వేగం:',
      pitchLabel: 'వాయిస్ పిచ్:',
      ruralQueriesTitle: 'గూగుల్‌లో ప్రముఖ గ్రామీణ ప్రశ్నలు (అడగడానికి క్లిక్ చేయండి):'
    },
    faqs: {
      badge: 'తరచుగా అడిగే ప్రశ్నలు',
      heading: 'ప్రశ్నలు ఉన్నాయా? సమాధానాలు ఇక్కడ ఉన్నాయి.',
      subheading: 'వాయిస్ సిస్టమ్ ఎలా పనిచేస్తుంది, మద్దతు ఉన్న భాషలు మరియు అధికారిక విధానాలు.',
      searchPlaceholder: 'ప్రశ్నలను శోధించండి...',
      listenAnswer: 'సమాధానం వినండి'
    },
    cta: {
      badge: 'తక్షణ పౌర సదుపాయం',
      heading: 'మీ ప్రభుత్వ ప్రశ్న అడగడానికి సిద్ధంగా ఉన్నారా?',
      subheading: 'లైన్లలో వేచి ఉండకుండా మీ స్వంత భాషలో మాట్లాడి ప్రభుత్వ పథకాల సమాచారం పొందండి.',
      launchVoiceBtn: 'వాయిస్‌తో అడగండి',
      browseSchemesBtn: 'పథకాల జాబితా'
    },
    team: {
      badge: 'ప్రాజెక్ట్ ఇంజనీరింగ్ బృందం',
      heading: 'మా బృందాన్ని కలవండి',
      subheading: 'పౌరుల కోసం స్మార్ట్ వాయిస్ ఆధారిత ప్రభుత్వ సేవల వేదికను రూపొందించిన బృందం.',
      teamLeadTag: 'టీమ్ లీడ్',
      teamMemberTag: 'టీమ్ మెంబర్',
      registerNoLabel: 'రిజిస్టర్ నంబర్:',
      focusAreasLabel: 'ప్రధాన రంగాలు:'
    },
    footer: {
      emergencyStrip: 'జాతీయ పౌర అత్యవసర & ఉచిత హెల్ప్‌లైన్లు:',
      portalDesc: 'ప్రభుత్వ పథకాలు, ప్రజా సేవలు, గ్రామీణ సంక్షేమం మరియు ఫిర్యాదుల పరిష్కారం కోసం వాయిస్ పోర్టల్.',
      certifiedLabel: 'సర్టిఫైడ్ డిజిటల్ ఇండియా ఇన్నోవేషన్ ప్రోటోటైప్',
      navigation: 'నావిగేషన్',
      officialPortals: 'అధికారిక పోర్టల్స్',
      supportedLanguages: 'మద్దతు ఉన్న భాషలు',
      copyright: '© 2026 FlowCODE వాయిస్ పోర్టల్. మొత్తం సమాచారం అధికారిక పోర్టల్స్ నుండి సేకరించబడింది.',
      backToTop: 'పైకి వెళ్లండి'
    },
    modal: {
      aboutScheme: 'పథకం / సేవ గురించి',
      eligibility: 'అర్హత నిబంధనలు',
      documents: 'అవసరమైన పత్రాల జాబితా',
      processingTime: 'ప్రాసెసింగ్ సమయం:',
      officialFee: 'అధికారిక రుసుము:',
      portalBtn: 'అధికారిక పోర్టల్‌కు వెళ్లండి',
      askVoiceBtn: 'వాయిస్‌తో అడగండి'
    }
  },
  kn: {
    nav: {
      home: 'ಮುಖಪುಟ',
      assistant: 'ಧ್ವನಿ ಕನ್ಸೋಲ್',
      services: 'ಯೋಜನೆಗಳ ಪಟ್ಟಿ',
      status: 'ಸ್ಥಿತಿ ಟ್ರ್ಯಾಕರ್',
      howItWorks: 'ಇದು ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ',
      faqs: 'ಪ್ರಶ್ನೋತ್ತರಗಳು',
      team: 'ನಮ್ಮ ತಂಡ'
    },
    header: {
      portalName: 'FlowCODE',
      portalTagline: 'ಧ್ವನಿ-ಆಧಾರಿತ ನಾಗರಿಕ ಸೇವೆಗಳ ಪೋರ್ಟಲ್',
      askVoiceBtn: 'ಮಾತನಾಡಿ ಕೇಳಿ',
      accessibility: 'ಪ್ರವೇಶಿಸುವಿಕೆ',
      highContrast: 'ಹೆಚ್ಚಿನ ಕಾಂಟ್ರಾಸ್ಟ್',
      soundToggle: 'ಧ್ವನಿ ಆಡಿಯೋ'
    },
    hero: {
      badge: 'ಅಧಿಕೃತ ಡಿಜಿಟಲ್ ನಾಗರಿಕ ಧ್ವನಿ ಗೇಟ್‌ವೇ',
      titlePrefix: 'ಧ್ವನಿ-ಆಧಾರಿತ ಸಾರ್ವಜನಿಕ ಯೋಜನೆಗಳು &',
      titleHighlight: 'ನಾಗರಿಕ ಸೇವೆಗಳು',
      description: 'ನಿಮ್ಮ ಮಾತೃಭಾಷೆಯಲ್ಲಿ ಸರಳವಾಗಿ ಮಾತನಾಡಿ. ಯಾವುದೇ ಸಂಕೀರ್ಣ ಫಾರ್ಮ್‌ಗಳಿಲ್ಲದೆ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಅರ್ಹತೆ, ಅಗತ್ಯ ದಾಖಲೆಗಳು ಮತ್ತು ನೈಜ-ಸಮಯದ ಸ್ಥಿತಿಯನ್ನು ತಕ್ಷಣ ತಿಳಿಯಿರಿ.',
      startVoiceBtn: 'ಧ್ವನಿ ಪ್ರಶ್ನೆ ಪ್ರಾರಂಭಿಸಿ',
      browseSchemesBtn: 'ಗ್ರಾಮೀಣ ಯೋಜನೆಗಳು',
      speechReady: 'ಮೈಕ್ರೊಫೋನ್ ಸಿದ್ಧವಾಗಿದೆ • ಮಾತನಾಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ',
      speechListening: 'ನಿಮ್ಮ ಧ್ವನಿಯನ್ನು ಆಲಿಸಲಾಗುತ್ತಿದೆ...',
      speechProcessing: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಮಾಹಿತಿಯನ್ನು ಹುಡುಕಲಾಗುತ್ತಿದೆ...',
      ruralQueriesHeading: 'ಗ್ರಾಮೀಣ ಜನರು ಗೂಗಲ್‌ನಲ್ಲಿ ಹೆಚ್ಚಾಗಿ ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು'
    },
    services: {
      badge: 'ಸಾರ್ವಜನಿಕ ಕಲ್ಯಾಣ & ಗ್ರಾಮೀಣ ಡೈರೆಕ್ಟರಿ',
      heading: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು & ನಾಗರಿಕ ಸೇವೆಗಳು',
      subheading: 'ಕೇಂದ್ರ, ರಾಜ್ಯ ಮತ್ತು ಗ್ರಾಮೀಣ ಕಲ್ಯಾಣ ಪೋರ್ಟಲ್‌ಗಳಿಂದ ನೇರವಾಗಿ ಪರಿಶೀಲಿಸಲಾದ ವಿಧಾನಗಳು.',
      searchPlaceholder: 'ಪಿಎಂ ಕಿಸಾನ್, ನರೇಗಾ, ರೇಷನ್ ಕಾರ್ಡ್, ವಸತಿ, ಆಯುಷ್ಮಾನ್, ಪಿಂಚಣಿ ಹುಡುಕಿ...',
      allTab: 'ಎಲ್ಲಾ ಸೇವೆಗಳು',
      ruralTab: 'ಕೃಷಿ & ಗ್ರಾಮೀಣ',
      healthTab: 'ಆರೋಗ್ಯ ಸೇವೆ',
      welfareTab: 'ರೇಷನ್ & ಕಲ್ಯಾಣ',
      identityTab: 'ಆಧಾರ್ & ಗುರುತು',
      grievanceTab: 'ದೂರು & ಕುಡಿಯುವ ನೀರು',
      utilitiesTab: 'ವಿದ್ಯುತ್ & ಸೋಲಾರ್',
      viewDetails: 'ವಿವರಗಳು & ದಾಖಲೆಗಳು',
      askVoice: 'ಧ್ವನಿಯಲ್ಲಿ ಕೇಳಿ',
      freeFee: '100% ಉಚಿತ',
      documentsCount: 'ಅಗತ್ಯ ದಾಖಲೆಗಳು'
    },
    howItWorks: {
      badge: 'ಸರಳ ನಾಗರಿಕ ಪ್ರಕ್ರಿಯೆ',
      heading: 'FlowCODE ಧ್ವನಿ ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ',
      subheading: 'ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಮಾತನಾಡುವ ಪ್ರಶ್ನೆಗೆ 10 ಸೆಕೆಂಡುಗಳಲ್ಲಿ ಅಧಿಕೃತ ಯೋಜನೆಯ ಪರಿಹಾರ.',
      step1Title: 'ನಿಮ್ಮ ಮಾತೃಭಾಷೆಯಲ್ಲಿ ಮಾತನಾಡಿ',
      step1Desc: 'ಮೈಕ್ ಒತ್ತಿ ಕನ್ನಡ, ಹಿಂದಿ ಅಥವಾ ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ನೈಸರ್ಗಿಕವಾಗಿ ಮಾತನಾಡಿ.',
      step2Title: 'ಯೋಜನೆ & ಅರ್ಹತೆಯ ವಿಶ್ಲೇಷಣೆ',
      step2Desc: 'ನಮ್ಮ ಭಾಷಾ ಎಂಜಿನ್ ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ವಿಶ್ಲೇಷಿಸಿ ಸರ್ಕಾರಿ ನಿಯಮಗಳೊಂದಿಗೆ ಹೋಲಿಸುತ್ತದೆ.',
      step3Title: 'ಧ್ವನಿ ಮತ್ತು ದೃಶ್ಯ ಮಾರ್ಗದರ್ಶನ',
      step3Desc: 'ಹಂತ-ಹಂತದ ಪಟ್ಟಿ, ಅಧಿಕೃತ ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಲಿಂಕ್‌ಗಳೊಂದಿಗೆ ಆಡಿಯೋ ವಿವರಣೆ.',
      step4Title: 'ಟ್ರ್ಯಾಕ್ ಮತ್ತು ಪರಿಹಾರ',
      step4Desc: 'ನಿಮ್ಮ ಅರ್ಜಿ ಅಥವಾ ದೂರಿನ ಸ್ಥಿತಿಯನ್ನು ಲೈವ್ ಆಗಿ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ.'
    },
    features: {
      badge: 'ಅಂತರ್ಗತ ಡಿಜಿಟಲ್ ಮೂಲಸೌಕರ್ಯ',
      heading: 'ಪ್ರತಿಯೊಬ್ಬ ನಾಗರಿಕನಿಗಾಗಿ ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ',
      subheading: 'ಸಾಕ್ಷರತೆಯ ಅಡೆತಡೆಗಳಿಲ್ಲದೆ ಪ್ರತಿಯೊಂದು ಗ್ರಾಮೀಣ ಮತ್ತು ನಗರ ಕುಟುಂಬಕ್ಕೆ ಸರ್ಕಾರಿ ಪ್ರಯೋಜನಗಳನ್ನು ತಲುಪಿಸುವುದು.',
      f1Title: 'ಧ್ವನಿ-ಪ್ರಥಮ ಆಡಳಿತ',
      f1Desc: 'ಯಾವುದೇ ಸಂಕೀರ್ಣ ಮೆನುಗಳಿಲ್ಲ. ಗ್ರಾಮ ಅಧಿಕಾರಿಯನ್ನು ಕೇಳುವಂತೆ ಸುಲಭವಾಗಿ ಮಾತನಾಡಿ.',
      f2Title: 'ಬಹುಭಾಷಾ ಬುದ್ಧಿವಂತಿಕೆ',
      f2Desc: '10 ಪ್ರಮುಖ ಭಾರತೀಯ ಭಾಷೆಗಳಲ್ಲಿ ನಿಖರ ಉಚ್ಚಾರಣೆಯೊಂದಿಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ.',
      f3Title: 'ಸಾರ್ವತ್ರಿಕ ಪ್ರವೇಶ',
      f3Desc: 'ಟೆಕ್ಸ್ಟ್-ಟು-ಸ್ಪೀಚ್, ಫಾಂಟ್ ಗಾತ್ರ ಹೊಂದಾಣಿಕೆ ಮತ್ತು ಹೈ ಕಾಂಟ್ರಾಸ್ಟ್ ಮೋಡ್ ಲಭ್ಯವಿದೆ.',
      f4Title: 'ಪರಿಶೀಲಿಸಿದ ಅಧಿಕೃತ ಮಾಹಿತಿ',
      f4Desc: 'ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳೊಂದಿಗೆ (PM-Kisan, NHA, UIDAI, NFSA, PMAY-G) ನೇರವಾಗಿ ಜೋಡಿಸಲಾಗಿದೆ.',
      f5Title: 'ರಿಯಲ್-ಟೈಮ್ ಆಡಿಯೋ ಪ್ರತಿಕ್ರಿಯೆ',
      f5Desc: 'ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಸುಲಭವಾಗಿ ಕೇಳಲು ಧ್ವನಿ ವೇಗ ಮತ್ತು ಪಿಚ್ ನಿಯಂತ್ರಣ.',
      f6Title: 'ನಾಗರಿಕ ಗೌಪ್ಯತೆ ಮತ್ತು ಭದ್ರತೆ',
      f6Desc: 'ಸಾಧನದಲ್ಲಿಯೇ ಸುರಕ್ಷಿತ ಧ್ವನಿ ಪ್ರಕ್ರಿಯೆ, ಬಯೋಮೆಟ್ರಿಕ್ ಡೇಟಾ ದುರುಪಯೋಗವಾಗುವುದಿಲ್ಲ.'
    },
    status: {
      badge: 'ಸಾರ್ವತ್ರಿಕ ನಾಗರಿಕ ಟ್ರ್ಯಾಕರ್',
      heading: 'ಅರ್ಜಿ & ದೂರಿನ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ',
      subheading: 'ಲೈವ್ ಪ್ರಗತಿಯನ್ನು ನೋಡಲು ನಿಮ್ಮ ಟೋಕನ್ ಅಥವಾ ಪಿಎಂ ಕಿಸಾನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
      placeholder: 'ಟೋಕನ್ ನಮೂದಿಸಿ (ಉದಾ. PMK-98231, AYUSH-44021)',
      trackBtn: 'ಸ್ಥಿತಿ ನೋಡಿ',
      quickTokens: 'ಮಾದರಿ ಟೋಕನ್‌ಗಳು:',
      applicant: 'ಅರ್ಜಿದಾರ',
      submitted: 'ಸಲ್ಲಿಸಿದ ದಿನಾಂಕ',
      department: 'ಇಲಾಖೆ',
      currentStage: 'ಪ್ರಸ್ತುತ ಹಂತ',
      timelineHeading: 'ಇಲಾಖಾವಾರು ಪ್ರಗತಿ ಟೈಮ್‌ಲೈನ್',
      listenStatus: 'ಸ್ಥಿತಿಯ ಆಡಿಯೋ ಕೇಳಿ',
      readyStatus: 'ಸಿದ್ಧವಾಗಿದೆ / ಅನುಮೋದಿಸಲಾಗಿದೆ',
      inProgressStatus: 'ಪ್ರಗತಿಯಲ್ಲಿದೆ'
    },
    assistant: {
      badge: 'ಸಂವಾದಾತ್ಮಕ ಧ್ವನಿ ಕನ್ಸೋಲ್',
      heading: 'ಧ್ವನಿ ಸಹಾಯಕ ಕನ್ಸೋಲ್',
      subheading: 'ಯಾವುದೇ ಭಾಷೆಯಲ್ಲಿ ಮಾತನಾಡಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ ಅಧಿಕೃತ ಮಾಹಿತಿ ಮತ್ತು ಆಡಿಯೋ ವಿವರಣೆ ಪಡೆಯಿರಿ.',
      listeningState: 'ಆಲಿಸಲಾಗುತ್ತಿದೆ... ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಮಾತನಾಡಿ.',
      processingState: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಮಾಹಿತಿಯನ್ನು ಹುಡುಕಲಾಗುತ್ತಿದೆ...',
      idleState: 'ಪ್ರಾರಂಭಿಸಲು ಮೈಕ್ ಮೇಲೆ ಟ್ಯಾಪ್ ಮಾಡಿ ಅಥವಾ ಕೆಳಗಿನ ಪ್ರಶ್ನೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
      tapToSpeak: 'ಮಾತನಾಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ',
      stopListening: 'ನಿಲ್ಲಿಸಿ',
      clear: 'ತೆರವುಗೊಳಿಸಿ',
      inputPlaceholder: 'ಅಥವಾ ನಿಮ್ಮ ಸರ್ಕಾರಿ ಯೋಜನೆಯ ಪ್ರಶ್ನೆಯನ್ನು ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ...',
      askBtn: 'ಪ್ರಶ್ನೆ ಕೇಳಿ',
      stepsHeading: 'ಹಂತ-ಹಂತದ ಸೂಚನೆಗಳು:',
      docsHeading: 'ಅಗತ್ಯ ದಾಖಲೆಗಳ ಪಟ್ಟಿ:',
      portalLabel: 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್:',
      helplineLabel: 'ಉಚಿತ ಸಹಾಯವಾಣಿ:',
      readAloud: 'ಧ್ವನಿಯಲ್ಲಿ ಕೇಳಿ',
      stopAudio: 'ಆಡಿಯೋ ನಿಲ್ಲಿಸಿ',
      speedLabel: 'ಧ್ವನಿ ವೇಗ:',
      pitchLabel: 'ಧ್ವನಿ ಪಿಚ್:',
      ruralQueriesTitle: 'ಗೂಗಲ್‌ನಲ್ಲಿ ಗ್ರಾಮೀಣ ನಾಗರಿಕರ ಪ್ರಮುಖ ಪ್ರಶ್ನೆಗಳು (ಕೇಳಲು ಕ್ಲಿಕ್ ಮಾಡಿ):'
    },
    faqs: {
      badge: 'ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು',
      heading: 'ಪ್ರಶ್ನೆಗಳಿವೆಯೇ? ಉತ್ತರಗಳು ಇಲ್ಲಿವೆ.',
      subheading: 'ಧ್ವನಿ ವ್ಯವಸ್ಥೆಯು ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ ಮತ್ತು ಬೆಂಬಲಿತ ಭಾಷೆಗಳು.',
      searchPlaceholder: 'ಪ್ರಶ್ನೆಗಳನ್ನು ಹುಡುಕಿ...',
      listenAnswer: 'ಉತ್ತರವನ್ನು ಆಲಿಸಿ'
    },
    cta: {
      badge: 'ತ್ವರಿತ ನಾಗರಿಕ ಸೌಲಭ್ಯ',
      heading: 'ನಿಮ್ಮ ಸರ್ಕಾರಿ ಪ್ರಶ್ನೆಯನ್ನು ಕೇಳಲು ಸಿದ್ಧರಿದ್ದೀರಾ?',
      subheading: 'ಸಾಲಿನಲ್ಲಿ ನಿಲ್ಲದೆ ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲೇ ಮಾತನಾಡಿ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಮಾಹಿತಿ ಪಡೆಯಿರಿ.',
      launchVoiceBtn: 'ಧ್ವನಿಯಲ್ಲಿ ಕೇಳಿ',
      browseSchemesBtn: 'ಯೋಜನೆಗಳ ಪಟ್ಟಿ'
    },
    team: {
      badge: 'ಪ್ರಾಜೆಕ್ಟ್ ಎಂಜಿನಿಯರಿಂಗ್ ತಂಡ',
      heading: 'ನಮ್ಮ ತಂಡವನ್ನು ಭೇಟಿ ಮಾಡಿ',
      subheading: 'ನಾಗರಿಕರಿಗಾಗಿ ಸ್ಮಾರ್ಟ್ ಧ್ವನಿ ಆಧಾರಿತ ಸರ್ಕಾರಿ ಸೇವಾ ವೇದಿಕೆಯನ್ನು ನಿರ್ಮಿಸಿದ ಸಮರ್ಪಿತ ತಂಡ.',
      teamLeadTag: 'ತಂಡದ ಮುಖ್ಯಸ್ಥ',
      teamMemberTag: 'ತಂಡದ ಸದಸ್ಯ',
      registerNoLabel: 'ನೋಂದಣಿ ಸಂಖ್ಯೆ:',
      focusAreasLabel: 'ಮುಖ್ಯ ಗಮನ ಕ್ಷೇತ್ರಗಳು:'
    },
    footer: {
      emergencyStrip: 'ರಾಷ್ಟ್ರೀಯ ನಾಗರಿಕ ತುರ್ತು ಮತ್ತು ಉಚಿತ ಸಹಾಯವಾಣಿಗಳು:',
      portalDesc: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು, ಸಾರ್ವಜನಿಕ ಸೇವೆಗಳು ಮತ್ತು ದೂರು ಪರಿಹಾರಕ್ಕಾಗಿ ಪ್ರವೇಶಿಸಬಹುದಾದ ಧ್ವನಿ ಪೋರ್ಟಲ್.',
      certifiedLabel: 'ಪ್ರಮಾಣೀಕೃತ ಡಿಜಿಟಲ್ ಇಂಡಿಯಾ ಇನ್ನೋವೇಶನ್ ಮಾದರಿ',
      navigation: 'ನ್ಯಾವಿಗೇಷನ್',
      officialPortals: 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳು',
      supportedLanguages: 'ಬೆಂಬಲಿತ ಭಾಷೆಗಳು',
      copyright: '© 2026 FlowCODE ಧ್ವನಿ ಪೋರ್ಟಲ್. ಎಲ್ಲಾ ಡೇಟಾವನ್ನು ಅಧಿಕೃತ ಮೂಲಗಳಿಂದ ಸಂಗ್ರಹಿಸಲಾಗಿದೆ.',
      backToTop: 'ಮೇಲಕ್ಕೆ ಹೋಗಿ'
    },
    modal: {
      aboutScheme: 'ಯೋಜನೆ / ಸೇವೆಯ ಬಗ್ಗೆ',
      eligibility: 'ಅರ್ಹತಾ ಮಾನದಂಡಗಳು',
      documents: 'ಅಗತ್ಯ ದಾಖಲೆಗಳ ಪಟ್ಟಿ',
      processingTime: 'ಪ್ರಕ್ರಿಯೆ ಸಮಯ:',
      officialFee: 'ಅಧಿಕೃತ ಶುಲ್ಕ:',
      portalBtn: 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗೆ ಹೋಗಿ',
      askVoiceBtn: 'ಧ್ವನಿಯಲ್ಲಿ ಕೇಳಿ'
    }
  },
  ml: {
    nav: {
      home: 'ഹോം',
      assistant: 'വോയ്സ് അസിസ്റ്റന്റ്',
      services: 'പദ്ധതികളുടെ വിവരങ്ങൾ',
      status: 'സ്റ്റാറ്റസ് ട്രാക്കർ',
      howItWorks: 'പ്രവർത്തന രീതി',
      faqs: 'ചോദ്യോത്തരങ്ങൾ',
      team: 'ഞങ്ങളുടെ ടീം'
    },
    header: {
      portalName: 'FlowCODE',
      portalTagline: 'ശബ്ദ അധിഷ്ഠിത പൗര സേവന പോർട്ടൽ',
      askVoiceBtn: 'സംസാരിച്ചു ചോദിക്കുക',
      accessibility: 'ആക്സസിബിലിറ്റി',
      highContrast: 'ഹൈ കോൺട്രാസ്റ്റ്',
      soundToggle: 'വോയ്സ് ഓഡിയോ'
    },
    hero: {
      badge: 'ഔദ്യോഗിക ഡിജിറ്റൽ സിറ്റിസൺ വോയ്സ് ഗേറ്റ്‌വേ',
      titlePrefix: 'ശബ്ദ അധിഷ്ഠിത സർക്കാർ പദ്ധതികളും',
      titleHighlight: 'പൗര സേവനങ്ങളും',
      description: 'നിങ്ങളുടെ മാതൃഭാഷയിൽ സംസാരിക്കുക. ഫോമുകൾ പൂരിപ്പിക്കാതെ തന്നെ സർക്കാർ പദ്ധതികളുടെ യോഗ്യത, ആവശ്യമായ രേഖകൾ, അപേക്ഷാ രീതി എന്നിവ തൽക്ഷണം അറിയുക.',
      startVoiceBtn: 'വോയ്സ് ചോദ്യം ആരംഭിക്കുക',
      browseSchemesBtn: 'ഗ്രാമീണ പദ്ധതികൾ',
      speechReady: 'മൈക്രോഫോൺ തയ്യാറാണ് • സംസാരിക്കാൻ ക്ലിക്ക് ചെയ്യുക',
      speechListening: 'നിങ്ങളുടെ ശബ്ദം കേൾക്കുന്നു...',
      speechProcessing: 'സർക്കാർ പദ്ധതികൾ തിരയുന്നു...',
      ruralQueriesHeading: 'ഗ്രാമീണ ജനങ്ങൾ ഗൂഗിളിൽ ഏറ്റവും കൂടുതൽ തിരയുന്ന ചോദ്യങ്ങൾ'
    },
    services: {
      badge: 'പൊതുജനക്ഷേമം & ഗ്രാമീണ ഡയറക്ടറി',
      heading: 'സർക്കാർ പദ്ധതികളും സേവനങ്ങളും',
      subheading: 'കേന്ദ്ര, സംസ്ഥാന, ഗ്രാമീണ ക്ഷേമ പോർട്ടലുകളിൽ നിന്നുള്ള ഔദ്യോഗിക വിവരങ്ങൾ.',
      searchPlaceholder: 'പിഎം കിസാൻ, തൊഴിലുറപ്പ്, റേഷൻ കാർഡ്, ഭവന നിർമ്മാണം, ആയുഷ്മാൻ തിരയുക...',
      allTab: 'എല്ലാ സേവനങ്ങളും',
      ruralTab: 'കൃഷിയും ഗ്രാമീണവും',
      healthTab: 'ആരോഗ്യം',
      welfareTab: 'റേഷനും ക്ഷേമവും',
      identityTab: 'ആധാർ & തിരിച്ചറിയൽ',
      grievanceTab: 'പരാതികളും കുടിവെള്ളവും',
      utilitiesTab: 'വൈദ്യുതിയും സോളാറും',
      viewDetails: 'വിശദാംശങ്ങളും രേഖകളും',
      askVoice: 'ശബ്ദത്തിൽ ചോദിക്കുക',
      freeFee: '100% സൗജന്യം',
      documentsCount: 'ആവശ്യമായ രേഖകൾ'
    },
    howItWorks: {
      badge: 'ലളിതമായ പൗര പ്രക്രിയ',
      heading: 'FlowCODE വോയ്സ് എങ്ങനെ പ്രവർത്തിക്കുന്നു',
      subheading: 'നിങ്ങളുടെ ഭാഷയിലുള്ള സംസാരത്തിൽ നിന്ന് 10 സെക്കൻഡിനുള്ളിൽ സർക്കാർ പരിഹാരം.',
      step1Title: 'മാതൃഭാഷയിൽ സംസാരിക്കുക',
      step1Desc: 'മൈക്കിൽ ക്ലിക്ക് ചെയ്ത് മലയാളത്തിലോ നിങ്ങളുടെ ഭാഷയിലോ ലളിതമായി സംസാരിക്കുക.',
      step2Title: 'പദ്ധതിയും യോഗ്യതയും കണ്ടെത്തൽ',
      step2Desc: 'ഞങ്ങളുടെ ഭാഷാ സംവിധാനം നിങ്ങളുടെ ആവശ്യങ്ങൾ പരിശോധിച്ച് യോജിച്ച പദ്ധതികൾ കണ്ടെത്തുന്നു.',
      step3Title: 'ഓഡിയോ & വിഷ്വൽ മാർഗ്ഗനിർദ്ദേശം',
      step3Desc: 'ഘട്ടങ്ങൾ, ഔദ്യോഗിക ഹെൽപ്പ്‌ലൈൻ നമ്പറുകൾ എന്നിവ വ്യക്തമായ ശബ്ദത്തിൽ കേൾക്കുക.',
      step4Title: 'ട്രാക്കിംഗും പരിഹാരവും',
      step4Desc: 'നിങ്ങളുടെ അപേക്ഷയുടെയോ പരാതിയുടെയോ നില ലൈവായി ട്രാക്ക് ചെയ്യുക.'
    },
    features: {
      badge: 'ഡിജിറ്റൽ പബ്ലിക് ഇൻഫ്രാസ്ട്രക്ചർ',
      heading: 'എല്ലാ പൗരന്മാർക്കും വേണ്ടി നിർമ്മിച്ചത്',
      subheading: 'സാക്ഷരതാ തടസ്സങ്ങളില്ലാതെ ഓരോ ഗ്രാമീണ, നഗര കുടുംബത്തിലേക്കും സർക്കാർ ആനുകൂല്യങ്ങൾ എത്തിക്കുക.',
      f1Title: 'വോയ്സ്-ഫസ്റ്റ് ഭരണം',
      f1Desc: 'സങ്കീർണ്ണമായ മെനുകളില്ല. വില്ലേജ് ഓഫീസറോട് സംസാരിക്കുന്നതുപോലെ സംസാരിക്കുക.',
      f2Title: 'ബഹുഭാഷാ സാങ്കേതികവിദ്യ',
      f2Desc: '10 പ്രധാന ഇന്ത്യൻ ഭാഷകളിൽ കൃത്യമായ ഉച്ചാരണത്തോടെ പ്രവർത്തിക്കുന്നു.',
      f3Title: 'പൂർണ്ണ പ്രവേശനക്ഷമത',
      f3Desc: 'ടെക്സ്റ്റ്-ടു-സ്പീച്ച്, ഫോണ്ട് വലുപ്പം മാറ്റൽ, ഹൈ കോൺട്രാസ്റ്റ് മോഡ് സൗകര്യങ്ങൾ.',
      f4Title: 'ഔദ്യോഗിക വിവരങ്ങൾ',
      f4Desc: 'സർക്കാർ പോർട്ടലുകളുമായി (PM-Kisan, NHA, UIDAI, NFSA) നേരിട്ട് ബന്ധിപ്പിച്ചിരിക്കുന്നു.',
      f5Title: 'തത്സമയ വോയ്സ് ഫീഡ്‌ബാക്ക്',
      f5Desc: 'മുതിർന്ന പൗരന്മാർക്കായി സ്പീഡ് നിയന്ത്രണത്തോടെയുള്ള ഓഡിയോ പ്ലേബാക്ക്.',
      f6Title: 'പൗര സുരക്ഷയും സ്വകാര്യതയും',
      f6Desc: 'ഉപകരണത്തിൽ തന്നെയുള്ള സുരക്ഷിത ശബ്ദ പ്രോസസ്സിംഗ്.'
    },
    status: {
      badge: 'സിറ്റിസൺ സ്റ്റാറ്റസ് ട്രാക്കർ',
      heading: 'അപേക്ഷ & പരാതി നില പരിശോധിക്കുക',
      subheading: 'തത്സമയ പുരോഗതി അറിയാൻ നിങ്ങളുടെ ടോക്കൺ അല്ലെങ്കിൽ പിഎം കിസാൻ നമ്പർ നൽകുക.',
      placeholder: 'ടോക്കൺ നൽകുക (ഉദാ. PMK-98231, AYUSH-44021)',
      trackBtn: 'നില പരിശോധിക്കുക',
      quickTokens: 'സാമ്പിൾ ടോക്കണുകൾ:',
      applicant: 'അപേക്ഷകൻ',
      submitted: 'സമർപ്പിച്ച തീയതി',
      department: 'വകുപ്പ്',
      currentStage: 'നിലവിലെ ഘട്ടം',
      timelineHeading: 'വകുപ്പുതല പുരോഗതി',
      listenStatus: 'നില ശബ്ദത്തിൽ കേൾക്കുക',
      readyStatus: 'തയ്യാറാണ് / അംഗീകരിച്ചു',
      inProgressStatus: 'പുരോഗതിയിലാണ്'
    },
    assistant: {
      badge: 'ഇന്ററാക്ടീവ് വോയ്സ് കൺസോൾ',
      heading: 'വോയ്സ് അസിസ്റ്റന്റ് കൺസോൾ',
      subheading: 'ഏത് ഭാഷയിലും സംസാരിക്കുകയോ ടൈപ്പ് ചെയ്യുകയോ ചെയ്ത് സർക്കാർ വിവരങ്ങളും ശബ്ദ വിവരണവും നേടുക.',
      listeningState: 'കേൾക്കുന്നു... നിങ്ങളുടെ ചോദ്യം വ്യക്തമായി സംസാരിക്കുക.',
      processingState: 'സർക്കാർ വിവരങ്ങൾ തിരയുന്നു...',
      idleState: 'ആരംഭിക്കാൻ മൈക്കിൽ അമർത്തുക അല്ലെങ്കിൽ താഴെ ഒരു ചോദ്യം തിരഞ്ഞെടുക്കുക.',
      tapToSpeak: 'സംസാരിക്കാൻ അമർത്തുക',
      stopListening: 'നിർത്തുക',
      clear: 'മായ്ക്കുക',
      inputPlaceholder: 'അല്ലെങ്കിൽ നിങ്ങളുടെ ചോദ്യം ഇവിടെ ടൈപ്പ് ചെയ്യുക...',
      askBtn: 'ചോദിക്കുക',
      stepsHeading: 'ഘട്ടങ്ങൾ:',
      docsHeading: 'ആവശ്യമായ രേഖകൾ:',
      portalLabel: 'ഔദ്യോഗിക പോർട്ടൽ:',
      helplineLabel: 'സൗജന്യ ഹെൽപ്പ്‌ലൈൻ:',
      readAloud: 'ശബ്ദത്തിൽ കേൾക്കുക',
      stopAudio: 'ഓഡിയോ നിർത്തുക',
      speedLabel: 'വോയ്സ് വേഗത:',
      pitchLabel: 'വോയ്സ് പിച്ച്:',
      ruralQueriesTitle: 'ഗൂഗിളിൽ തിരയുന്ന പ്രധാന ഗ്രാമീണ ചോദ്യങ്ങൾ (ചോദിക്കാൻ ക്ലിക്ക് ചെയ്യുക):'
    },
    faqs: {
      badge: 'പതിവായി ചോദിക്കുന്ന ചോദ്യങ്ങൾ',
      heading: 'ചോദ്യങ്ങളുണ്ടോ? ഉത്തരങ്ങൾ ഇവിടെയുണ്ട്.',
      subheading: 'വോയ്സ് സിസ്റ്റം എങ്ങനെ പ്രവർത്തിക്കുന്നു എന്നതിനെക്കുറിച്ചുള്ള വിവരങ്ങൾ.',
      searchPlaceholder: 'ചോദ്യങ്ങൾ തിരയുക...',
      listenAnswer: 'ഉത്തരം കേൾക്കുക'
    },
    cta: {
      badge: 'തൽക്ഷണ പൗര സഹായം',
      heading: 'നിങ്ങളുടെ ചോദ്യം ചോദിക്കാൻ തയ്യാറാണോ?',
      subheading: 'വരികളിൽ നിൽക്കാതെ നിങ്ങളുടെ ഭാഷയിൽ തന്നെ സംസാരിച്ച് വിവരങ്ങൾ നേടുക.',
      launchVoiceBtn: 'വോയ്സിൽ ചോദിക്കുക',
      browseSchemesBtn: 'പദ്ധതികളുടെ പട്ടിക'
    },
    team: {
      badge: 'പ്രോജക്ട് എഞ്ചിനീയറിംഗ് ടീം',
      heading: 'ഞങ്ങളുടെ ടീം',
      subheading: 'പൗരന്മാർക്കായി ശബ്ദ അധിഷ്ഠിത സേവന പ്ലാറ്റ്‌ഫോം വികസിപ്പിച്ച സമർപ്പിത ടീം.',
      teamLeadTag: 'ടീം ലീഡ്',
      teamMemberTag: 'ടീം അംഗം',
      registerNoLabel: 'രജിസ്റ്റർ നമ്പർ:',
      focusAreasLabel: 'പ്രധാന ചുമതലകൾ:'
    },
    footer: {
      emergencyStrip: 'ദേശീയ അടിയന്തര & സൗജന്യ ഹെൽപ്പ്‌ലൈനുകൾ:',
      portalDesc: 'സർക്കാർ പദ്ധതികൾക്കും സേവനങ്ങൾക്കും വേണ്ടിയുള്ള ശബ്ദ സഹായ പോർട്ടൽ.',
      certifiedLabel: 'ഡിജിറ്റൽ ഇന്ത്യ ഇന്നൊവേഷൻ പ്രോട്ടോടൈപ്പ്',
      navigation: 'നാവിഗേഷൻ',
      officialPortals: 'ഔദ്യോഗിക പോർട്ടലുകൾ',
      supportedLanguages: 'പിന്തുണയ്ക്കുന്ന ഭാഷകൾ',
      copyright: '© 2026 FlowCODE വോയ്സ് പോർട്ടൽ.',
      backToTop: 'മുകളിലേക്ക് പോവുക'
    },
    modal: {
      aboutScheme: 'പദ്ധതിയെക്കുറിച്ച്',
      eligibility: 'യോഗ്യതാ മാനദണ്ഡങ്ങൾ',
      documents: 'ആവശ്യമായ രേഖകൾ',
      processingTime: 'പ്രോസസ്സിംഗ് സമയം:',
      officialFee: 'ഔദ്യോഗിക ഫീസ്:',
      portalBtn: 'പോർട്ടലിലേക്ക് പോവുക',
      askVoiceBtn: 'വോയ്സിൽ ചോദിക്കുക'
    }
  },
  bn: {
    nav: {
      home: 'হোম',
      assistant: 'ভয়েস কনসোল',
      services: 'সরকারি প্রকল্প',
      status: 'স্ট্যাটাস ট্র্যাকার',
      howItWorks: 'কীভাবে কাজ করে',
      faqs: 'সাধারণ জিজ্ঞাসা',
      team: 'আমাদের দল'
    },
    header: {
      portalName: 'FlowCODE',
      portalTagline: 'কণ্ঠস্বর-ভিত্তিক নাগরিক সেবা পোর্টাল',
      askVoiceBtn: 'মুখে বলুন',
      accessibility: 'সহজলভ্যতা',
      highContrast: 'উচ্চ বৈসাদৃশ্য',
      soundToggle: 'ভয়েস অডিও'
    },
    hero: {
      badge: 'অফিসিয়াল ডিজিটাল সিটিজেন ভয়েস পোর্টাল',
      titlePrefix: 'কণ্ঠস্বর-ভিত্তিক সরকারি প্রকল্প ও',
      titleHighlight: 'নাগরিক পরিষেবা',
      description: 'আপনার নিজের মাতৃভাষায় সহজে কথা বলুন। কোনো জটিল ফর্ম ছাড়াই সরকারি প্রকল্পের যোগ্যতা, প্রয়োজনীয় নথিপত্র এবং আবেদনের লাইভ স্ট্যাটাস সাথে সাথে জানুন।',
      startVoiceBtn: 'কথা বলে প্রশ্ন করুন',
      browseSchemesBtn: 'গ্রামীণ প্রকল্প দেখুন',
      speechReady: 'মাইক্রোফোন প্রস্তুত • কথা বলতে ক্লিক করুন',
      speechListening: 'আপনার কথা শোনা হচ্ছে...',
      speechProcessing: 'সরকারি প্রকল্প ভাণ্ডারে অনুসন্ধান করা হচ্ছে...',
      ruralQueriesHeading: 'গ্রামীণ নাগরিকরা গুগলে সবচেয়ে বেশি যে প্রশ্নগুলি জিজ্ঞাসা করেন'
    },
    services: {
      badge: 'জনকল্যাণ ও গ্রামীণ ডিরেক্টরি',
      heading: 'সরকারি প্রকল্প ও নাগরিক পরিষেবা',
      subheading: 'জাতীয় ও রাজ্য কল্যাণ পোর্টাল থেকে সরাসরি যাচাইকৃত তথ্য ও পদ্ধতি।',
      searchPlaceholder: 'পিএম কিষাণ, একশো দিনের কাজ, রেশন কার্ড, আবাস যোজনা, আয়ুষ্মান খুঁজুন...',
      allTab: 'সকল পরিষেবা',
      ruralTab: 'কৃষি ও গ্রামীণ',
      healthTab: 'স্বাস্থ্য পরিষেবা',
      welfareTab: 'রেশন ও খাদ্য',
      identityTab: 'আধার ও পরিচয়',
      grievanceTab: 'অভিযোগ ও জল',
      utilitiesTab: 'বিদ্যুৎ ও সৌরশক্তি',
      viewDetails: 'বিস্তারিত ও নথিপত্র',
      askVoice: 'ভয়েসে জিজ্ঞাসা করুন',
      freeFee: '১০০% বিনামূল্যে',
      documentsCount: 'প্রয়োজনীয় নথিপত্র'
    },
    howItWorks: {
      badge: 'সহজ নাগরিক পদ্ধতি',
      heading: 'FlowCODE ভয়েস কীভাবে কাজ করে',
      subheading: 'আপনার মুখের ভাষায় করা প্রশ্ন থেকে মাত্র ১০ সেকেন্ডে সরকারি সমাধান।',
      step1Title: 'নিজের ভাষায় কথা বলুন',
      step1Desc: 'মাইকে চাপ দিন এবং বাংলা, হিন্দি বা আপনার ভাষায় স্বাভাবিকভাবে জিজ্ঞাসা করুন।',
      step2Title: 'প্রকল্প ও যোগ্যতা বিশ্লেষণ',
      step2Desc: 'আমাদের ভাষা ইঞ্জিন আপনার প্রশ্ন যাচাই করে সরকারি নির্দেশিকা অনুযায়ী সঠিক প্রকল্প নির্ধারণ করে।',
      step3Title: 'অডিও ও ভিজ্যুয়াল নির্দেশিকা',
      step3Desc: 'ধাপে ধাপে নির্দেশিকা, হেল্পলাইন নম্বর এবং লিঙ্কের সাথে স্পষ্ট অডিও শুনুন।',
      step4Title: 'ট্র্যাক ও সমাধান',
      step4Desc: 'আপনার আবেদন বা অভিযোগের স্থিতি সরাসরি বিভাগীয় পর্যায়ে লাইভ ট্র্যাক করুন।'
    },
    features: {
      badge: 'সবার জন্য ডিজিটাল পাবলিক প্ল্যাটফর্ম',
      heading: 'প্রতিটি নাগরিকের জন্য নির্মিত',
      subheading: 'শিক্ষাগত বাধা দূর করে প্রতিটি গ্রামীণ ও শহুরে পরিবারের কাছে সরকারি সুবিধা পৌঁছে দেওয়া।',
      f1Title: 'ভয়েস-ফার্স্ট প্রশাসন',
      f1Desc: 'কোনো জটিল মেনু নেই। পঞ্চায়েত অফিসারের মতো সহজে সরাসরি কথা বলুন।',
      f2Title: 'বহুভাষিক বুদ্ধিমত্তা',
      f2Desc: '১০টি ভারতীয় আঞ্চলিক ভাষায় সঠিক উচ্চারণের সাথে কাজ করে।',
      f3Title: 'সার্বজনীন সহজলভ্যতা',
      f3Desc: 'টেক্সট-টু-স্পিচ, ফন্ট সাইজ সমন্বয় અને হাই কনট্রাস্ট মোড অন্তর্ভুক্ত।',
      f4Title: 'যাচাইকৃত সরকারি ভাণ্ডার',
      f4Desc: 'সরকারি পোর্টালগুলির (PM-Kisan, NHA, UIDAI, NFSA, PMAY) সাথে সরাসরি সংযুক্ত।',
      f5Title: 'রিয়েল-টাইম অডিও প্রতিক্রিয়া',
      f5Desc: 'বয়স্কদের সুবিধার্থে অডিও গতি ও পিচ নিয়ন্ত্রণের সুবিধা।',
      f6Title: 'নাগরিক গোপনীয়তা ও সুরক্ষা',
      f6Desc: 'ডিভাইসেই নিরাপদ ভয়েস প্রসেসিং, কোনো ব্যক্তিগত তথ্য চুরি হয় না।'
    },
    status: {
      badge: 'ইউনিভার্সাল সিটিজেন ট্র্যাকার',
      heading: 'আবেদন ও অভিযোগের স্থিতি পরীক্ষা করুন',
      subheading: 'লাইভ স্ট্যাটাস দেখতে আপনার টোকেন বা পিএম কিষাণ আইডি লিখুন।',
      placeholder: 'টোকেন লিখুন (যেমন PMK-98231, AYUSH-44021)',
      trackBtn: 'স্থিতি দেখুন',
      quickTokens: 'নমুনা টোকেন:',
      applicant: 'আবেদনকারী',
      submitted: 'জমা দেওয়ার তারিখ',
      department: 'বিভাগ',
      currentStage: 'বর্তমান পর্যায়',
      timelineHeading: 'বিভাগীয় অগ্রগতির সময়রেখা',
      listenStatus: 'স্থিতি অডিওতে শুনুন',
      readyStatus: 'প্রস্তুত / অনুমোদিত',
      inProgressStatus: 'চলমান রয়েছে'
    },
    assistant: {
      badge: 'ইন্টারেক্টিভ ভয়েস কনসোল',
      heading: 'ভয়েস অ্যাসিস্ট্যান্ট কনসোল',
      subheading: 'যেকোনো ভাষায় কথা বলুন বা টাইপ করুন এবং তাৎক্ষণিক সরকারি তথ্য ও অডিও ব্যাখ্যা পান।',
      listeningState: 'শোনা হচ্ছে... আপনার প্রশ্ন স্পষ্ট করে বলুন।',
      processingState: 'সরকারি প্রকল্প ভাণ্ডারে অনুসন্ধান করা হচ্ছে...',
      idleState: 'শুরু করতে মাইকে ট্যাপ করুন অথবা নিচে একটি প্রশ্নে ক্লিক করুন।',
      tapToSpeak: 'কথা বলতে ট্যাপ করুন',
      stopListening: 'থামুন',
      clear: 'মুছুন',
      inputPlaceholder: 'অথবা আপনার প্রশ্নটি এখানে টাইপ করুন...',
      askBtn: 'জিজ্ঞাসা করুন',
      stepsHeading: 'ধাপে ধাপে নির্দেশিকা:',
      docsHeading: 'প্রয়োজনীয় নথিপত্র:',
      portalLabel: 'অফিসিয়াল পোর্টাল:',
      helplineLabel: 'টোল-ফ্রি হেল্পলাইন:',
      readAloud: 'ভয়েসে শুনুন',
      stopAudio: 'অডিও বন্ধ করুন',
      speedLabel: 'ভয়েস গতি:',
      pitchLabel: 'ভয়েস পিচ:',
      ruralQueriesTitle: 'গুগলে গ্রামীণ নাগরিকদের শীর্ষ প্রশ্ন (জিজ্ঞাসা করতে ক্লিক করুন):'
    },
    faqs: {
      badge: 'সাধারণ প্রশ্নোত্তর',
      heading: 'প্রশ্ন আছে? উত্তর এখানে।',
      subheading: 'ভয়েস সিস্টেম কীভাবে কাজ করে এবং সমর্থিত ভাষা সম্পর্কিত তথ্য।',
      searchPlaceholder: 'প্রশ্ন খুঁজুন...',
      listenAnswer: 'উত্তর শুনুন'
    },
    cta: {
      badge: 'তাৎক্ষণিক নাগরিক সহায়তা',
      heading: 'আপনার সরকারি প্রশ্ন জিজ্ঞাসা করতে প্রস্তুত?',
      subheading: 'লাইনে না দাঁড়িয়ে নিজের ভাষায় কথা বলে সরকারি প্রকল্পের সঠিক তথ্য পান।',
      launchVoiceBtn: 'ভয়েসে প্রশ্ন করুন',
      browseSchemesBtn: 'প্রকল্প তালিকা'
    },
    team: {
      badge: 'প্রজেক্ট ইঞ্জিনিয়ারিং টিম',
      heading: 'আমাদের দলের সাথে পরিচিত হন',
      subheading: 'নাগরিকদের জন্য স্মার্ট ভয়েস-ভিত্তিক সরকারি সেবা তৈরির কাজে নিয়োজিত দল।',
      teamLeadTag: 'টিম লিড',
      teamMemberTag: 'টিম সদস্য',
      registerNoLabel: 'রেজিস্টার নম্বর:',
      focusAreasLabel: 'প্রধান দায়িত্ব:'
    },
    footer: {
      emergencyStrip: 'জাতীয় নাগরিক জরুরি ও টোল-ফ্রি হেল্পলাইন:',
      portalDesc: 'সরকারি প্রকল্প, জনসেবা ও অভিযোগ নিষ্পত্তির জন্য সহজ ভয়েস পোর্টাল।',
      certifiedLabel: 'প্রত্যয়িত ডিজিটাল ইন্ডিয়া উদ্ভাবন প্রোটোটাইপ',
      navigation: 'ন্যাভিগেশন',
      officialPortals: 'অফিসিয়াল পোর্টাল',
      supportedLanguages: 'সমর্থিত ভাষাসমূহ',
      copyright: '© 2026 FlowCODE ভয়েস পোর্টাল। সমস্ত ডেটা অফিসিয়াল উৎস থেকে সংগৃহীত।',
      backToTop: 'উপরে যান'
    },
    modal: {
      aboutScheme: 'প্রকল্প সম্পর্কে',
      eligibility: 'যোগ্যতার মানদণ্ড',
      documents: 'প্রয়োজনীয় নথিপত্র',
      processingTime: 'প্রক্রিয়াকরণের সময়:',
      officialFee: 'অফিসিয়াল ফি:',
      portalBtn: 'অফিসিয়াল পোর্টালে যান',
      askVoiceBtn: 'ভয়েসে জিজ্ঞাসা করুন'
    }
  },
  mr: {
    nav: {
      home: 'मुख्यपृष्ठ',
      assistant: 'व्हॉइस कन्सोल',
      services: 'योजना निर्देशिका',
      status: 'स्थिती ट्रॅकर',
      howItWorks: 'कसे कार्य करते',
      faqs: 'वारंवार विचारले जाणारे प्रश्न',
      team: 'आमची टीम'
    },
    header: {
      portalName: 'FlowCODE',
      portalTagline: 'आवाज-आधारित नागरिक सेवा पोर्टल',
      askVoiceBtn: 'बोलून विचारा',
      accessibility: 'सुलभता',
      highContrast: 'उच्च कॉन्ट्रास्ट',
      soundToggle: 'व्हॉइस ऑडिओ'
    },
    hero: {
      badge: 'अधिकृत डिजिटल नागरिक व्हॉइस पोर्टल',
      titlePrefix: 'आवाज आधारित सरकारी योजना आणि',
      titleHighlight: 'नागरीक सेवा',
      description: 'तुमच्या स्वतःच्या भाषेत सहज बोला. क्लिष्ट फॉर्म न भरता सरकारी योजनांची पात्रता, आवश्यक कागदपत्रे आणि अर्जाची स्थिती त्वरित जाणून घ्या.',
      startVoiceBtn: 'बोलून प्रश्न विचारा',
      browseSchemesBtn: 'ग्रामीण योजना पहा',
      speechReady: 'मायक्रोफोन सज्ज आहे • बोलण्यासाठी क्लिक करा',
      speechListening: 'तुमचा आवाज ऐकला जात आहे...',
      speechProcessing: 'सरकारी योजनांची माहिती शोधत आहे...',
      ruralQueriesHeading: 'ग्रामीण नागरिकांनी गुगलवर सर्वाधिक विचारलेले प्रश्न'
    },
    services: {
      badge: 'लोककल्याण व ग्रामीण निर्देशिका',
      heading: 'सरकारी योजना व नागरिक सेवा',
      subheading: 'राष्ट्रीय आणि राज्य कल्याणकारी पोर्टल्सवरून थेट पडताळणी केलेल्या प्रक्रिया.',
      searchPlaceholder: 'पीएम किसान, मनरेगा, रेशन कार्ड, आवास योजना, आयुष्यमान, पेन्शन शोधा...',
      allTab: 'सर्व सेवा',
      ruralTab: 'कृषी व ग्रामीण',
      healthTab: 'आरोग्य सेवा',
      welfareTab: 'रेशन व अन्न',
      identityTab: 'आधार व ओळख',
      grievanceTab: 'तक्रार व पाणी',
      utilitiesTab: 'वीज व सौरऊर्जा',
      viewDetails: 'तपशील व कागदपत्रे',
      askVoice: 'आवाजात विचारा',
      freeFee: '१००% मोफत',
      documentsCount: 'आवश्यक कागदपत्रे'
    },
    howItWorks: {
      badge: 'सोपी नागरिक प्रक्रिया',
      heading: 'FlowCODE व्हॉइस कसे काम करते',
      subheading: 'तुमच्या भाषेतील बोललेल्या प्रश्नापासून १० सेकंदात अधिकृत योजना उपाय.',
      step1Title: 'मातृभाषेत बोला',
      step1Desc: 'माईकवर टॅप करा आणि मराठी, हिंदी किंवा आपल्या भाषेत नैसर्गिकपणे बोला.',
      step2Title: 'योजना व पात्रता विश्लेषण',
      step2Desc: 'आमचे भाषा इंजिन तुमच्या प्रश्नाचे विश्लेषण करून अधिकृत नियमांची पडताळणी करते.',
      step3Title: 'ऑडिओ व दृश्य मार्गदर्शन',
      step3Desc: 'टप्प्याटप्प्याने सूचना, अधिकृत हेल्पलाइन क्रमांक आणि थेट अर्जाच्या लिंकसह ऑडिओ ऐका.',
      step4Title: 'ट्रॅक व निराकरण',
      step4Desc: 'तुमच्या अर्जाची किंवा तक्रारीची स्थिती थेट विभागीय स्तरावर तपासा.'
    },
    features: {
      badge: 'समावेशक डिजिटल पायाभूत सुविधा',
      heading: 'प्रत्येक नागरिकासाठी तयार केलेले',
      subheading: 'अक्षरज्ञानाची अडचण दूर करून प्रत्येक ग्रामीण व शहरी कुटुंबापर्यंत सरकारी योजना पोहोचवणे.',
      f1Title: 'व्हॉइस-फर्स्ट प्रशासन',
      f1Desc: 'कोणतेही गुंतागुंतीचे मेनू नाही. ग्रामसेवकाप्रमाणे थेट सहजतेने विचारा.',
      f2Title: 'बहुभाषिक बुद्धिमत्ता',
      f2Desc: '१० प्रमुख भारतीय भाषांमध्ये अचूक उच्चार आणि आकलनासह कार्य करते.',
      f3Title: 'सार्वत्रिक सुलभता',
      f3Desc: 'टेक्स्ट-टू-स्पीच, फॉन्ट आकार बदलणे आणि हाय कॉन्ट्रास्ट मोड सुविधा उपलब्ध.',
      f4Title: 'पडताळणी केलेली माहिती',
      f4Desc: 'सरकारी पोर्टल्सशी (PM-Kisan, NHA, UIDAI, NFSA, PMAY) थेट जोडलेले.',
      f5Title: 'रिअल-टाइम ऑडिओ प्रतिसाद',
      f5Desc: 'ज्येष्ठ नागरिकांसाठी गती व आवाज नियंत्रणासह ऑडिओ प्लेबॅक.',
      f6Title: 'नागरिक गोपनीयता व सुरक्षा',
      f6Desc: 'डिव्हाइसवरच सुरक्षित व्हॉइस प्रोसेसिंग, वैयक्तिक डेटा सुरक्षित राहतो.'
    },
    status: {
      badge: 'युनिव्हर्सल सिटिझन ट्रॅकर',
      heading: 'अर्ज व तक्रारीची स्थिती तपासा',
      subheading: 'थेट प्रगती पाहण्यासाठी तुमचा टोकन किंवा पीएम किसान क्रमांक टाका.',
      placeholder: 'टोकन टाका (उदा. PMK-98231, AYUSH-44021)',
      trackBtn: 'स्थिती पहा',
      quickTokens: 'नमुना टोकन्स:',
      applicant: 'अर्जदार',
      submitted: 'सादर तारीख',
      department: 'विभाग',
      currentStage: 'सध्याचा टप्पा',
      timelineHeading: 'विभागीय प्रगती टाइमलाइन',
      listenStatus: 'स्थिती आवाजात ऐका',
      readyStatus: 'तयार / मंजूर',
      inProgressStatus: 'प्रगतीपथावर आहे'
    },
    assistant: {
      badge: 'इंटरॅक्टिव्ह व्हॉइस कन्सोल',
      heading: 'व्हॉइस असिस्टंट कन्सोल',
      subheading: 'कोणत्याही भाषेत बोला किंवा टाइप करा आणि त्वरित सरकारी माहिती व ऑडिओ मार्गदर्शन मिळवा.',
      listeningState: 'ऐकत आहे... तुमचा प्रश्न स्पष्ट बोला.',
      processingState: 'सरकारी माहिती शोधत आहे...',
      idleState: 'सुरू करण्यासाठी माईकवर टॅप करा किंवा खालील प्रश्नावर क्लिक करा.',
      tapToSpeak: 'बोलण्यासाठी टॅप करा',
      stopListening: 'थांबा',
      clear: 'साफ करा',
      inputPlaceholder: 'किंवा तुमचा प्रश्न येथे टाइप करा...',
      askBtn: 'विचारा',
      stepsHeading: 'टप्प्याटप्प्याने सूचना:',
      docsHeading: 'आवश्यक कागदपत्रे:',
      portalLabel: 'अधिकृत पोर्टल:',
      helplineLabel: 'टोल-फ्री हेल्पलाइन:',
      readAloud: 'आवाजात ऐका',
      stopAudio: 'ऑडिओ थांबवा',
      speedLabel: 'व्हॉइस गती:',
      pitchLabel: 'व्हॉइस पिच:',
      ruralQueriesTitle: 'गुगलवरील ग्रामीण नागरिकांचे शीर्ष प्रश्न (विचारण्यासाठी क्लिक करा):'
    },
    faqs: {
      badge: 'वारंवार विचारले जाणारे प्रश्न',
      heading: 'प्रश्न आहेत? उत्तरे येथे आहेत.',
      subheading: 'व्हॉइस सिस्टम कशी कार्य करते आणि समर्थित भाषांबद्दल माहिती.',
      searchPlaceholder: 'प्रश्न शोधा...',
      listenAnswer: 'उत्तर ऐका'
    },
    cta: {
      badge: 'त्वरित नागरिक सुविधा',
      heading: 'तुमचा सरकारी प्रश्न विचारण्यास तयार आहात?',
      subheading: 'रांगेत न थांबता स्वतःच्या भाषेत बोलून सरकारी योजनांची माहिती मिळवा.',
      launchVoiceBtn: 'आवाजात विचारा',
      browseSchemesBtn: 'योजनांची यादी'
    },
    team: {
      badge: 'प्रकल्प अभियांत्रिकी टीम',
      heading: 'आमच्या टीमला भेटा',
      subheading: 'नागरिकांसाठी आधुनिक व्हॉइस-आधारित सरकारी सेवा व्यासपीठ तयार करणारी टीम.',
      teamLeadTag: 'टीम लीड',
      teamMemberTag: 'टीम सदस्य',
      registerNoLabel: 'नोंदणी क्रमांक:',
      focusAreasLabel: 'प्रमुख जबाबदाऱ्या:'
    },
    footer: {
      emergencyStrip: 'राष्ट्रीय नागरिक आपत्कालीन व मोफत हेल्पलाइन:',
      portalDesc: 'सरकारी योजना, सार्वजनिक सेवा आणि तक्रार निवारणासाठी सुलभ व्हॉइस पोर्टल.',
      certifiedLabel: 'प्रमाणित डिजिटल इंडिया इनोव्हेशन प्रोटोटाइप',
      navigation: 'नेव्हिगेशन',
      officialPortals: 'अधिकृत पोर्टल्स',
      supportedLanguages: 'समर्थित भाषा',
      copyright: '© 2026 FlowCODE व्हॉइस पोर्टल. सर्व डेटा अधिकृत सरकारी स्रोतांकडून गोळा केला आहे.',
      backToTop: 'वर जा'
    },
    modal: {
      aboutScheme: 'योजनेबद्दल',
      eligibility: 'पात्रता निकष',
      documents: 'आवश्यक कागदपत्रे',
      processingTime: 'प्रक्रिया वेळ:',
      officialFee: 'अधिकृत शुल्क:',
      portalBtn: 'अधिकृत पोर्टलवर जा',
      askVoiceBtn: 'आवाजात विचारा'
    }
  },
  gu: {
    nav: {
      home: 'મુખ્ય પૃષ્ઠ',
      assistant: 'વૉઇસ કન્સોલ',
      services: 'યોજના ડિરેક્ટરી',
      status: 'સ્થિતિ ટ્રેકર',
      howItWorks: 'કેવી રીતે કાર્ય કરે છે',
      faqs: 'પ્રશ્નોત્તરી',
      team: 'અમારી ટીમ'
    },
    header: {
      portalName: 'FlowCODE',
      portalTagline: 'અવાજ-આધારિત નાગરિક સેવા પોર્ટલ',
      askVoiceBtn: 'બોલીને પૂછો',
      accessibility: 'ઍક્સેસિબિલિટી',
      highContrast: 'હાઇ કોન્ટ્રાસ્ટ',
      soundToggle: 'વૉઇસ ઑડિયો'
    },
    hero: {
      badge: 'સત્તાવાર ડિજિટલ સિટિઝન વૉઇસ પોર્ટલ',
      titlePrefix: 'અવાજ આધારિત સરકારી યોજનાઓ અને',
      titleHighlight: 'નાગરિક સેવાઓ',
      description: 'તમારી પોતાની ભાષામાં સરળતાથી બોલો. ફોર્મ ભર્યા વિના સરકારી યોજનાઓની પાત્રતા, જરૂરી દસ્તાવેજો અને લાઇવ સ્ટેટસ તુરંત જાણો.',
      startVoiceBtn: 'બોલીને પ્રશ્ન પૂછો',
      browseSchemesBtn: 'ગ્રામીણ યોજનાઓ',
      speechReady: 'માઇક્રોફોન તૈયાર છે • બોલવા માટે ક્લિક કરો',
      speechListening: 'તમારો અવાજ સાંભળી રહ્યો છે...',
      speechProcessing: 'સરકારી માહિતી શોધી રહ્યું છે...',
      ruralQueriesHeading: 'ગ્રામીણ લોકો દ્વારા ગૂગલ પર સૌથી વધુ પૂછાતા પ્રશ્નો'
    },
    services: {
      badge: 'જનકલ્યાણ અને ગ્રામીણ ડિરેક્ટરી',
      heading: 'સરકારી યોજનાઓ અને નાગરિક સેવાઓ',
      subheading: 'રાષ્ટ્રીય અને રાજ્ય કલ્યાણકારી પોર્ટલ પરથી સીધી ચકાસાયેલ માહિતી.',
      searchPlaceholder: 'પીએમ કિસાન, મનરેગા, રેશન કાર્ડ, આવાસ, આયુષ્માન, પેન્શન શોધો...',
      allTab: 'તમામ સેવાઓ',
      ruralTab: 'ખેતી અને ગ્રામીણ',
      healthTab: 'આરોગ્ય સેવા',
      welfareTab: 'રેશન અને કલ્યાણ',
      identityTab: 'આધાર અને ઓળખ',
      grievanceTab: 'ફરિયાદ અને પાણી',
      utilitiesTab: 'વીજળી અને સોલાર',
      viewDetails: 'વિગતો અને દસ્તાવેજો',
      askVoice: 'અવાજથી પૂછો',
      freeFee: '૧૦૦% મફત',
      documentsCount: 'જરૂરી દસ્તાવેજો'
    },
    howItWorks: {
      badge: 'સરળ નાગરિક પ્રક્રિયા',
      heading: 'FlowCODE વૉઇસ કેવી રીતે કામ કરે છે',
      subheading: 'તમારી ભાષામાં પૂછેલા પ્રશ્નથી ૧૦ સેકન્ડમાં સત્તાવાર યોજનાનું નિરાકરણ.',
      step1Title: 'તમારી ભાષામાં બોલો',
      step1Desc: 'માઈક પર ટેપ કરો અને ગુજરાતી, હિન્દી અથવા તમારી ભાષામાં સહજતાથી બોલો.',
      step2Title: 'યોજના અને પાત્રતા વિશ્લેષણ',
      step2Desc: 'અમારું એન્જિન તમારા પ્રશ્નનું વિશ્લેષણ કરીને સત્તાવાર નિયમો ચકાસે છે.',
      step3Title: 'ઑડિયો અને દ્રશ્ય માર્ગદર્શન',
      step3Desc: 'પગલાંઓ, હેલ્પલાઇન નંબર અને લિંક સાથે સ્પષ્ટ અવાજમાં માર્ગદર્શન સાંભળો.',
      step4Title: 'ટ્રેકિંગ અને નિરાકરણ',
      step4Desc: 'તમારી અરજી અથવા ફરિયાદની સ્થિતિ લાઇવ ટ્રેક કરો.'
    },
    features: {
      badge: 'સર્વસમાવેશક ડિજિટલ માળખું',
      heading: 'દરેક નાગરિક માટે નિર્મિત',
      subheading: 'અક્ષરજ્ઞાનની અડચણ દૂર કરીને દરેક ગ્રામીણ અને શહેરી પરિવાર સુધી સરકારી લાભો પહોંચાડવા.',
      f1Title: 'વૉઇસ-પ્રથમ વહીવટ',
      f1Desc: 'કોઈ મુશ્કેલ મેનુ નથી. તલાટી અથવા સરપંચ સાથે વાત કરતા હોય તેમ બોલો.',
      f2Title: 'બહુભાષી બુદ્ધિમત્તા',
      f2Desc: '૧૦ ભારતીય પ્રાદેશિક ભાષાઓમાં સચોટ ઉચ્ચારણ સાથે કાર્ય કરે છે.',
      f3Title: 'સાર્વત્રિક સુલભતા',
      f3Desc: 'ટેક્સ્ટ-ટુ-સ્પીચ, ફોન્ટ સાઇઝ બદલવા અને હાઇ કોન્ટ્રાસ્ટ મોડ ઉપલબ્ધ.',
      f4Title: 'ચકાસાયેલ સત્તાવાર માહિતી',
      f4Desc: 'સરકારી પોર્ટલ (PM-Kisan, NHA, UIDAI, NFSA, PMAY) સાથે સીધું જોડાયેલ.',
      f5Title: 'રીઅલ-ટાઇમ ઑડિયો પ્રતિસાદ',
      f5Desc: 'વડીલો માટે સ્પીડ અને અવાજ નિયંત્રણ સાથે ઑડિયો પ્લેબેક.',
      f6Title: 'નાગરિક સુરક્ષા અને ગોપનીયતા',
      f6Desc: 'ડિવાઇસ પર જ સુરક્ષિત વૉઇસ પ્રોસેસિંગ, કોઈ ડેટા ચોરી થતો નથી.'
    },
    status: {
      badge: 'સિટિઝન સ્ટેટસ ટ્રેકર',
      heading: 'અરજી અને ફરિયાદની સ્થિતિ તપાસો',
      subheading: 'લાઇવ સ્થિતિ જોવા માટે તમારો ટોકન અથવા પીએમ કિસાન નંબર દાખલ કરો.',
      placeholder: 'ટોકન દાખલ કરો (દા.ત. PMK-98231, AYUSH-44021)',
      trackBtn: 'સ્થિતિ જુઓ',
      quickTokens: 'નમૂના ટોકન:',
      applicant: 'અરજદાર',
      submitted: 'સબમિટ તારીખ',
      department: 'વિભાગ',
      currentStage: 'વર્તમાન તબક્કો',
      timelineHeading: 'વિભાગીય પ્રગતિ ટાઇમલાઇન',
      listenStatus: 'સ્થિતિ અવાજમાં સાંભળો',
      readyStatus: 'તૈયાર / મંજૂર',
      inProgressStatus: 'પ્રગતિમાં છે'
    },
    assistant: {
      badge: 'ઇન્ટરેક્ટિવ વૉઇસ કન્સોલ',
      heading: 'વૉઇસ આસિસ્ટન્ટ કન્સોલ',
      subheading: 'કોઈપણ ભાષામાં બોલો અથવા ટાઈપ કરો અને સરકારી માહિતી અને અવાજ માર્ગદર્શન મેળવો.',
      listeningState: 'સાંભળી રહ્યું છે... તમારો પ્રશ્ન સ્પષ્ટ બોલો.',
      processingState: 'સરકારી માહિતી શોધી રહ્યું છે...',
      idleState: 'શરૂ કરવા માટે માઇક પર ટેપ કરો અથવા નીચે પ્રશ્ન પસંદ કરો.',
      tapToSpeak: 'બોલવા માટે ટેપ કરો',
      stopListening: 'રોકો',
      clear: 'સાફ કરો',
      inputPlaceholder: 'અથવા તમારો પ્રશ્ન અહીં ટાઈપ કરો...',
      askBtn: 'પૂછો',
      stepsHeading: 'પગલાંઓ:',
      docsHeading: 'જરૂરી દસ્તાવેજો:',
      portalLabel: 'સત્તાવાર પોર્ટલ:',
      helplineLabel: 'ટોલ-ફ્રી હેલ્પલાઇન:',
      readAloud: 'અવાજમાં સાંભળો',
      stopAudio: 'ઑડિયો બંધ કરો',
      speedLabel: 'વૉઇસ ઝડપ:',
      pitchLabel: 'વૉઇસ પીચ:',
      ruralQueriesTitle: 'ગૂગલ પર ગ્રામીણ લોકોના પ્રમુખ પ્રશ્નો (પૂછવા માટે ક્લિક કરો):'
    },
    faqs: {
      badge: 'વારંવાર પૂછાતા પ્રશ્નો',
      heading: 'પ્રશ્નો છે? જવાબો અહીં છે.',
      subheading: 'વૉઇસ સિસ્ટમ કેવી રીતે કામ કરે છે અને ઉપલબ્ધ ભાષાઓ.',
      searchPlaceholder: 'પ્રશ્નો શોધો...',
      listenAnswer: 'જવાબ સાંભળો'
    },
    cta: {
      badge: 'ત્વરિત નાગરિક સુવિધા',
      heading: 'તમારો સરકારી પ્રશ્ન પૂછવા તૈયાર છો?',
      subheading: 'લાઇનમાં ઊભા રહ્યા વિના પોતાની ભાષામાં બોલીને યોજનાઓની માહિતી મેળવો.',
      launchVoiceBtn: 'અવાજમાં પૂછો',
      browseSchemesBtn: 'યોજનાઓની યાદી'
    },
    team: {
      badge: 'પ્રોજેક્ટ એન્જિનિયરિંગ ટીમ',
      heading: 'અમારી ટીમને મળો',
      subheading: 'નાગરિકો માટે આધુનિક વૉઇસ-આધારિત સરકારી સેવા પ્લેટફોર્મ બનાવનાર ટીમ.',
      teamLeadTag: 'ટીમ લીડ',
      teamMemberTag: 'ટીમ સભ્ય',
      registerNoLabel: 'રજીસ્ટર નંબર:',
      focusAreasLabel: 'મુખ્ય કાર્યો:'
    },
    footer: {
      emergencyStrip: 'રાષ્ટ્રીય કટોકટી અને ટોલ-ફ્રી હેલ્પલાઇન:',
      portalDesc: 'સરકારી યોજનાઓ, જાહેર સેવાઓ અને ફરિયાદ નિવારણ માટેનું વૉઇસ પોર્ટલ.',
      certifiedLabel: 'પ્રમાણિત ડિજિટલ ઇન્ડિયા ઇનોવેશન પ્રોટોટાઇપ',
      navigation: 'નેવિગેશન',
      officialPortals: 'સત્તાવાર પોર્ટલ',
      supportedLanguages: 'સપોર્ટેડ ભાષાઓ',
      copyright: '© 2026 FlowCODE વૉઇસ પોર્ટલ. તમામ ડેટા સત્તાવાર સ્ત્રોતોમાંથી એકત્રિત.',
      backToTop: 'ઉપર જાઓ'
    },
    modal: {
      aboutScheme: 'યોજના વિશે',
      eligibility: 'પાત્રતા માપદંડ',
      documents: 'જરૂરી દસ્તાવેજો',
      processingTime: 'પ્રક્રિયા સમય:',
      officialFee: 'સત્તાવાર ફી:',
      portalBtn: 'સત્તાવાર પોર્ટલ પર જાઓ',
      askVoiceBtn: 'અવાજમાં પૂછો'
    }
  },
  pa: {
    nav: {
      home: 'ਮੁੱਖ ਪੰਨਾ',
      assistant: 'ਆਵਾਜ਼ ਸਹਾਇਕ',
      services: 'ਸਰਕਾਰੀ ਸਕੀਮਾਂ',
      status: 'ਸਥਿਤੀ ਟ੍ਰੈਕਰ',
      howItWorks: 'ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ',
      faqs: 'ਸਵਾਲ-ਜਵਾਬ',
      team: 'ਸਾਡੀ ਟੀਮ'
    },
    header: {
      portalName: 'FlowCODE',
      portalTagline: 'ਆਵਾਜ਼-ਅਧਾਰਿਤ ਨਾਗਰਿਕ ਸੇਵਾ ਪੋਰਟਲ',
      askVoiceBtn: 'ਬੋਲ ਕੇ ਪੁੱਛੋ',
      accessibility: 'ਪਹੁੰਚਯੋਗਤਾ',
      highContrast: 'ਹਾਈ ਕੰਟ੍ਰਾਸਟ',
      soundToggle: 'ਆਵਾਜ਼ ਆਡੀਓ'
    },
    hero: {
      badge: 'ਅਧਿਕਾਰਤ ਡਿਜੀਟਲ ਸਿਟੀਜ਼ਨ ਵੌਇਸ ਪੋਰਟਲ',
      titlePrefix: 'ਆਵਾਜ਼-ਅਧਾਰਿਤ ਸਰਕਾਰੀ ਸਕੀਮਾਂ ਅਤੇ',
      titleHighlight: 'ਨਾਗਰਿਕ ਸੇਵਾਵਾਂ',
      description: 'ਆਪਣੀ ਮਾਂ ਬੋਲੀ ਵਿੱਚ ਸਹਿਜੇ ਹੀ ਬੋਲੋ। ਬਿਨਾਂ ਮੁਸ਼ਕਲ ਫਾਰਮ ਭਰੇ ਸਰਕਾਰੀ ਸਕੀਮਾਂ ਦੀ ਯੋਗਤਾ, ਜ਼ਰੂਰੀ ਦਸਤਾਵੇਜ਼ ਅਤੇ ਅਰਜ਼ੀ ਦੀ ਸਥਿਤੀ ਤੁਰੰਤ ਜਾਣੋ।',
      startVoiceBtn: 'ਬੋਲ ਕੇ ਸਵਾਲ ਪੁੱਛੋ',
      browseSchemesBtn: 'ਪੇਂਡੂ ਸਕੀਮਾਂ ਦੇਖੋ',
      speechReady: 'ਮਾਈਕ੍ਰੋਫੋਨ ਤਿਆਰ ਹੈ • ਬੋਲਣ ਲਈ ਕਲਿੱਕ ਕਰੋ',
      speechListening: 'ਤੁਹਾਡੀ ਆਵਾਜ਼ ਸੁਣੀ ਜਾ ਰਹੀ ਹੈ...',
      speechProcessing: 'ਸਰਕਾਰੀ ਸਕੀਮਾਂ ਵਿੱਚ ਖੋਜ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ...',
      ruralQueriesHeading: 'ਪੇਂਡੂ ਨਾਗਰਿਕਾਂ ਵੱਲੋਂ ਗੂਗਲ ਤੇ ਸਭ ਤੋਂ ਵੱਧ ਪੁੱਛੇ ਗਏ ਸਵਾਲ'
    },
    services: {
      badge: 'ਲੋਕ ਭਲਾਈ ਅਤੇ ਪੇਂਡੂ ਡਾਇਰੈਕਟਰੀ',
      heading: 'ਸਰਕਾਰੀ ਸਕੀਮਾਂ ਅਤੇ ਨਾਗਰਿਕ ਸੇਵਾਵਾਂ',
      subheading: 'ਰਾਸ਼ਟਰੀ ਅਤੇ ਰਾਜ ਭਲਾਈ ਪੋਰਟਲਾਂ ਤੋਂ ਸਿੱਧੇ ਤੌਰ ਤੇ ਪ੍ਰਮਾਣਿਤ ਜਾਣਕਾਰੀ।',
      searchPlaceholder: 'ਪੀਐਮ ਕਿਸਾਨ, ਮਨਰੇਗਾ, ਰਾਸ਼ਨ ਕਾਰਡ, ਆਵਾਸ ਯੋਜਨਾ, ਆਯੁਸ਼ਮਾਨ, ਪੈਨਸ਼ਨ ਲੱਭੋ...',
      allTab: 'ਸਾਰੀਆਂ ਸੇਵਾਵਾਂ',
      ruralTab: 'ਖੇਤੀਬਾੜੀ ਅਤੇ ਪੇਂਡੂ',
      healthTab: 'ਸਿਹਤ ਸੇਵਾਵਾਂ',
      welfareTab: 'ਰਾਸ਼ਨ ਅਤੇ ਭਲਾਈ',
      identityTab: 'ਆਧਾਰ ਅਤੇ ਪਛਾਣ',
      grievanceTab: 'ਸ਼ਿਕਾਇਤਾਂ ਅਤੇ ਪਾਣੀ',
      utilitiesTab: 'ਬਿਜਲੀ ਅਤੇ ਸੋਲਰ',
      viewDetails: 'ਵੇਰਵੇ ਅਤੇ ਦਸਤਾਵੇਜ਼',
      askVoice: 'ਆਵਾਜ਼ ਨਾਲ ਪੁੱਛੋ',
      freeFee: '੧੦੦% ਮੁਫ਼ਤ',
      documentsCount: 'ਜ਼ਰੂਰੀ ਦਸਤਾਵੇਜ਼'
    },
    howItWorks: {
      badge: 'ਸਰਲ ਨਾਗਰਿਕ ਪ੍ਰਕਿਰਿਆ',
      heading: 'FlowCODE ਵੌਇਸ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ',
      subheading: 'ਤੁਹਾਡੀ ਬੋਲੀ ਵਿੱਚ ਪੁੱਛੇ ਗਏ ਸਵਾਲ ਤੋਂ ੧੦ ਸਕਿੰਟਾਂ ਵਿੱਚ ਅਧਿਕਾਰਤ ਸਕੀਮ ਦਾ ਹੱਲ।',
      step1Title: 'ਆਪਣੀ ਬੋਲੀ ਵਿੱਚ ਬੋਲੋ',
      step1Desc: 'ਮਾਈਕ ਤੇ ਟੈਪ ਕਰੋ ਅਤੇ ਪੰਜਾਬੀ, ਹਿੰਦੀ ਜਾਂ ਆਪਣੀ ਬੋਲੀ ਵਿੱਚ ਸਹਿਜਤਾ ਨਾਲ ਬੋਲੋ।',
      step2Title: 'ਸਕੀਮ ਅਤੇ ਯੋਗਤਾ ਦੀ ਜਾਂਚ',
      step2Desc: 'ਸਾਡਾ ਸਿਸਟਮ ਤੁਹਾਡੇ ਸਵਾਲ ਦੀ ਜਾਂਚ ਕਰਕੇ ਸਰਕਾਰੀ ਨਿਯਮਾਂ ਅਨੁਸਾਰ ਸਹੀ ਸਕੀਮ ਦੱਸਦਾ ਹੈ।',
      step3Title: 'ਆਡੀਓ ਅਤੇ ਵਿਜ਼ੂਅਲ ਗਾਈਡ',
      step3Desc: 'ਕਦਮ-ਦਰ-ਕਦਮ ਨਿਰਦੇਸ਼, ਹੈਲਪਲਾਈਨ ਨੰਬਰ ਅਤੇ ਲਿੰਕ ਦੇ ਨਾਲ ਸਪਸ਼ਟ ਆਵਾਜ਼ ਸੁਣੋ।',
      step4Title: 'ਟ੍ਰੈਕਿੰਗ ਅਤੇ ਹੱਲ',
      step4Desc: 'ਆਪਣੀ ਅਰਜ਼ੀ ਜਾਂ ਸ਼ਿਕਾਇਤ ਦੀ ਸਥਿਤੀ ਲਾਈਵ ਟ੍ਰੈਕ ਕਰੋ।'
    },
    features: {
      badge: 'ਸਭ ਲਈ ਡਿਜੀਟਲ ਪਬਲਿਕ ਇਨਫਰਾਸਟ੍ਰਕਚਰ',
      heading: 'ਹਰ ਨਾਗਰਿਕ ਲਈ ਤਿਆਰ ਕੀਤਾ ਗਿਆ',
      subheading: 'ਪੜ੍ਹਨ-ਲਿਖਣ ਦੀ ਰੁਕਾਵਟ ਦੂਰ ਕਰਕੇ ਹਰ ਪੇਂਡੂ ਅਤੇ ਸ਼ਹਿਰੀ ਪਰਿਵਾਰ ਤੱਕ ਸਰਕਾਰੀ ਲਾਭ ਪਹੁੰਚਾਉਣਾ।',
      f1Title: 'ਆਵਾਜ਼-ਪਹਿਲ ਪ੍ਰਸ਼ਾਸਨ',
      f1Desc: 'ਕੋਈ ਉਲਝਣ ਵਾਲਾ ਮੀਨੂ ਨਹੀਂ। ਪੰਚਾਇਤ ਅਧਿਕਾਰੀ ਵਾਂਗ ਸਿੱਧਾ ਆਸਾਨੀ ਨਾਲ ਗੱਲ ਕਰੋ।',
      f2Title: 'ਬਹੁ-ਭਾਸ਼ਾਈ ਬੁੱਧੀ',
      f2Desc: '੧੦ ਭਾਰਤੀ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਸਹੀ ਉਚਾਰਨ ਨਾਲ ਕੰਮ ਕਰਦਾ ਹੈ।',
      f3Title: 'ਸਰਵ ਵਿਆਪਕ ਪਹੁੰਚ',
      f3Desc: 'ਟੈਕਸਟ-ਟੂ-ਸਪੀਚ, ਫੌਂਟ ਸਾਈਜ਼ ਬਦਲਣ ਅਤੇ ਹਾਈ ਕੰਟ੍ਰਾਸਟ ਮੋਡ ਉਪਲਬਧ।',
      f4Title: 'ਪ੍ਰਮਾਣਿਤ ਸਰਕਾਰੀ ਜਾਣਕਾਰੀ',
      f4Desc: 'ਸਰਕਾਰੀ ਪੋਰਟਲਾਂ (PM-Kisan, NHA, UIDAI, NFSA, PMAY) ਨਾਲ ਸਿੱਧਾ ਜੁੜਿਆ ਹੋਇਆ।',
      f5Title: 'ਤੁਰੰਤ ਆਡੀਓ ਫੀਡਬੈਕ',
      f5Desc: 'ਬਜ਼ੁਰਗਾਂ ਲਈ ਆਡੀਓ ਸਪੀਡ ਅਤੇ ਆਵਾਜ਼ ਕੰਟਰੋਲ ਦੀ ਸੁਵਿਧਾ।',
      f6Title: 'ਨਾਗਰਿਕ ਸੁਰੱਖਿਆ ਅਤੇ ਨਿੱਜਤਾ',
      f6Desc: 'ਡਿਵਾਈਸ ਤੇ ਹੀ ਸੁਰੱਖਿਅਤ ਵੌਇਸ ਪ੍ਰੋਸੈਸਿੰਗ, ਕੋਈ ਡਾਟਾ ਚੋਰੀ ਨਹੀਂ ਹੁੰਦਾ।'
    },
    status: {
      badge: 'ਸਿਟੀਜ਼ਨ ਸਟੇਟਸ ਟ੍ਰੈਕਰ',
      heading: 'ਅਰਜ਼ੀ ਅਤੇ ਸ਼ਿਕਾਇਤ ਦੀ ਸਥਿਤੀ ਜਾਣੋ',
      subheading: 'ਲਾਈਵ ਸਥਿਤੀ ਦੇਖਣ ਲਈ ਆਪਣਾ ਟੋਕਨ ਜਾਂ ਪੀਐਮ ਕਿਸਾਨ ਨੰਬਰ ਦਰਜ ਕਰੋ।',
      placeholder: 'ਟੋਕਨ ਦਰਜ ਕਰੋ (ਜਿਵੇਂ PMK-98231, AYUSH-44021)',
      trackBtn: 'ਸਥਿਤੀ ਦੇਖੋ',
      quickTokens: 'ਨਮੂਨਾ ਟੋਕਨ:',
      applicant: 'ਬਿਨੈਕਾਰ',
      submitted: 'ਜਮ੍ਹਾਂ ਕਰਨ ਦੀ ਮਿਤੀ',
      department: 'ਵਿਭਾਗ',
      currentStage: 'ਮੌਜੂਦਾ ਪੜਾਅ',
      timelineHeading: 'ਵਿਭਾਗੀ ਤਰੱਕੀ ਦੀ ਸਮਾਂ-ਰੇਖਾ',
      listenStatus: 'ਸਥਿਤੀ ਆਵਾਜ਼ ਵਿੱਚ ਸੁਣੋ',
      readyStatus: 'ਤਿਆਰ / ਮਨਜ਼ੂਰ',
      inProgressStatus: 'ਜਾਰੀ ਹੈ'
    },
    assistant: {
      badge: 'ਇੰਟਰਐਕਟਿਵ ਵੌਇਸ ਕੰਸੋਲ',
      heading: 'ਵੌਇਸ ਅਸਿਸਟੈਂਟ ਕੰਸੋਲ',
      subheading: 'ਕਿਸੇ ਵੀ ਭਾਸ਼ਾ ਵਿੱਚ ਬੋਲੋ ਜਾਂ ਟਾਈਪ ਕਰੋ ਅਤੇ ਤੁਰੰਤ ਸਰਕਾਰੀ ਜਾਣਕਾਰੀ ਅਤੇ ਆਵਾਜ਼ ਸੁਣੋ।',
      listeningState: 'ਸੁਣ ਰਿਹਾ ਹੈ... ਆਪਣਾ ਸਵਾਲ ਸਪਸ਼ਟ ਬੋਲੋ।',
      processingState: 'ਸਰਕਾਰੀ ਜਾਣਕਾਰੀ ਲੱਭੀ ਜਾ ਰਹੀ ਹੈ...',
      idleState: 'ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਮਾਈਕ ਤੇ ਟੈਪ ਕਰੋ ਜਾਂ ਹੇਠਾਂ ਦਿੱਤੇ ਸਵਾਲ ਤੇ ਕਲਿੱਕ ਕਰੋ।',
      tapToSpeak: 'ਬੋਲਣ ਲਈ ਟੈਪ ਕਰੋ',
      stopListening: 'ਰੋਕੋ',
      clear: 'ਸਾਫ਼ ਕਰੋ',
      inputPlaceholder: 'ਜਾਂ ਆਪਣਾ ਸਵਾਲ ਇੱਥੇ ਟਾਈਪ ਕਰੋ...',
      askBtn: 'ਪੁੱਛੋ',
      stepsHeading: 'ਕਦਮ-ਦਰ-ਕਦਮ ਨਿਰਦੇਸ਼:',
      docsHeading: 'ਜ਼ਰੂਰੀ ਦਸਤਾਵੇਜ਼:',
      portalLabel: 'ਅਧਿਕਾਰਤ ਪੋਰਟਲ:',
      helplineLabel: 'ਟੋਲ-ਫ੍ਰੀ ਹੈਲਪਲਾਈਨ:',
      readAloud: 'ਆਵਾਜ਼ ਵਿੱਚ ਸੁਣੋ',
      stopAudio: 'ਆਡੀਓ ਰੋਕੋ',
      speedLabel: 'ਆਵਾਜ਼ ਦੀ ਗਤੀ:',
      pitchLabel: 'ਆਵਾਜ਼ ਦੀ ਪਿੱਚ:',
      ruralQueriesTitle: 'ਗੂਗਲ ਤੇ ਪੇਂਡੂ ਨਾਗਰਿਕਾਂ ਦੇ ਪ੍ਰਮੁੱਖ ਸਵਾਲ (ਪੁੱਛਣ ਲਈ ਕਲਿੱਕ ਕਰੋ):'
    },
    faqs: {
      badge: 'ਅਕਸਰ ਪੁੱਛੇ ਜਾਂਦੇ ਸਵਾਲ',
      heading: 'ਕੋਈ ਸਵਾਲ ਹਨ? ਜਵਾਬ ਇੱਥੇ ਹਨ।',
      subheading: 'ਵੌਇਸ ਸਿਸਟਮ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ ਅਤੇ ਉਪਲਬਧ ਭਾਸ਼ਾਵਾਂ।',
      searchPlaceholder: 'ਸਵਾਲ ਲੱਭੋ...',
      listenAnswer: 'ਜਵਾਬ ਸੁਣੋ'
    },
    cta: {
      badge: 'ਤੁਰੰਤ ਨਾਗਰਿਕ ਸਹੂਲਤ',
      heading: 'ਆਪਣਾ ਸਰਕਾਰੀ ਸਵਾਲ ਪੁੱਛਣ ਲਈ ਤਿਆਰ ਹੋ?',
      subheading: 'ਲਾਈਨਾਂ ਵਿੱਚ ਖੜ੍ਹੇ ਹੋਏ ਬਿਨਾਂ ਆਪਣੀ ਬੋਲੀ ਵਿੱਚ ਗੱਲ ਕਰਕੇ ਸਰਕਾਰੀ ਸਕੀਮਾਂ ਦੀ ਜਾਣਕਾਰੀ ਲਓ।',
      launchVoiceBtn: 'ਆਵਾਜ਼ ਵਿੱਚ ਪੁੱਛੋ',
      browseSchemesBtn: 'ਸਕੀਮਾਂ ਦੀ ਸੂਚੀ'
    },
    team: {
      badge: 'ਪ੍ਰੋਜੈਕਟ ਇੰਜੀਨੀਅਰਿੰਗ ਟੀਮ',
      heading: 'ਸਾਡੀ ਟੀਮ ਨੂੰ ਮਿਲੋ',
      subheading: 'ਨਾਗਰਿਕਾਂ ਲਈ ਆਧੁਨਿਕ ਆਵਾਜ਼-ਅਧਾਰਿਤ ਸਰਕਾਰੀ ਸੇਵਾ ਪਲੇਟਫਾਰਮ ਬਣਾਉਣ ਵਾਲੀ ਟੀਮ।',
      teamLeadTag: 'ਟੀਮ ਲੀਡ',
      teamMemberTag: 'ਟੀਮ ਮੈਂਬਰ',
      registerNoLabel: 'ਰਜਿਸਟਰ ਨੰਬਰ:',
      focusAreasLabel: 'ਮੁੱਖ ਜ਼ਿੰਮੇਵਾਰੀਆਂ:'
    },
    footer: {
      emergencyStrip: 'ਰਾਸ਼ਟਰੀ ਐਮਰਜੈਂਸੀ ਅਤੇ ਟੋਲ-ਫ੍ਰੀ ਹੈਲਪਲਾਈਨ:',
      portalDesc: 'ਸਰਕਾਰੀ ਸਕੀਮਾਂ, ਲੋਕ ਸੇਵਾਵਾਂ ਅਤੇ ਸ਼ਿਕਾਇਤ ਨਿਵਾਰਨ ਲਈ ਆਸਾਨ ਵੌਇਸ ਪੋਰਟਲ।',
      certifiedLabel: 'ਪ੍ਰਮਾਣਿਤ ਡਿਜੀਟਲ ਇੰਡੀਆ ਇਨੋਵੇਸ਼ਨ ਪ੍ਰੋਟੋਟਾਈਪ',
      navigation: 'ਨੇਵੀਗੇਸ਼ਨ',
      officialPortals: 'ਅਧਿਕਾਰਤ ਪੋਰਟਲ',
      supportedLanguages: 'ਸਮਰਥਿਤ ਭਾਸ਼ਾਵਾਂ',
      copyright: '© 2026 FlowCODE ਵੌਇਸ ਪੋਰਟਲ। ਸਾਰਾ ਡਾਟਾ ਅਧਿਕਾਰਤ ਸਰੋਤਾਂ ਤੋਂ ਲਿਆ ਗਿਆ ਹੈ।',
      backToTop: 'ਉੱਪਰ ਜਾਓ'
    },
    modal: {
      aboutScheme: 'ਸਕੀਮ ਬਾਰੇ',
      eligibility: 'ਯੋਗਤਾ ਮਾਪਦੰਡ',
      documents: 'ਜ਼ਰੂਰੀ ਦਸਤਾਵੇਜ਼',
      processingTime: 'ਪ੍ਰੋਸੈਸਿੰਗ ਸਮਾਂ:',
      officialFee: 'ਸਰਕਾਰੀ ਫੀਸ:',
      portalBtn: 'ਅਧਿਕਾਰਤ ਪੋਰਟਲ ਤੇ ਜਾਓ',
      askVoiceBtn: 'ਆਵਾਜ਼ ਵਿੱਚ ਪੁੱਛੋ'
    }
  }
};
