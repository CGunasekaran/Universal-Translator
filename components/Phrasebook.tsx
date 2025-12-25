"use client";

import { useState } from "react";
import { Search, Volume2, Copy, BookOpen } from "lucide-react";
import LanguageSelector from "./LanguageSelector";
import { Language } from "@/types";
import { commonPhrases, phraseCategories } from "@/data/common-phrases";
import toast from "react-hot-toast";
import { TranslationService } from "@/lib/translation-service";
import { TextToSpeechService } from "@/lib/text-to-speech";

export default function Phrasebook() {
  const [targetLanguage, setTargetLanguage] = useState<Language | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [translations, setTranslations] = useState<Record<string, string>>({});
  const [loadingPhrases, setLoadingPhrases] = useState<Set<string>>(new Set());

  const filteredPhrases = commonPhrases.filter((phrase) => {
    const matchesCategory =
      selectedCategory === "All" || phrase.category === selectedCategory;
    const matchesSearch = phrase.english
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const translatePhrase = async (phraseId: string, text: string) => {
    if (!targetLanguage) {
      toast.error("Please select a target language");
      return;
    }

    setLoadingPhrases((prev) => new Set(prev).add(phraseId));

    try {
      const result = await TranslationService.translate(
        text,
        "en",
        targetLanguage.code
      );
      setTranslations((prev) => ({ ...prev, [phraseId]: result }));
    } catch (error) {
      toast.error("Translation failed");
    } finally {
      setLoadingPhrases((prev) => {
        const newSet = new Set(prev);
        newSet.delete(phraseId);
        return newSet;
      });
    }
  };

  const handleSpeak = (text: string, languageCode: string = "en") => {
    TextToSpeechService.speak(text, languageCode);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="glass p-6 rounded-3xl shadow-2xl space-y-4">
        <LanguageSelector
          selected={targetLanguage}
          onSelect={setTargetLanguage}
          label="Target Language"
        />

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
          <input
            type="text"
            placeholder="Search phrases..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 glass border border-white/10 rounded-2xl text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
          />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory("All")}
            className={`px-4 py-2 rounded-xl font-medium transition-all ${
              selectedCategory === "All"
                ? "bg-cyan-500 text-white shadow-lg"
                : "glass text-white/80 hover:bg-white/20"
            }`}
          >
            All
          </button>
          {phraseCategories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-xl font-medium transition-all ${
                selectedCategory === category
                  ? "bg-cyan-500 text-white shadow-lg"
                  : "glass text-white/80 hover:bg-white/20"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Phrases */}
      {!targetLanguage ? (
        <div className="glass p-12 rounded-3xl shadow-2xl text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-3xl mx-auto mb-6 shadow-2xl">
            <BookOpen className="w-10 h-10 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">
            Select a Language
          </h3>
          <p className="text-white/70">
            Choose your target language to see translated phrases
          </p>
        </div>
      ) : filteredPhrases.length === 0 ? (
        <div className="glass p-12 rounded-3xl shadow-2xl text-center">
          <p className="text-white/70 text-lg">No phrases found</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredPhrases.map((phrase) => {
            const isLoading = loadingPhrases.has(phrase.id);
            const translation = translations[phrase.id];
            const showTranslation = translation || isLoading;

            return (
              <div
                key={phrase.id}
                className="glass p-6 rounded-2xl shadow-xl hover:bg-white/10 transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex-1">
                    {/* Category Badge */}
                    <div className="inline-block px-3 py-1 bg-cyan-500/20 text-cyan-300 text-xs font-semibold rounded-lg mb-2">
                      {phrase.category}
                    </div>

                    {/* English Text */}
                    <div className="flex items-center gap-3 mb-2">
                      <p className="text-white text-lg font-medium">
                        {phrase.english}
                      </p>
                      <button
                        onClick={() => handleSpeak(phrase.english, "en")}
                        className="p-2 glass hover:bg-white/20 rounded-lg transition-all"
                      >
                        <Volume2 className="w-4 h-4 text-white" />
                      </button>
                      <button
                        onClick={() => handleCopy(phrase.english)}
                        className="p-2 glass hover:bg-white/20 rounded-lg transition-all"
                      >
                        <Copy className="w-4 h-4 text-white" />
                      </button>
                    </div>

                    {/* Translation */}
                    {showTranslation && (
                      <div className="glass p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
                        {isLoading ? (
                          <p className="text-white/60 animate-pulse">
                            Translating...
                          </p>
                        ) : (
                          <div className="flex items-center gap-3">
                            <p className="text-white text-lg">{translation}</p>
                            <button
                              onClick={() =>
                                handleSpeak(translation, targetLanguage.code)
                              }
                              className="p-2 glass hover:bg-white/20 rounded-lg transition-all"
                            >
                              <Volume2 className="w-4 h-4 text-white" />
                            </button>
                            <button
                              onClick={() => handleCopy(translation)}
                              className="p-2 glass hover:bg-white/20 rounded-lg transition-all"
                            >
                              <Copy className="w-4 h-4 text-white" />
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Translate Button */}
                  {!showTranslation && (
                    <button
                      onClick={() => translatePhrase(phrase.id, phrase.english)}
                      className="px-6 py-3 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 font-semibold rounded-xl transition-all whitespace-nowrap"
                    >
                      Translate
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Info */}
      <div className="glass p-6 rounded-2xl border border-cyan-400/20 bg-cyan-400/5">
        <div className="flex gap-4">
          <div className="text-cyan-400 text-2xl">💬</div>
          <div>
            <h3 className="font-semibold text-white mb-2">About Phrasebook</h3>
            <p className="text-white/70 text-sm">
              Quick access to common phrases organized by category. Perfect for
              travelers, language learners, and anyone needing quick
              translations of frequently used expressions. Click on any phrase
              to translate it to your target language.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
