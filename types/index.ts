export interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  rtl?: boolean;
}

export interface Translation {
  id: string;
  sourceLanguage: Language;
  targetLanguage: Language;
  sourceText: string;
  translatedText: string;
  timestamp: string;
  mode: "text" | "voice" | "conversation";
  isFavorite?: boolean;
}

export interface ConversationMessage {
  id: string;
  speaker: "A" | "B";
  language: Language;
  originalText: string;
  translatedText: string;
  timestamp: string;
  audioUrl?: string;
}

export interface Phrasebook {
  id: string;
  category: string;
  phrases: Phrase[];
}

export interface Phrase {
  id: string;
  english: string;
  translations: Record<string, string>; // language code -> translation
  pronunciation?: Record<string, string>;
}

export interface VoiceSettings {
  rate: number; // 0.5 to 2
  pitch: number; // 0 to 2
  volume: number; // 0 to 1
  voice?: SpeechSynthesisVoice;
}
