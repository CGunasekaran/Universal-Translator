"use client";

import { useState } from "react";
import { Language, Translation } from "@/types";
import LanguageSelector from "./LanguageSelector";
import { ArrowRightLeft, Copy, Volume2, Star, Loader2 } from "lucide-react";
import { TranslationService } from "@/lib/translation-service";
import { TextToSpeechService } from "@/lib/text-to-speech";
import { StorageService } from "@/lib/storage";
import toast from "react-hot-toast";

export default function TextTranslator() {
  const [sourceLang, setSourceLang] = useState<Language | null>(null);
  const [targetLang, setTargetLang] = useState<Language | null>(null);
  const [sourceText, setSourceText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [isTranslating, setIsTranslating] = useState(false);
  const [autoDetect, setAutoDetect] = useState(true);

  const handleTranslate = async () => {
    if (!sourceText.trim() || !targetLang) {
      toast.error("Please enter text and select a target language");
      return;
    }

    setIsTranslating(true);

    try {
      let sourceCode = sourceLang?.code || "auto";

      // Auto-detect if enabled
      if (autoDetect && !sourceLang) {
        sourceCode = await TranslationService.detectLanguage(sourceText);
      }

      const translated = await TranslationService.translateViaAPI(
        sourceText,
        sourceCode,
        targetLang.code
      );

      setTranslatedText(translated);

      // Save to history
      const translation: Translation = {
        id: crypto.randomUUID(),
        sourceLanguage: sourceLang || {
          code: sourceCode,
          name: "Auto",
          nativeName: "Auto",
          flag: "🌐",
        },
        targetLanguage: targetLang,
        sourceText,
        translatedText: translated,
        timestamp: new Date().toISOString(),
        mode: "text",
      };

      StorageService.saveTranslation(translation);
      toast.success("Translation complete!");
    } catch (error) {
      toast.error("Translation failed. Please try again.");
      console.error(error);
    } finally {
      setIsTranslating(false);
    }
  };

  const handleSwapLanguages = () => {
    if (sourceLang && targetLang) {
      setSourceLang(targetLang);
      setTargetLang(sourceLang);
      setSourceText(translatedText);
      setTranslatedText(sourceText);
    }
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Copied to clipboard!");
    } catch (error) {
      toast.error("Failed to copy");
    }
  };

  const handleSpeak = async (text: string, languageCode: string) => {
    try {
      await TextToSpeechService.speak(text, languageCode);
    } catch (error) {
      toast.error("Text-to-speech not available");
    }
  };

  const characterLimit = 5000;

  return (
    <div className="space-y-6">
      {/* Language Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
        <div>
          {autoDetect ? (
            <div>
              <label className="block text-sm font-medium text-white/90 mb-2">
                Source Language
              </label>
              <div className="px-4 py-3 glass rounded-xl">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🌐</span>
                  <div>
                    <div className="font-medium text-white">Auto Detect</div>
                    <button
                      onClick={() => setAutoDetect(false)}
                      className="text-sm text-blue-300 hover:text-blue-200"
                    >
                      Choose manually
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <LanguageSelector
              selected={sourceLang}
              onSelect={setSourceLang}
              label="Source Language"
              exclude={targetLang ? [targetLang.code] : []}
            />
          )}
        </div>

        <div className="flex items-end gap-4">
          <div className="flex-1">
            <LanguageSelector
              selected={targetLang}
              onSelect={setTargetLang}
              label="Target Language"
              exclude={sourceLang ? [sourceLang.code] : []}
            />
          </div>

          <button
            onClick={handleSwapLanguages}
            disabled={!sourceLang || !targetLang || autoDetect}
            className="mb-1 p-3 glass hover:bg-white/20 text-white rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg"
            title="Swap languages"
          >
            <ArrowRightLeft className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Text Areas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Source Text */}
        <div className="relative">
          <div className="glass rounded-2xl overflow-hidden shadow-xl">
            <textarea
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              placeholder="Enter text to translate..."
              maxLength={characterLimit}
              className={`w-full h-64 p-4 resize-none focus:outline-none bg-white/50 backdrop-blur-sm text-gray-900 placeholder-gray-500 ${
                sourceLang?.rtl ? "text-right" : "text-left"
              }`}
              dir={sourceLang?.rtl ? "rtl" : "ltr"}
            />

            {/* Character Count */}
            <div className="px-4 py-2 glass border-t border-white/20 flex items-center justify-between">
              <div className="text-sm text-white/80">
                {sourceText.length} / {characterLimit}
              </div>

              <div className="flex gap-2">
                {sourceText && (
                  <>
                    <button
                      onClick={() => handleCopy(sourceText)}
                      className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                      title="Copy"
                    >
                      <Copy className="w-4 h-4 text-white" />
                    </button>

                    {sourceLang && (
                      <button
                        onClick={() => handleSpeak(sourceText, sourceLang.code)}
                        className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                        title="Listen"
                      >
                        <Volume2 className="w-4 h-4 text-white" />
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Translated Text */}
        <div className="relative">
          <div className="glass rounded-2xl overflow-hidden shadow-xl">
            <div
              className={`w-full h-64 p-4 overflow-y-auto ${
                targetLang?.rtl ? "text-right" : "text-left"
              } ${!translatedText ? "text-white/60" : "text-white"}`}
              dir={targetLang?.rtl ? "rtl" : "ltr"}
            >
              {translatedText || "Translation will appear here..."}
            </div>

            {/* Actions */}
            <div className="px-4 py-2 glass border-t border-white/20 flex items-center justify-between">
              <div className="text-sm text-white/80">
                {translatedText.length} characters
              </div>

              <div className="flex gap-2">
                {translatedText && (
                  <>
                    <button
                      onClick={() => handleCopy(translatedText)}
                      className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                      title="Copy"
                    >
                      <Copy className="w-4 h-4 text-white" />
                    </button>

                    {targetLang && (
                      <button
                        onClick={() =>
                          handleSpeak(translatedText, targetLang.code)
                        }
                        className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                        title="Listen"
                      >
                        <Volume2 className="w-4 h-4 text-white" />
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Translate Button */}
      <div className="flex justify-center">
        <button
          onClick={handleTranslate}
          disabled={isTranslating || !sourceText.trim() || !targetLang}
          className="px-12 py-4 glass hover:bg-white/20 text-white font-bold text-lg rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-3 shadow-xl hover:scale-105"
        >
          {isTranslating ? (
            <>
              <Loader2 className="w-6 h-6 animate-spin" />
              Translating...
            </>
          ) : (
            "Translate ✨"
          )}
        </button>
      </div>
    </div>
  );
}
