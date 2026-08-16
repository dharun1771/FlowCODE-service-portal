export type VoiceState = 'idle' | 'listening' | 'processing' | 'success' | 'error';

export interface SupportedLanguage {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  speechCode: string;
  greeting: string;
}

export interface ConversationMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: string;
  language?: string;
  speechSummary?: string;
  category?: string;
  steps?: string[];
  documentsRequired?: string[];
  officialPortal?: string;
  helpline?: string;
  estimatedDays?: string;
  audioPlaying?: boolean;
}

export interface GovService {
  id: string;
  title: string;
  department: string;
  category: 'identity' | 'agriculture' | 'health' | 'education' | 'utilities' | 'grievances' | 'transport' | 'welfare';
  description: string;
  eligibility: string;
  documents: string[];
  processingTime: string;
  fee: string;
  portalUrl: string;
  helpline: string;
  iconName: string;
  samplePrompt: string;
  popular?: boolean;
}

export interface TeamMember {
  name: string;
  registerNumber: string;
  role: string;
  initials: string;
  leadershipLevel: 'head' | 'deputy' | 'member';
  bio?: string;
  responsibilities?: string[];
}

export interface TrackingStep {
  date: string;
  title: string;
  desc: string;
  completed: boolean;
}

export interface TrackingRecord {
  id: string;
  applicantName: string;
  serviceName: string;
  department: string;
  submittedDate: string;
  currentStatus: string;
  statusCode: 'APPROVED' | 'READY' | 'IN_PROGRESS' | 'REJECTED';
  progressPercent: number;
  timeline: TrackingStep[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}
