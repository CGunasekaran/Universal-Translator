import { Language, VoiceSettings } from "@/types";

export class TextToSpeechService {
  private static synthesis: SpeechSynthesis | null = null;
  private static voices: SpeechSynthesisVoice[] = [];
  private static audioElement: HTMLAudioElement | null = null;

  static initialize(): void {
    if (typeof window === "undefined") return;

    this.synthesis = window.speechSynthesis;

    // Load voices
    const loadVoices = () => {
      this.voices = this.synthesis?.getVoices() || [];
    };

    loadVoices();
    if (this.synthesis) {
      this.synthesis.onvoiceschanged = loadVoices;
    }

    // Initialize audio element for voice cloning
    this.audioElement = new Audio();
  }

  static getVoicesForLanguage(languageCode: string): SpeechSynthesisVoice[] {
    return this.voices.filter((voice) => voice.lang.startsWith(languageCode));
  }

  static async speak(
    text: string,
    languageCode: string,
    settings?: Partial<VoiceSettings>
  ): Promise<void> {
    // Check if using custom voice profile (browser-recorded audio)
    const selectedVoiceProfile = localStorage.getItem("selectedVoiceProfile");

    if (selectedVoiceProfile) {
      try {
        const voiceProfiles = JSON.parse(
          localStorage.getItem("voiceProfiles") || "[]"
        );
        const profile = voiceProfiles.find(
          (v: any) => v.id === selectedVoiceProfile
        );

        if (profile && profile.recording) {
          // Note: This plays the user's recorded voice sample
          // Not actual voice synthesis - just for demonstration/reference
          return this.playVoiceProfile(profile.recording.audioUrl);
        }
      } catch (error) {
        console.error("Voice profile playback error:", error);
      }
    }

    // Use default browser TTS
    return this.speakWithBrowserTTS(text, languageCode, settings);
  }

  private static playVoiceProfile(audioUrl: string): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!this.audioElement) {
        this.audioElement = new Audio();
      }

      this.audioElement.src = audioUrl;
      this.audioElement.onended = () => resolve();
      this.audioElement.onerror = () =>
        reject(new Error("Failed to play voice profile"));

      this.audioElement.play().catch(reject);
    });
  }

  private static speakWithBrowserTTS(
    text: string,
    languageCode: string,
    settings?: Partial<VoiceSettings>
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!this.synthesis) {
        reject(new Error("Speech synthesis not supported"));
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
    if (this.audioElement) {
      this.audioElement.pause();
      this.audioElement.currentTime = 0;
    }
  }

  static pause(): void {
    this.synthesis?.pause();
    this.audioElement?.pause();
  }

  static resume(): void {
    this.synthesis?.resume();
    this.audioElement?.play();
  }

  static isSpeaking(): boolean {
    return (
      this.synthesis?.speaking ||
      (this.audioElement && !this.audioElement.paused) ||
      false
    );
  }
}
