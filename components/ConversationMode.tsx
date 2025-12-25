"use client";

import { useState, useEffect } from "react";
import { Language, Translation } from "@/types";
import LanguageSelector from "./LanguageSelector";
import {
  Mic,
  Square,
  Volume2,
  Loader2,
  ArrowRightLeft,
  User,
} from "lucide-react";
import { SpeechRecognitionService } from "@/lib/speech-recognition";
import { TranslationService } from "@/lib/translation-service";
import { TextToSpeechService } from "@/lib/text-to-speech";
import { StorageService } from "@/lib/storage";
import toast from "react-hot-toast";

interface ConversationEntry {
  id: string;
  speaker: "person1" | "person2";
  originalText: string;
  translatedText: string;
  originalLang: Language;
  targetLang: Language;
  timestamp: string;
}

export default function ConversationMode() {
  const [person1Lang, setPerson1Lang] = useState<Language | null>(null);
  const [person2Lang, setPerson2Lang] = useState<Language | null>(null);
  const [activeListener, setActiveListener] = useState<
    "person1" | "person2" | null
  >(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const [conversation, setConversation] = useState<ConversationEntry[]>([]);
  const [currentText, setCurrentText] = useState("");
  const [recognition, setRecognition] =
    useState<SpeechRecognitionService | null>(null);

  useEffect(() => {
    TextToSpeechService.initialize();
  }, []);

  const startListening = (speaker: "person1" | "person2") => {
    const sourceLang = speaker === "person1" ? person1Lang : person2Lang;

    if (!sourceLang || !person1Lang || !person2Lang) {
      toast.error("Please select languages for both speakers");
      return;
    }

    const lang = `${sourceLang.code}-${sourceLang.code.toUpperCase()}`;
    const recognitionService = new SpeechRecognitionService(lang);

    if (!recognitionService.isAvailable()) {
      toast.error("Speech recognition not available in this browser");
      return;
    }

    setActiveListener(speaker);
    setCurrentText("");
    setRecognition(recognitionService);

    recognitionService.start(
      async (transcript, isFinal) => {
        setCurrentText(transcript);

        if (isFinal) {
          setActiveListener(null);
          await translateAndAddToConversation(
            transcript,
            speaker,
            sourceLang,
            speaker === "person1" ? person2Lang : person1Lang
          );
        }
      },
      (error) => {
        toast.error(`Error: ${error}`);
        setActiveListener(null);
      }
    );
  };

  const stopListening = () => {
    if (recognition) {
      recognition.stop();
      setActiveListener(null);
    }
  };

  const translateAndAddToConversation = async (
    text: string,
    speaker: "person1" | "person2",
    sourceLang: Language,
    targetLang: Language
  ) => {
    setIsTranslating(true);

    try {
      const translated = await TranslationService.translateViaAPI(
        text,
        sourceLang.code,
        targetLang.code
      );

      const entry: ConversationEntry = {
        id: crypto.randomUUID(),
        speaker,
        originalText: text,
        translatedText: translated,
        originalLang: sourceLang,
        targetLang: targetLang,
        timestamp: new Date().toISOString(),
      };

      setConversation([...conversation, entry]);

      // Automatically speak the translation
      await TextToSpeechService.speak(translated, targetLang.code);

      // Save to history
      const translation: Translation = {
        id: entry.id,
        sourceLanguage: sourceLang,
        targetLanguage: targetLang,
        sourceText: text,
        translatedText: translated,
        timestamp: entry.timestamp,
        mode: "conversation",
      };

      StorageService.saveTranslation(translation);
      toast.success("Translation complete!");
    } catch (error) {
      toast.error("Translation failed");
      console.error(error);
    } finally {
      setIsTranslating(false);
    }
  };

  const handleSwapLanguages = () => {
    if (person1Lang && person2Lang) {
      setPerson1Lang(person2Lang);
      setPerson2Lang(person1Lang);
    }
  };

  const clearConversation = () => {
    setConversation([]);
    toast.success("Conversation cleared");
  };

  return (
    <div className="space-y-6">
      {/* Language Selectors */}
      <div className="glass rounded-2xl shadow-2xl p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
          <div>
            <label className="block text-sm font-medium text-white/90 mb-2">
              Person 1 Language
            </label>
            <LanguageSelector
              selected={person1Lang}
              onSelect={setPerson1Lang}
              label="Select language"
            />
          </div>

          <button
            onClick={handleSwapLanguages}
            disabled={!person1Lang || !person2Lang}
            className="hidden md:block mx-auto p-3 rounded-full hover:bg-white/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mb-2"
          >
            <ArrowRightLeft className="w-5 h-5 text-white" />
          </button>

          <div>
            <label className="block text-sm font-medium text-white/90 mb-2">
              Person 2 Language
            </label>
            <LanguageSelector
              selected={person2Lang}
              onSelect={setPerson2Lang}
              label="Select language"
            />
          </div>
        </div>
      </div>

      {/* Conversation Area */}
      <div className="glass rounded-2xl shadow-2xl p-6 min-h-[400px]">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-white">Conversation</h3>
          {conversation.length > 0 && (
            <button
              onClick={clearConversation}
              className="text-sm text-red-300 hover:text-red-200"
            >
              Clear
            </button>
          )}
        </div>

        <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto">
          {conversation.length === 0 ? (
            <p className="text-center text-white/70 py-8">
              Start speaking to begin the conversation
            </p>
          ) : (
            conversation.map((entry) => (
              <div
                key={entry.id}
                className={`flex gap-3 ${
                  entry.speaker === "person1" ? "flex-row" : "flex-row-reverse"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    entry.speaker === "person1"
                      ? "bg-blue-100 text-blue-600"
                      : "bg-green-100 text-green-600"
                  }`}
                >
                  <User className="w-5 h-5" />
                </div>
                <div
                  className={`flex-1 ${
                    entry.speaker === "person1" ? "text-left" : "text-right"
                  }`}
                >
                  <div
                    className={`inline-block rounded-lg px-4 py-2 ${
                      entry.speaker === "person1"
                        ? "bg-blue-50 text-blue-900"
                        : "bg-green-50 text-green-900"
                    }`}
                  >
                    <p className="text-sm font-medium mb-1">
                      {entry.originalText}
                    </p>
                    <p className="text-xs text-gray-600">
                      {entry.translatedText}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Current Listening Text */}
        {activeListener && currentText && (
          <div className="mb-4 p-4 glass rounded-xl border border-yellow-300/30">
            <p className="text-sm text-white">
              <span className="font-medium">Listening:</span> {currentText}
            </p>
          </div>
        )}

        {/* Microphone Buttons */}
        <div className="grid grid-cols-2 gap-4">
          {/* Person 1 Microphone */}
          <div className="text-center">
            <p className="text-sm font-medium text-white/90 mb-2">
              {person1Lang?.name || "Person 1"}
            </p>
            <button
              onClick={() =>
                activeListener === "person1"
                  ? stopListening()
                  : startListening("person1")
              }
              disabled={
                !person1Lang ||
                !person2Lang ||
                isTranslating ||
                activeListener === "person2"
              }
              className={`w-full py-4 rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                activeListener === "person1"
                  ? "bg-red-600 hover:bg-red-700 text-white animate-pulse"
                  : "bg-blue-600 hover:bg-blue-700 text-white"
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                {activeListener === "person1" ? (
                  <>
                    <Square className="w-5 h-5" />
                    <span>Stop</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-5 h-5" />
                    <span>Speak</span>
                  </>
                )}
              </div>
            </button>
          </div>

          {/* Person 2 Microphone */}
          <div className="text-center">
            <p className="text-sm font-medium text-gray-700 mb-2">
              {person2Lang?.name || "Person 2"}
            </p>
            <button
              onClick={() =>
                activeListener === "person2"
                  ? stopListening()
                  : startListening("person2")
              }
              disabled={
                !person1Lang ||
                !person2Lang ||
                isTranslating ||
                activeListener === "person1"
              }
              className={`w-full py-4 rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                activeListener === "person2"
                  ? "bg-red-600 hover:bg-red-700 text-white animate-pulse"
                  : "bg-green-600 hover:bg-green-700 text-white"
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                {activeListener === "person2" ? (
                  <>
                    <Square className="w-5 h-5" />
                    <span>Stop</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-5 h-5" />
                    <span>Speak</span>
                  </>
                )}
              </div>
            </button>
          </div>
        </div>

        {isTranslating && (
          <div className="mt-4 flex items-center justify-center gap-2 text-white">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Translating...</span>
          </div>
        )}
      </div>
    </div>
  );
}
