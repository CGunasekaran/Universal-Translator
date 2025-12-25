"use client";

import { useState, useEffect } from "react";
import { Language } from "@/types";
import LanguageSelector from "./LanguageSelector";
import { Mic, Square, Volume2, Loader2, ArrowRightLeft } from "lucide-react";
import { SpeechRecognitionService } from "@/lib/speech-recognition";
import { TranslationService } from "@/lib/translation-service";
import { TextToSpeechService } from "@/lib/text-to-speech";
import toast from "react-hot-toast";

export default function VoiceTranslator() {
  const [sourceLang, setSourceLang] = useState<Language | null>(null);
  const [targetLang, setTargetLang] = useState<Language | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [recognizedText, setRecognizedText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [recognition, setRecognition] =
    useState<SpeechRecognitionService | null>(null);

  useEffect(() => {
    TextToSpeechService.initialize();
  }, []);

  useEffect(() => {
    if (sourceLang) {
      const lang = `${sourceLang.code}-${sourceLang.code.toUpperCase()}`;
      setRecognition(new SpeechRecognitionService(lang));
    }
  }, [sourceLang]);

  const startListening = () => {
    if (!sourceLang) {
      toast.error("Please select a source language");
      return;
    }

    if (!recognition || !recognition.isAvailable()) {
      toast.error("Speech recognition not available in this browser");
      return;
    }

    setIsListening(true);
    setRecognizedText("");
    setTranslatedText("");

    recognition.start(
      async (transcript, isFinal) => {
        setRecognizedText(transcript);

        if (isFinal) {
          setIsListening(false);
          await translateAndSpeak(transcript);
        }
      },
      (error) => {
        toast.error(`Error: ${error}`);
        setIsListening(false);
      }
    );
  };

  const stopListening = () => {
    if (recognition) {
      recognition.stop();
      setIsListening(false);
    }
  };

  const translateAndSpeak = async (text: string) => {
    if (!targetLang) {
      toast.error("Please select a target language");
      return;
    }

    setIsTranslating(true);

    try {
      const translated = await TranslationService.translateViaAPI(
        text,
        sourceLang!.code,
        targetLang.code
      );

      setTranslatedText(translated);
      setIsTranslating(false);

      // Automatically speak the translation
      setIsSpeaking(true);
      await TextToSpeechService.speak(translated, targetLang.code);
      setIsSpeaking(false);

      toast.success("Translation complete!");
    } catch (error) {
      toast.error("Translation failed");
      setIsTranslating(false);
    }
  };

  const speakTranslation = async () => {
    if (translatedText && targetLang) {
      setIsSpeaking(true);
      try {
        await TextToSpeechService.speak(translatedText, targetLang.code);
      } catch (error) {
        toast.error("Speech synthesis failed");
      } finally {
        setIsSpeaking(false);
      }
    }
  };

  const handleSwapLanguages = () => {
    if (sourceLang && targetLang) {
      setSourceLang(targetLang);
      setTargetLang(sourceLang);
      setRecognizedText(translatedText);
      setTranslatedText(recognizedText);
    }
  };

  return (
    <div className="space-y-6">
      {/* Language Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
        <LanguageSelector
          selected={sourceLang}
          onSelect={setSourceLang}
          label="Speak in"
          exclude={targetLang ? [targetLang.code] : []}
        />

        <div className="flex items-end gap-4">
          <div className="flex-1">
            <LanguageSelector
              selected={targetLang}
              onSelect={setTargetLang}
              label="Translate to"
              exclude={sourceLang ? [sourceLang.code] : []}
            />
          </div>

          <button
            onClick={handleSwapLanguages}
            disabled={!sourceLang || !targetLang}
            className="mb-1 p-3 glass hover:bg-white/20 text-white rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg"
            title="Swap languages"
          >
            <ArrowRightLeft className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Voice Input */}
      <div className="bg-white border border-gray-300 rounded-lg p-8">
        <div className="flex flex-col items-center gap-6">
          {/* Microphone Button */}
          <div className="relative">
            <button
              onClick={isListening ? stopListening : startListening}
              disabled={!sourceLang || !targetLang || isTranslating}
              className={`w-32 h-32 rounded-full flex items-center justify-center transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                isListening
                  ? "bg-red-600 hover:bg-red-700 animate-pulse"
                  : "bg-blue-600 hover:bg-blue-700"
              } text-white shadow-lg hover:shadow-xl`}
            >
              {isListening ? (
                <Square className="w-12 h-12" />
              ) : (
                <Mic className="w-12 h-12" />
              )}
            </button>

            {isListening && (
              <div className="absolute inset-0 rounded-full bg-red-600 opacity-25 animate-ping"></div>
            )}
          </div>

          {/* Status */}
          <div className="text-center">
            <p className="text-lg font-semibold text-gray-900">
              {isListening
                ? "Listening..."
                : isTranslating
                ? "Translating..."
                : isSpeaking
                ? "Speaking..."
                : "Tap to speak"}
            </p>
            {sourceLang && targetLang && (
              <p className="text-sm text-gray-600 mt-1">
                {sourceLang.name} → {targetLang.name}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Transcripts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Recognized Text */}
        <div className="bg-white border border-gray-300 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">
              {sourceLang ? `${sourceLang.flag} ${sourceLang.name}` : "Source"}
            </h3>
          </div>
          <div className="min-h-24 text-gray-900">
            {recognizedText || (
              <span className="text-gray-400 italic">
                Your speech will appear here...
              </span>
            )}
          </div>
        </div>

        {/* Translated Text */}
        <div className="bg-white border border-gray-300 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">
              {targetLang
                ? `${targetLang.flag} ${targetLang.name}`
                : "Translation"}
            </h3>
            {translatedText && (
              <button
                onClick={speakTranslation}
                disabled={isSpeaking}
                className="p-2 hover:bg-gray-100 rounded transition-colors disabled:opacity-50"
                title="Speak translation"
              >
                <Volume2 className="w-5 h-5 text-blue-600" />
              </button>
            )}
          </div>
          <div className="min-h-24 text-gray-900">
            {isTranslating ? (
              <div className="flex items-center gap-2 text-gray-500">
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Translating...</span>
              </div>
            ) : translatedText ? (
              translatedText
            ) : (
              <span className="text-gray-400 italic">
                Translation will appear here...
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Tips */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-semibold text-blue-900 mb-2">
          Tips for Best Results:
        </h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Speak clearly and at a normal pace</li>
          <li>• Use short sentences for better accuracy</li>
          <li>• Minimize background noise</li>
          <li>• Wait for the translation to complete before speaking again</li>
        </ul>
      </div>
    </div>
  );
}
