import { useState, useEffect, useCallback, useRef } from 'react';

// Phonetic and terminology preprocessing for South Indian and Indian languages
function formatTextForSpeech(text: string, langCode: string): string {
  let cleaned = text
    .replace(/[*#_`>]/g, ' ')
    .replace(/✓/g, ' ')
    .replace(/•/g, ' ')
    .replace(/---/g, ' ')
    .replace(/https?:\/\/[^\s)]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const code = langCode.split('-')[0].toLowerCase();

  if (code === 'ta') {
    // Tamil pronunciation and terminology enhancements
    cleaned = cleaned
      .replace(/₹\s*([0-9,]+)\s*லட்சம்/g, '$1 லட்சம் ரூபாய்')
      .replace(/₹\s*([0-9,]+)\s*கோடி/g, '$1 கோடி ரூபாய்')
      .replace(/₹\s*([0-9,]+)/g, '$1 ரூபாய் ')
      .replace(/₹/g, ' ரூபாய் ')
      .replace(/\be-KYC\b/gi, 'இ-கேஒய்சி சரிபார்ப்பு')
      .replace(/\bKYC\b/gi, 'கேஒய்சி')
      .replace(/\bDBT\b/gi, 'நேரடி வங்கி கணக்கு பரிமாற்றம்')
      .replace(/\bOTP\b/gi, 'ஓடிபி ஒருமுறை கடவுச்சொல்')
      .replace(/\bCSC\b/gi, 'இ-சேவை மையம்')
      .replace(/\bVAO\b/gi, 'கிராம நிர்வாக அலுவலர்')
      .replace(/\bBDO\b/gi, 'வட்டார வளர்ச்சி அலுவலர்')
      .replace(/\bRTO\b/gi, 'வட்டார போக்குவரத்து அலுவலகம்')
      .replace(/\bLLR\b/gi, 'பழகுநர் உரிமம் எல்எல்ஆர்')
      .replace(/\bDL\b/gi, 'ஓட்டுநர் உரிமம்')
      .replace(/\bEPIC\b/gi, 'வாக்காளர் அடையாள அட்டை')
      .replace(/\bPM-KISAN\b/gi, 'பிரதமர் கிசான் திட்டம்')
      .replace(/\bPM-JAY\b/gi, 'ஆயுஷ்மான் பாரத் மருத்துவ காப்பீடு')
      .replace(/\bMGNREGA\b/gi, 'நூறு நாள் வேலை திட்டம்')
      .replace(/\bPMAY-G\b/gi, 'பிரதமர் ஆவாஸ் யோஜனா கிராமின் வீடு கட்டும் திட்டம்')
      .replace(/\bNFSA\b/gi, 'தேசிய உணவு பாதுகாப்பு திட்டம்')
      .replace(/\bUIDAI\b/gi, 'இந்திய தனித்துவ அடையாள ஆணையம் ஆதார்')
      .replace(/\bKCC\b/gi, 'விவசாயி கிசான் கடன் அட்டை');
  } else if (code === 'te') {
    // Telugu pronunciation enhancements
    cleaned = cleaned
      .replace(/₹\s*([0-9,]+)\s*లక్షలు/g, '$1 లక్షల రూపాయలు')
      .replace(/₹\s*([0-9,]+)\s*కోట్లు/g, '$1 కోట్ల రూపాయలు')
      .replace(/₹\s*([0-9,]+)/g, '$1 రూపాయలు ')
      .replace(/₹/g, ' రూపాయలు ')
      .replace(/\be-KYC\b/gi, 'ఈ-కేవైసీ ధృవీకరణ')
      .replace(/\bKYC\b/gi, 'కేవైసీ')
      .replace(/\bOTP\b/gi, 'ఓటీపీ రహస్య సంఖ్య')
      .replace(/\bDBT\b/gi, 'నేరుగా బ్యాంకు బదిలీ')
      .replace(/\bCSC\b/gi, 'మీసేవా కేంద్రం')
      .replace(/\bRTO\b/gi, 'రవాణా శాఖ కార్యాలయం')
      .replace(/\bLLR\b/gi, 'ఎల్ఎల్ఆర్ లెర్నర్ లైసెన్స్');
  } else if (code === 'ml') {
    // Malayalam pronunciation enhancements
    cleaned = cleaned
      .replace(/₹\s*([0-9,]+)\s*ലക്ഷം/g, '$1 ലക്ഷം രൂപ')
      .replace(/₹\s*([0-9,]+)\s*കോടി/g, '$1 കോടി രൂപ')
      .replace(/₹\s*([0-9,]+)/g, '$1 രൂപ ')
      .replace(/₹/g, ' രൂപ ')
      .replace(/\be-KYC\b/gi, 'ഇ-കെവൈസി പരിശോധന')
      .replace(/\bKYC\b/gi, 'കെവൈസി')
      .replace(/\bOTP\b/gi, 'ഒടിപി രഹസ്യ നമ്പർ')
      .replace(/\bDBT\b/gi, 'ബാങ്ക് അക്കൗണ്ട് നേരിട്ടുള്ള സഹായം')
      .replace(/\bCSC\b/gi, 'അക്ഷയ കേന്ദ്രം');
  } else if (code === 'kn') {
    // Kannada pronunciation enhancements
    cleaned = cleaned
      .replace(/₹\s*([0-9,]+)\s*ಲಕ್ಷ/g, '$1 ಲಕ್ಷ ರೂಪಾಯಿ')
      .replace(/₹\s*([0-9,]+)\s*ಕೋಟಿ/g, '$1 ಕೋಟಿ ರೂಪಾಯಿ')
      .replace(/₹\s*([0-9,]+)/g, '$1 ರೂಪಾಯಿಗಳು ')
      .replace(/₹/g, ' ರೂಪಾಯಿಗಳು ')
      .replace(/\be-KYC\b/gi, 'ಇ-ಕೆವೈಸಿ ಪರಿಶೀಲನೆ')
      .replace(/\bKYC\b/gi, 'ಕೆವೈಸಿ')
      .replace(/\bOTP\b/gi, 'ಓಟಿಪಿ ರಹಸ್ಯ ಸಂಖ್ಯೆ')
      .replace(/\bDBT\b/gi, 'ನೇರ ಬ್ಯಾಂಕ್ ವರ್ಗಾವಣೆ')
      .replace(/\bCSC\b/gi, 'ಗ್ರಾಮ ಒನ್ ಕೇಂದ್ರ');
  } else if (code === 'hi' || code === 'mr') {
    // Hindi & Marathi pronunciation enhancements
    cleaned = cleaned
      .replace(/₹\s*([0-9,]+)\s*लाख/g, '$1 लाख रुपये')
      .replace(/₹\s*([0-9,]+)\s*करोड़/g, '$1 करोड़ रुपये')
      .replace(/₹\s*([0-9,]+)/g, '$1 रुपये ')
      .replace(/₹/g, ' रुपये ')
      .replace(/\be-KYC\b/gi, 'ई-केवाईसी सत्यापन')
      .replace(/\bKYC\b/gi, 'केवाईसी')
      .replace(/\bOTP\b/gi, 'ओटीपी पासवर्ड')
      .replace(/\bCSC\b/gi, 'जन सेवा केंद्र')
      .replace(/\bDBT\b/gi, 'प्रत्यक्ष लाभ अंतरण डीबीटी');
  } else if (code === 'bn') {
    // Bengali pronunciation enhancements
    cleaned = cleaned
      .replace(/₹\s*([0-9,]+)\s*লক্ষ/g, '$1 লক্ষ টাকা')
      .replace(/₹\s*([0-9,]+)\s*কোটি/g, '$1 কোটি টাকা')
      .replace(/₹\s*([0-9,]+)/g, '$1 টাকা ')
      .replace(/₹/g, ' টাকা ')
      .replace(/\be-KYC\b/gi, 'ই-কেওয়াইসি')
      .replace(/\bOTP\b/gi, 'ওটিপি')
      .replace(/\bCSC\b/gi, 'বাংলা সহায়তা কেন্দ্র');
  } else {
    // English & others
    cleaned = cleaned.replace(/₹\s*([0-9,]+)/g, 'Rupees $1 ').replace(/₹/g, 'Rupees ');
  }

  return cleaned;
}

export function useSpeechSynthesis() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [rate, setRate] = useState(0.92);
  const [pitch, setPitch] = useState(1.0);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  const synthRef = useRef<SpeechSynthesis | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis;
      setIsSupported(true);

      const updateVoices = () => {
        if (synthRef.current) {
          const availableVoices = synthRef.current.getVoices();
          setVoices(availableVoices);
        }
      };

      updateVoices();
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = updateVoices;
      }
    }
  }, []);

  const stop = useCallback(() => {
    if (synthRef.current) {
      synthRef.current.cancel();
      setIsSpeaking(false);
      setIsPaused(false);
    }
  }, []);

  const speak = useCallback(
    (text: string, langCode = 'en-IN') => {
      if (!synthRef.current || !text) return;

      // Stop any existing speech
      synthRef.current.cancel();

      const cleanedText = formatTextForSpeech(text, langCode);
      if (!cleanedText) return;

      const utterance = new SpeechSynthesisUtterance(cleanedText);
      const baseCode = langCode.split('-')[0].toLowerCase();

      // Set speech cadence: South Indian languages enunciate better at 0.90 - 0.94
      if (['ta', 'te', 'ml', 'kn', 'mr', 'bn'].includes(baseCode)) {
        utterance.rate = 0.92;
      } else {
        utterance.rate = rate;
      }
      utterance.pitch = pitch;
      utterance.lang = langCode;

      // Advanced Voice Matcher prioritizing Google & Natural Indian regional voices
      if (voices.length > 0) {
        const langLower = langCode.toLowerCase();
        const baseLower = baseCode;

        // 1. Google / Natural / Neural voice with exact or base lang match
        const googleVoice = voices.find(
          (v) =>
            (v.name.toLowerCase().includes('google') ||
              v.name.toLowerCase().includes('natural') ||
              v.name.toLowerCase().includes('neural') ||
              v.name.toLowerCase().includes('online')) &&
            (v.lang.toLowerCase() === langLower ||
              v.lang.toLowerCase().replace('_', '-').startsWith(baseLower) ||
              v.name.toLowerCase().includes(baseLower))
        );

        // 2. Language name matched voices (e.g. "Tamil", "தமிழ்", "Telugu", "తెలుగు", "Kannada", "Malayalam")
        const nameKeywords: Record<string, string[]> = {
          ta: ['tamil', 'தமிழ்', 'valluvar', 'karthik'],
          te: ['telugu', 'తెలుగు', 'mohan'],
          ml: ['malayalam', 'മലയാളം', 'midhun'],
          kn: ['kannada', 'ಕನ್ನಡ', 'gagan'],
          hi: ['hindi', 'हिन्दी', 'swara', 'madhur'],
          mr: ['marathi', 'मराठी', 'aarohi'],
          bn: ['bengali', 'bangla', 'বাংলা', 'tanishaa']
        };

        const targetKeywords = nameKeywords[baseLower] || [baseLower];
        const keywordVoice = voices.find((v) =>
          targetKeywords.some(
            (kw) =>
              v.name.toLowerCase().includes(kw) ||
              v.lang.toLowerCase().includes(kw)
          )
        );

        // 3. Standard language code match
        const exactMatch = voices.find(
          (v) =>
            v.lang.toLowerCase() === langLower ||
            v.lang.toLowerCase().replace('_', '-') === langLower
        );
        const prefixMatch = voices.find((v) =>
          v.lang.toLowerCase().replace('_', '-').startsWith(baseLower)
        );

        // 4. Indian English fallback
        const indianEnglish = voices.find(
          (v) =>
            v.lang.toLowerCase().includes('en-in') ||
            v.name.toLowerCase().includes('india') ||
            v.name.toLowerCase().includes('indian')
        );

        const selectedVoice =
          googleVoice || keywordVoice || exactMatch || prefixMatch || indianEnglish;

        if (selectedVoice) {
          utterance.voice = selectedVoice;
        }
      }

      utterance.onstart = () => {
        setIsSpeaking(true);
        setIsPaused(false);
      };

      utterance.onend = () => {
        setIsSpeaking(false);
        setIsPaused(false);
      };

      utterance.onerror = (e) => {
        console.warn('Speech synthesis playback notice:', e);
        setIsSpeaking(false);
        setIsPaused(false);
      };

      synthRef.current.speak(utterance);
    },
    [rate, pitch, voices]
  );

  const pause = useCallback(() => {
    if (synthRef.current && isSpeaking && !isPaused) {
      synthRef.current.pause();
      setIsPaused(true);
    }
  }, [isSpeaking, isPaused]);

  const resume = useCallback(() => {
    if (synthRef.current && isPaused) {
      synthRef.current.resume();
      setIsPaused(false);
    }
  }, [isPaused]);

  useEffect(() => {
    return () => {
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  return {
    isSpeaking,
    isPaused,
    isSupported,
    rate,
    setRate,
    pitch,
    setPitch,
    speak,
    stop,
    pause,
    resume
  };
}
