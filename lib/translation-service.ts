import axios from 'axios';

export class TranslationService {
  // Using Google Translate API (you can also use DeepL, Microsoft Translator, etc.)
  private static readonly API_KEY = process.env.NEXT_PUBLIC_GOOGLE_TRANSLATE_API_KEY;
  private static readonly ENDPOINT = 'https://translation.googleapis.com/language/translate/v2';

  static async translate(
    text: string,
    sourceLang: string,
    targetLang: string
  ): Promise<string> {
    try {
      // For development, you can use a free API or implement fallback
      if (this.API_KEY) {
        const response = await axios.post(
          this.ENDPOINT,
          {},
          {
            params: {
              q: text,
              source: sourceLang,
              target: targetLang,
              key: this.API_KEY,
            },
          }
        );

        return response.data.data.translations[0].translatedText;
      } else {
        // Fallback to LibreTranslate (free, open-source)
        return await this.translateWithLibreTranslate(text, sourceLang, targetLang);
      }
    } catch (error) {
      console.error('Translation error:', error);
      throw new Error('Translation failed');
    }
  }

  private static async translateWithLibreTranslate(
    text: string,
    sourceLang: string,
    targetLang: string
  ): Promise<string> {
    try {
      const response = await axios.post('https://libretranslate.de/translate', {
        q: text,
        source: sourceLang,
        target: targetLang,
        format: 'text',
      });

      return response.data.translatedText;
    } catch (error) {
      console.error('LibreTranslate error:', error);
      throw new Error('Translation failed');
    }
  }

  static async detectLanguage(text: string): Promise<string> {
    try {
      if (this.API_KEY) {
        const response = await axios.post(
          'https://translation.googleapis.com/language/translate/v2/detect',
          {},
          {
            params: {
              q: text,
              key: this.API_KEY,
            },
          }
        );

        return response.data.data.detections[0][0].language;
      } else {
        // Fallback to LibreTranslate
        const response = await axios.post('https://libretranslate.de/detect', {
          q: text,
        });

        return response.data[0].language;
      }
    } catch (error) {
      console.error('Language detection error:', error);
      return 'en'; // Default to English
    }
  }

  // Client-side only method using local API route
  static async translateViaAPI(
    text: string,
    sourceLang: string,
    targetLang: string
  ): Promise<string> {
    const response = await fetch('/api/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, sourceLang, targetLang }),
    });

    if (!response.ok) {
      throw new Error('Translation failed');
    }

    const data = await response.json();
    return data.translatedText;
  }
}
