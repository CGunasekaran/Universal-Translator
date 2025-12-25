"use client";

import { useState, useRef, useEffect } from "react";
import { Language } from "@/types";
import { languages, popularLanguages, searchLanguages } from "@/data/languages";
import { Search, Star, X } from "lucide-react";
import { StorageService } from "@/lib/storage";

interface LanguageSelectorProps {
  selected: Language | null;
  onSelect: (language: Language) => void;
  label?: string;
  exclude?: string[];
}

export default function LanguageSelector({
  selected,
  onSelect,
  label = "Select Language",
  exclude = [],
}: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setFavorites(StorageService.getFavoriteLanguages());
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredLanguages = searchQuery
    ? searchLanguages(searchQuery).filter(
        (lang) => !exclude.includes(lang.code)
      )
    : languages.filter((lang) => !exclude.includes(lang.code));

  const favoriteLanguages = filteredLanguages.filter((lang) =>
    favorites.includes(lang.code)
  );

  const popularLangs = filteredLanguages.filter(
    (lang) =>
      popularLanguages.includes(lang.code) && !favorites.includes(lang.code)
  );

  const otherLanguages = filteredLanguages.filter(
    (lang) =>
      !popularLanguages.includes(lang.code) && !favorites.includes(lang.code)
  );

  const handleSelect = (language: Language) => {
    onSelect(language);
    setIsOpen(false);
    setSearchQuery("");
  };

  const toggleFavorite = (code: string, event: React.MouseEvent) => {
    event.stopPropagation();

    if (favorites.includes(code)) {
      StorageService.removeFavoriteLanguage(code);
      setFavorites(favorites.filter((c) => c !== code));
    } else {
      StorageService.addFavoriteLanguage(code);
      setFavorites([...favorites, code]);
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <label className="block text-sm font-medium text-white/90 mb-2">
        {label}
      </label>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 glass border border-white/20 rounded-xl flex items-center justify-between hover:bg-white/20 transition-all"
      >
        {selected ? (
          <div className="flex items-center gap-3">
            <span className="text-2xl">{selected.flag}</span>
            <div className="text-left">
              <div className="font-medium text-white">{selected.name}</div>
              <div className="text-sm text-white/70">{selected.nativeName}</div>
            </div>
          </div>
        ) : (
          <span className="text-white/60">Select a language</span>
        )}

        <svg
          className={`w-5 h-5 text-white/60 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 glass border border-white/20 rounded-xl shadow-2xl max-h-96 overflow-hidden backdrop-blur-xl">
          {/* Search */}
          <div className="p-3 border-b border-white/20">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search languages..."
                className="w-full pl-10 pr-10 py-2 glass border border-white/20 rounded-lg focus:ring-2 focus:ring-white/40 focus:border-transparent text-white placeholder-white/60"
                autoFocus
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2"
                >
                  <X className="w-4 h-4 text-white/60 hover:text-white" />
                </button>
              )}
            </div>
          </div>

          {/* Languages List */}
          <div className="overflow-y-auto max-h-80">
            {/* Favorites */}
            {favoriteLanguages.length > 0 && (
              <div>
                <div className="px-4 py-2 glass border-b border-white/10 text-xs font-semibold text-white/80 uppercase tracking-wide">
                  Favorites
                </div>
                {favoriteLanguages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleSelect(lang)}
                    className="w-full px-4 py-3 hover:bg-white/20 flex items-center justify-between group transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{lang.flag}</span>
                      <div className="text-left">
                        <div className="font-medium text-white">
                          {lang.name}
                        </div>
                        <div className="text-sm text-white/70">
                          {lang.nativeName}
                        </div>
                      </div>
                    </div>
                    <div
                      onClick={(e) => toggleFavorite(lang.code, e)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    >
                      <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* Popular */}
            {popularLangs.length > 0 && (
              <div>
                <div className="px-4 py-2 glass border-b border-white/10 text-xs font-semibold text-white/80 uppercase tracking-wide">
                  Popular
                </div>
                {popularLangs.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleSelect(lang)}
                    className="w-full px-4 py-3 hover:bg-blue-50 flex items-center justify-between group transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{lang.flag}</span>
                      <div className="text-left">
                        <div className="font-medium text-gray-900">
                          {lang.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {lang.nativeName}
                        </div>
                      </div>
                    </div>
                    <div
                      onClick={(e) => toggleFavorite(lang.code, e)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    >
                      <Star className="w-5 h-5 text-gray-400 hover:text-yellow-500" />
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* All Languages */}
            {otherLanguages.length > 0 && (
              <div>
                <div className="px-4 py-2 glass border-b border-white/10 text-xs font-semibold text-white/80 uppercase tracking-wide">
                  All Languages
                </div>
                {otherLanguages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleSelect(lang)}
                    className="w-full px-4 py-3 hover:bg-white/20 flex items-center justify-between group transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{lang.flag}</span>
                      <div className="text-left">
                        <div className="font-medium text-white">
                          {lang.name}
                        </div>
                        <div className="text-sm text-white/70">
                          {lang.nativeName}
                        </div>
                      </div>
                    </div>
                    <div
                      onClick={(e) => toggleFavorite(lang.code, e)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    >
                      <Star className="w-5 h-5 text-white/60 hover:text-yellow-400" />
                    </div>
                  </button>
                ))}
              </div>
            )}

            {filteredLanguages.length === 0 && (
              <div className="px-4 py-8 text-center text-white/60">
                No languages found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
