"use client";

import { useState, useEffect } from "react";
import { Translation } from "@/types";
import { StorageService } from "@/lib/storage";
import { Volume2, Trash2, Search, Filter, Calendar } from "lucide-react";
import { TextToSpeechService } from "@/lib/text-to-speech";
import toast from "react-hot-toast";

type FilterMode = "all" | "text" | "voice" | "conversation";

export default function TranslationHistory() {
  const [translations, setTranslations] = useState<Translation[]>([]);
  const [filteredTranslations, setFilteredTranslations] = useState<
    Translation[]
  >([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterMode, setFilterMode] = useState<FilterMode>("all");

  useEffect(() => {
    loadHistory();
    TextToSpeechService.initialize();
  }, []);

  useEffect(() => {
    filterTranslations();
  }, [translations, searchQuery, filterMode]);

  const loadHistory = () => {
    const history = StorageService.getTranslationHistory();
    setTranslations(history);
  };

  const filterTranslations = () => {
    let filtered = translations;

    // Filter by mode
    if (filterMode !== "all") {
      filtered = filtered.filter((t) => t.mode === filterMode);
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (t) =>
          t.sourceText.toLowerCase().includes(query) ||
          t.translatedText.toLowerCase().includes(query) ||
          t.sourceLanguage.name.toLowerCase().includes(query) ||
          t.targetLanguage.name.toLowerCase().includes(query)
      );
    }

    setFilteredTranslations(filtered);
  };

  const handleDelete = (id: string) => {
    StorageService.deleteTranslation(id);
    loadHistory();
    toast.success("Translation deleted");
  };

  const handleDeleteAll = () => {
    if (confirm("Are you sure you want to delete all translations?")) {
      StorageService.clearHistory();
      loadHistory();
      toast.success("All translations deleted");
    }
  };

  const handleSpeak = async (text: string, languageCode: string) => {
    try {
      await TextToSpeechService.speak(text, languageCode);
    } catch (error) {
      toast.error("Text-to-speech not available");
    }
  };

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInHours = diffInMs / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    } else {
      return date.toLocaleDateString([], { month: "short", day: "numeric" });
    }
  };

  const getModeColor = (mode: string) => {
    switch (mode) {
      case "text":
        return "bg-blue-100 text-blue-800";
      case "voice":
        return "bg-purple-100 text-purple-800";
      case "conversation":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="glass rounded-2xl shadow-2xl p-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search translations..."
                className="w-full pl-10 pr-4 py-2 glass border border-white/20 rounded-xl focus:ring-2 focus:ring-white/40 focus:border-transparent text-white placeholder-white/60"
              />
            </div>
          </div>

          {/* Mode Filter */}
          <div className="flex gap-2">
            {(["all", "text", "voice", "conversation"] as FilterMode[]).map(
              (mode) => (
                <button
                  key={mode}
                  onClick={() => setFilterMode(mode)}
                  className={`px-4 py-2 rounded-xl font-medium transition-all ${
                    filterMode === mode
                      ? "glass border-2 border-white/40 text-white shadow-lg"
                      : "glass hover:bg-white/20 text-white/80"
                  }`}
                >
                  {mode.charAt(0).toUpperCase() + mode.slice(1)}
                </button>
              )
            )}
          </div>

          {/* Delete All */}
          {translations.length > 0 && (
            <button
              onClick={handleDeleteAll}
              className="px-4 py-2 glass hover:bg-red-500/30 text-white rounded-xl transition-all border border-red-400/40"
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="text-sm text-gray-600">
        Showing {filteredTranslations.length} of {translations.length}{" "}
        translations
      </div>

      {/* History List */}
      <div className="space-y-4">
        {filteredTranslations.length === 0 ? (
          <div className="glass rounded-2xl shadow-2xl p-12 text-center">
            <p className="text-white/70">
              {translations.length === 0
                ? "No translations yet. Start translating to build your history!"
                : "No translations match your search."}
            </p>
          </div>
        ) : (
          filteredTranslations.map((translation) => (
            <div
              key={translation.id}
              className="glass rounded-2xl shadow-2xl p-6 hover:bg-white/20 transition-all hover:scale-[1.02]"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1 space-y-3">
                  {/* Header */}
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-2xl">
                      {translation.sourceLanguage.flag}
                    </span>
                    <span className="text-sm font-medium text-gray-700">
                      {translation.sourceLanguage.name}
                    </span>
                    <span className="text-gray-400">→</span>
                    <span className="text-2xl">
                      {translation.targetLanguage.flag}
                    </span>
                    <span className="text-sm font-medium text-gray-700">
                      {translation.targetLanguage.name}
                    </span>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${getModeColor(
                        translation.mode
                      )}`}
                    >
                      {translation.mode}
                    </span>
                  </div>

                  {/* Source Text */}
                  <div className="space-y-1">
                    <div className="flex items-start gap-2">
                      <p className="text-gray-900 flex-1">
                        {translation.sourceText}
                      </p>
                      <button
                        onClick={() =>
                          handleSpeak(
                            translation.sourceText,
                            translation.sourceLanguage.code
                          )
                        }
                        className="p-1 hover:bg-gray-100 rounded transition-colors"
                      >
                        <Volume2 className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </div>

                  {/* Translated Text */}
                  <div className="space-y-1 pt-2 border-t border-gray-100">
                    <div className="flex items-start gap-2">
                      <p className="text-blue-900 font-medium flex-1">
                        {translation.translatedText}
                      </p>
                      <button
                        onClick={() =>
                          handleSpeak(
                            translation.translatedText,
                            translation.targetLanguage.code
                          )
                        }
                        className="p-1 hover:bg-gray-100 rounded transition-colors"
                      >
                        <Volume2 className="w-4 h-4 text-blue-600" />
                      </button>
                    </div>
                  </div>

                  {/* Timestamp */}
                  <div className="flex items-center gap-2 text-xs text-white/60">
                    <Calendar className="w-3 h-3" />
                    {formatDate(translation.timestamp)}
                  </div>
                </div>

                {/* Delete Button */}
                <button
                  onClick={() => handleDelete(translation.id)}
                  className="p-2 text-red-300 hover:bg-red-500/20 rounded-lg transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
