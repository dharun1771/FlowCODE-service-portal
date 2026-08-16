import React from 'react';
import {
  X,
  ExternalLink,
  Phone,
  Clock,
  Banknote,
  FileCheck2,
  Users,
  Building,
  Mic
} from 'lucide-react';
import { GovService, SupportedLanguage } from '../types/voice';
import { TRANSLATIONS } from '../data/translations';

interface ServiceDetailModalProps {
  service: GovService | null;
  currentLanguage?: SupportedLanguage;
  onClose: () => void;
  onSelectQuery: (prompt: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  currentLanguage,
  onClose,
  onSelectQuery
}) => {
  if (!service) return null;

  const langCode = currentLanguage?.code || 'en';
  const t = TRANSLATIONS[langCode] || TRANSLATIONS.en;

  const modalLabels: Record<string, {
    about: string;
    eligibility: string;
    documents: string;
    processing: string;
    fee: string;
    portalBtn: string;
    askBtn: string;
  }> = {
    ta: {
      about: 'திட்டம் மற்றும் சேவை பற்றிய தகவல்கள்',
      eligibility: 'தகுதி வரம்புகள் & பயனாளிகள்',
      documents: 'தேவையான ஆவணங்களின் பட்டியல்',
      processing: 'செயலாக்க நேரம்:',
      fee: 'அரசு கட்டணம்:',
      portalBtn: 'அதிகாரப்பூர்வ இணையதளம்',
      askBtn: 'குரல் உதவியாளரிடம் கேட்கவும்'
    },
    te: {
      about: 'పథకం మరియు సేవా వివరాలు',
      eligibility: 'అర్హత నిబంధనలు',
      documents: 'అవసరమైన పత్రాల జాబితా',
      processing: 'ప్రాసెసింగ్ సమయం:',
      fee: 'అధికారిక రుసుము:',
      portalBtn: 'అధికారిక పోర్టల్',
      askBtn: 'వాయిస్ అసిస్టెంట్‌ని అడగండి'
    },
    ml: {
      about: 'പദ്ധതി വിവരങ്ങൾ',
      eligibility: 'അർഹതാ മാനദണ്ഡങ്ങൾ',
      documents: 'ആവശ്യമായ രേഖകൾ',
      processing: 'പ്രോസസ്സിംഗ് സമയം:',
      fee: 'ഫീസ്:',
      portalBtn: 'ഔദ്യോഗിക പോർട്ടൽ',
      askBtn: 'ശബ്ദ സഹായിയോട് ചോദിക്കുക'
    },
    kn: {
      about: 'ಯೋಜನೆ ಮತ್ತು ಸೇವೆಗಳ ಮಾಹಿತಿ',
      eligibility: 'ಅರ್ಹತಾ ಮಾನದಂಡಗಳು',
      documents: 'ಅಗತ್ಯ ದಾಖಲೆಗಳ ಪಟ್ಟಿ',
      processing: 'ಪ್ರಕ್ರಿಯೆ ಸಮಯ:',
      fee: 'ಅಧಿಕೃತ ಶುಲ್ಕ:',
      portalBtn: 'ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್',
      askBtn: 'ಧ್ವನಿ ಸಹಾಯಕರನ್ನು ಕೇಳಿ'
    },
    hi: {
      about: 'योजना एवं सेवा विवरण',
      eligibility: 'पात्रता मानदंड एवं शर्तें',
      documents: 'आवश्यक दस्तावेजों की चेकलिस्ट',
      processing: 'प्रक्रिया समय:',
      fee: 'सरकारी शुल्क:',
      portalBtn: 'आधिकारिक पोर्टल पर जाएं',
      askBtn: 'वॉइस सहायक से पूछें'
    },
    mr: {
      about: 'योजनेविषयी माहिती',
      eligibility: 'पात्रता निकष',
      documents: 'आवश्यक कागदपत्रे',
      processing: 'वेळ मर्यादा:',
      fee: 'शासकीय शुल्क:',
      portalBtn: 'अधिकृत पोर्टल',
      askBtn: 'व्हॉइस सहाय्यकाला विचारा'
    },
    bn: {
      about: 'প্রকল্প ও পরিষেবা বিবরণ',
      eligibility: 'যোগ্যতার মানদণ্ড',
      documents: 'প্রয়োজনীয় নথির তালিকা',
      processing: 'সময়সীমা:',
      fee: 'সরকারি ফি:',
      portalBtn: 'অফিসিয়াল পোর্টাল',
      askBtn: 'ভয়েস সহকারীকে জিজ্ঞাসা করুন'
    },
    en: {
      about: 'About the Scheme / Service',
      eligibility: 'Eligibility Criteria',
      documents: 'Required Documents Checklist',
      processing: 'Processing Time:',
      fee: 'Official Fee:',
      portalBtn: 'Go to Official Portal',
      askBtn: 'Ask Voice Facilitator'
    }
  };

  const labels = modalLabels[langCode] || modalLabels.en;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl rounded-3xl bg-slate-900 border border-slate-700 shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto text-white">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-1.5 pr-8">
          <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-300 border border-sky-500/20">
            {service.category.toUpperCase()}
          </div>
          <h3 className="text-2xl font-extrabold text-white">{service.title}</h3>
          <p className="text-xs text-sky-400 font-medium flex items-center gap-1">
            <Building className="w-3.5 h-3.5" />
            <span>{service.department}</span>
          </p>
        </div>

        {/* Modal Body */}
        <div className="mt-6 space-y-6 text-sm text-slate-300">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
              {labels.about}
            </h4>
            <p className="leading-relaxed text-slate-200">{service.description}</p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-sky-400" />
              <span>{labels.eligibility}</span>
            </h4>
            <p className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 leading-relaxed">
              {service.eligibility}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2 flex items-center gap-1.5">
              <FileCheck2 className="w-3.5 h-3.5" />
              <span>{labels.documents}</span>
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {service.documents.map((doc, idx) => (
                <li
                  key={idx}
                  className="p-2.5 rounded-lg bg-slate-950/50 border border-slate-800/80 text-xs flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Processing & Fee stats */}
          <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs">
            <div>
              <span className="text-slate-400 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-sky-400" />
                <span>{labels.processing}</span>
              </span>
              <p className="text-white font-bold mt-0.5">{service.processingTime}</p>
            </div>
            <div>
              <span className="text-slate-400 flex items-center gap-1">
                <Banknote className="w-3.5 h-3.5 text-emerald-400" />
                <span>{labels.fee}</span>
              </span>
              <p className="text-emerald-400 font-bold mt-0.5">{service.fee}</p>
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <a
              href={service.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold shadow-md transition"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>{labels.portalBtn}</span>
            </a>
            {service.helpline && (
              <a
                href={`tel:${service.helpline.split('/')[0].trim()}`}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <span>{service.helpline}</span>
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onSelectQuery(service.samplePrompt);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-xs font-bold shadow-md active:scale-95 transition cursor-pointer"
          >
            <Mic className="w-3.5 h-3.5" />
            <span>{labels.askBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
