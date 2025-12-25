"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Menu,
  X,
  Languages,
  Home,
  FileText,
  Mic,
  MessageCircle,
  Clock,
} from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const mainNavigation = [
    { name: "Home", href: "/", icon: Home },
    { name: "Text", href: "/text-translator", icon: FileText },
    { name: "Voice", href: "/voice-translator", icon: Mic },
    { name: "Conversation", href: "/conversation", icon: MessageCircle },
    { name: "History", href: "/history", icon: Clock },
  ];

  return (
    <header className="sticky top-0 z-[100] glass backdrop-blur-xl border-b border-white/20 shadow-lg">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all group-hover:scale-105">
              <Languages className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white drop-shadow-lg hidden lg:inline">
              Universal Translator
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {mainNavigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-white/90 hover:text-white transition-all font-medium hover:scale-105 relative group flex items-center gap-2"
                >
                  <Icon className="w-4 h-4" />
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white/80 group-hover:w-full transition-all duration-300"></span>
                </Link>
              );
            })}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/20">
            <div className="flex flex-col space-y-2">
              {mainNavigation.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-white/90 hover:text-white transition-colors font-medium px-4 py-2 hover:bg-white/10 rounded-lg flex items-center gap-3"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Icon className="w-5 h-5" />
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
