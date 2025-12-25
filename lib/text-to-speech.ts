import { Language, VoiceSettings } from '@/types';

export class TextToSpeechService {
  private static synthesis: SpeechSynthesis | null = null;
  private static voices: SpeechSynthesisVoice[] = [];

  static initialize(): void {
    if (typeof window === 'undefined') return;

    this.synthesis = window.speechSynthesis;

    // Load voices
    const loadVoices = () => {
      this.voices = this.synthesis?.getVoices() || [];
    };

    loadVoices();
    if (this.synthesis) {
      this.synthesis.onvoiceschanged = loadVoices;
    }
  }

  static getVoicesForLanguage(languageCode: string): SpeechSynthesisVoice[] {
    return this.voices.filter((voice) => voice.lang.startsWith(languageCode));
  }

  static speak(
    text: string,
    languageCode: string,
    settings?: Partial<VoiceSettings>
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!this.synthesis) {
        reject(new Error('Speech synthesis not supported'));
        return;
      }

      // Cancel any ongoing speech
      this.synthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = languageCode;

      // Find appropriate voice
      const voices = this.getVoicesForLanguage(languageCode);
      if (voices.length > 0) {
        utterance.voice = settings?.voice || voices[0];
      }

      // Apply settings
      utterance.rate = settings?.rate || 1;
      utterance.pitch = settings?.pitch || 1;
      utterance.volume = settings?.volume || 1;

      utterance.onend = () => resolve();
      utterance.onerror = (error) => reject(error);

      this.synthesis.speak(utterance);
    });
  }

  static stop(): void {
    this.synthesis?.cancel();
  }

  static pause(): void {
    this.synthesis?.pause();
  }

  static resume(): void {
    this.synthesis?.resume();
  }

  static isSpeaking(): boolean {
    return this.synthesis?.speaking || false;
  }
}
