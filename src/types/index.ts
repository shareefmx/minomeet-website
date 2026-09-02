export interface VideoScene {
  id: number;
  title: string;
  timestamp: string;
  timeSeconds: number;
  badge: string;
  shortDesc: string;
  detailedAnalysis: string;
  uiState: 'launch' | 'recording' | 'stt_streaming' | 'ai_synthesis' | 'mom_results' | 'email_chat';
  architectureStep: string;
  tags: string[];
}

export interface AIModel {
  id: string;
  name: string;
  provider: 'Ollama' | 'Anthropic' | 'OpenAI' | 'Google' | 'Groq' | 'Custom';
  tag: string;
  description: string;
  privacy: '100% On-Device' | 'Zero-Data Retention' | 'Cloud API';
  speed: 'Ultra-Fast (<1s)' | 'Very Fast (1-2s)' | 'Balanced';
  contextWindow: string;
  recommended: boolean;
  color: string;
}

export interface ActionItem {
  id: string;
  task: string;
  assignee: string;
  due: string;
  priority: 'High' | 'Medium' | 'Low';
  completed: boolean;
}

export interface DecisionItem {
  decision: string;
  rationale: string;
  impact: string;
}

export interface TranscriptLine {
  speaker: string;
  time: string;
  text: string;
  channel: 'Mic' | 'System Audio';
}

export interface SampleMeetingData {
  title: string;
  date: string;
  duration: string;
  participants: string[];
  executiveSummary: string[];
  keyDecisions: DecisionItem[];
  actionItems: ActionItem[];
  transcripts: TranscriptLine[];
  emailDrafts: {
    professional: string;
    concise: string;
    actionOriented: string;
  };
}

export interface FaqItem {
  question: string;
  answer: string;
  category: 'Privacy' | 'Audio & AI' | 'CLI & Docker' | 'Export & Integrations';
}

export interface TestimonialItem {
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  highlight: string;
  stars: number;
}

