export interface VocabSuggestion {
  word: string;
  partOfSpeech: string;
  explanation: string;
  examples: string[];
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  suggestions?: VocabSuggestion[];
  timestamp: number;
}

export interface VocabRequest {
  userMessage: string;
  conversationHistory: Message[];
}

export interface VocabResponse {
  content: string;
  suggestions: VocabSuggestion[];
}

export interface Section {
  id: string;
  title: string;
  originalText: string;
  status: 'pending' | 'attempted' | 'reviewed';
}

export interface PresentationFeedbackRequest {
  originalText: string;
  userAttempt: string;
  sectionTitle: string;
}

export interface PhrasingSuggestion {
  original: string;
  improved: string;
  reason: string;
}

export interface PresentationFeedback {
  overallAssessment: string;
  score: number;
  phrasingSuggestions: PhrasingSuggestion[];
  businessEnglishTips: string[];
  improvedVersion: string;
}

export interface AIService {
  getVocabSuggestions(request: VocabRequest): Promise<VocabResponse>;
  getPresentationFeedback(request: PresentationFeedbackRequest): Promise<PresentationFeedback>;
}
