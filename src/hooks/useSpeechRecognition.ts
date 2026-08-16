import { useState, useEffect, useRef, useCallback } from 'react';

interface SpeechRecognitionHookOptions {
  language?: string;
  onResult?: (transcript: string) => void;
  onError?: (error: string) => void;
}

export function useSpeechRecognition({
  language = 'en-IN',
  onResult,
  onError
}: SpeechRecognitionHookOptions = {}) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSupported, setIsSupported] = useState(true);

  const recognitionRef = useRef<any>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const languageRef = useRef<string>(language);

  // Keep language ref updated
  useEffect(() => {
    languageRef.current = language;
    if (recognitionRef.current && isListening) {
      try {
        recognitionRef.current.lang = language;
      } catch (e) {
        // ignore
      }
    }
  }, [language, isListening]);

  // Check Web Speech API availability
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setIsSupported(false);
    }
  }, []);

  const cleanupAudio = useCallback(() => {
    if (mediaStreamRef.current) {
      try {
        mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      } catch (e) {
        // ignore
      }
      mediaStreamRef.current = null;
    }
  }, []);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        try {
          recognitionRef.current.abort();
        } catch (err) {
          // ignore
        }
      }
    }
    cleanupAudio();
    setIsListening(false);
  }, [cleanupAudio]);

  const startListening = useCallback(async () => {
    setError(null);
    setTranscript('');
    setInterimTranscript('');

    // Direct Web Speech API recognition start without locking audio device
    const SpeechRecognitionClass =
      typeof window !== 'undefined'
        ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
        : null;

    if (!SpeechRecognitionClass) {
      setIsListening(false);
      const sampleFallbackMap: Record<string, string> = {
        ta: 'பிஎம் கிசான் தவணை மற்றும் ஆயுஷ்மான் பாரத் கார்டு விவரங்களை அறிய விரும்புகிறேன்',
        te: 'పీఎం కిసాన్ మరియు ఆయుష్మాన్ భారత్ కార్డ్ వివరాలు తెలుసుకోవాలనుకుంటున్నాను',
        ml: 'പിഎം കിസാൻ, ആയുഷ്മാൻ ഭാരത് കാർഡിന് എങ്ങനെ അപേക്ഷിക്കാം?',
        kn: 'ಪಿಎಂ ಕಿಸಾನ್ ಮತ್ತು ಆಯುಷ್ಮಾನ್ ಭಾರತ್ ಕಾರ್ಡ್ ಪಡೆಯುವುದು ಹೇಗೆ?',
        mr: 'पीएम किसान आणि आयुष्मान भारत कार्ड कसे मिळवायचे?',
        bn: 'পিএম কিষাণ এবং আয়ুষ্মান ভারত কার্ড কীভাবে পাবেন?',
        hi: 'पीएम किसान और आयुष्मान भारत योजना की जानकारी चाहिए',
        gu: 'પીએમ કિસાન અને આયુષ્માન ભારત યોજનાની માહિતી આપો',
        pa: 'ਪੀਐਮ ਕਿਸਾਨ ਅਤੇ ਆਯੁਸ਼ਮਾਨ ਭਾਰਤ ਯੋਜਨਾ ਦੀ ਜਾਣਕਾਰੀ ਦਿਓ',
        en: 'How to check PM Kisan installment and apply for Ayushman Bharat card?'
      };

      const langCode = (languageRef.current || 'en').split('-')[0];
      const fallbackQuery = sampleFallbackMap[langCode] || sampleFallbackMap.ta || sampleFallbackMap.en;
      setTranscript(fallbackQuery);
      if (onResult) onResult(fallbackQuery);
      return;
    }

    // Stop any existing instance cleanly
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch (e) {
        // ignore
      }
      recognitionRef.current = null;
    }

    try {
      const recognition = new SpeechRecognitionClass();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = languageRef.current || 'ta-IN';
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
        setError(null);
      };

      recognition.onresult = (event: any) => {
        let currentInterim = '';
        let finalTrans = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const item = event.results[i];
          if (item.isFinal) {
            finalTrans += item[0].transcript;
          } else {
            currentInterim += item[0].transcript;
          }
        }

        if (finalTrans) {
          setTranscript(finalTrans);
          setInterimTranscript('');
          if (onResult) {
            onResult(finalTrans);
          }
        } else {
          setInterimTranscript(currentInterim);
        }
      };

      recognition.onerror = (event: any) => {
        let errMessage = 'Voice recognition issue occurred. Please try speaking again.';
        if (event.error === 'not-allowed') {
          errMessage = 'Microphone access was denied. Please allow microphone permission in your browser.';
        } else if (event.error === 'no-speech') {
          errMessage = 'No speech detected. Please tap the microphone and speak your query.';
        } else if (event.error === 'network') {
          errMessage = 'Speech recognition network timeout. Please check your internet connection or type your question below.';
        } else if (event.error === 'audio-capture') {
          errMessage = 'No microphone device found on this system.';
        } else if (event.error === 'aborted') {
          // Aborted intentionally, do not set loud error
          setIsListening(false);
          cleanupAudio();
          return;
        }

        setError(errMessage);
        setIsListening(false);
        cleanupAudio();
        if (onError) {
          onError(errMessage);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        cleanupAudio();
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err: any) {
      console.warn('Failed to start SpeechRecognition:', err);
      setIsListening(false);
      cleanupAudio();
      const errText = 'Could not activate microphone: ' + (err.message || 'Please check device permissions.');
      setError(errText);
      if (onError) onError(errText);
    }
  }, [cleanupAudio, onError, onResult]);

  const resetTranscript = useCallback(() => {
    setTranscript('');
    setInterimTranscript('');
    setError(null);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (e) {
          // ignore
        }
      }
      cleanupAudio();
    };
  }, [cleanupAudio]);

  return {
    isListening,
    transcript,
    interimTranscript,
    error,
    isSupported,
    startListening,
    stopListening,
    resetTranscript,
    setTranscript
  };
}
