import { Translation, ConversationMessage } from '@/types';

const TRANSLATIONS_KEY = 'translation_history';
const FAVORITES_KEY = 'favorite_languages';
const CONVERSATIONS_KEY = 'conversations';

export class StorageService {
  // Translation History
  static saveTranslation(translation: Translation): void {
    const history = this.getTranslationHistory();
    history.unshift(translation);

    // Keep only last 100
    const limited = history.slice(0, 100);
    localStorage.setItem(TRANSLATIONS_KEY, JSON.stringify(limited));
  }

  static getTranslationHistory(): Translation[] {
    if (typeof window === 'undefined') return [];

    const stored = localStorage.getItem(TRANSLATIONS_KEY);
    return stored ? JSON.parse(stored) : [];
  }

  static deleteTranslation(id: string): void {
    const history = this.getTranslationHistory();
    const filtered = history.filter((t) => t.id !== id);
    localStorage.setItem(TRANSLATIONS_KEY, JSON.stringify(filtered));
  }

  static clearHistory(): void {
    localStorage.removeItem(TRANSLATIONS_KEY);
  }

  // Favorite Languages
  static saveFavoriteLanguages(languages: string[]): void {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(languages));
  }

  static getFavoriteLanguages(): string[] {
    if (typeof window === 'undefined') return [];

    const stored = localStorage.getItem(FAVORITES_KEY);
    return stored ? JSON.parse(stored) : ['en', 'es', 'fr', 'de'];
  }

  static addFavoriteLanguage(code: string): void {
    const favorites = this.getFavoriteLanguages();
    if (!favorites.includes(code)) {
      favorites.push(code);
      this.saveFavoriteLanguages(favorites);
    }
  }

  static removeFavoriteLanguage(code: string): void {
    const favorites = this.getFavoriteLanguages();
    const filtered = favorites.filter((c) => c !== code);
    this.saveFavoriteLanguages(filtered);
  }

  // Conversations
  static saveConversation(messages: ConversationMessage[]): string {
    const conversations = this.getAllConversations();
    const id = crypto.randomUUID();

    conversations[id] = {
      id,
      messages,
      timestamp: new Date().toISOString(),
    };

    localStorage.setItem(CONVERSATIONS_KEY, JSON.stringify(conversations));
    return id;
  }

  static getAllConversations(): Record<string, any> {
    if (typeof window === 'undefined') return {};

    const stored = localStorage.getItem(CONVERSATIONS_KEY);
    return stored ? JSON.parse(stored) : {};
  }

  static getConversation(id: string): ConversationMessage[] | null {
    const conversations = this.getAllConversations();
    return conversations[id]?.messages || null;
  }
}
