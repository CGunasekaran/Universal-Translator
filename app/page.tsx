import Link from "next/link";
import {
  Languages,
  MessageSquare,
  Mic,
  FileText,
  Globe,
  Zap,
  Shield,
  ArrowRight,
  Camera,
  Download,
  BookOpen,
  FileUp,
  ChromeIcon as BrowserIcon,
} from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-pink-500/20 to-blue-600/20 backdrop-blur-3xl"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-24 h-24 glass rounded-3xl mb-8 animate-float shadow-2xl">
              <Languages className="w-14 h-14 text-white" />
            </div>
            <h1 className="text-6xl md:text-7xl font-bold mb-6 text-white drop-shadow-2xl">
              Universal Translator
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-3xl mx-auto drop-shadow-lg">
              Break language barriers instantly with AI-powered text and voice
              translation in 100+ languages ✨
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/text-translator"
                className="group inline-flex items-center gap-2 px-10 py-5 glass hover:bg-white/20 text-white font-bold rounded-2xl transition-all shadow-2xl hover:shadow-white/20 hover:scale-105"
              >
                <FileText className="w-6 h-6 group-hover:scale-110 transition-transform" />
                Text Translator
              </Link>
              <Link
                href="/voice-translator"
                className="group inline-flex items-center gap-2 px-10 py-5 bg-white/90 backdrop-blur text-purple-700 font-bold rounded-2xl hover:bg-white transition-all shadow-2xl hover:scale-105"
              >
                <Mic className="w-6 h-6 group-hover:scale-110 transition-transform" />
                Voice Translator
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white drop-shadow-lg mb-4">
              Why Choose Universal Translator?
            </h2>
            <p className="text-xl text-white/80">
              Powered by advanced AI for accurate, instant translations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass p-8 rounded-2xl hover:bg-white/20 transition-all group hover:scale-105 shadow-xl">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 text-center">
                Instant Translation
              </h3>
              <p className="text-white/80 text-center">
                Get real-time translations in milliseconds with high accuracy
              </p>
            </div>

            <div className="glass p-8 rounded-2xl hover:bg-white/20 transition-all group hover:scale-105 shadow-xl">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 text-center">
                100+ Languages
              </h3>
              <p className="text-white/80 text-center">
                Support for all major world languages and regional dialects
              </p>
            </div>

            <div className="glass p-8 rounded-2xl hover:bg-white/20 transition-all group hover:scale-105 shadow-xl">
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 text-center">
                Privacy First
              </h3>
              <p className="text-white/80 text-center">
                Your translations are processed securely and never stored
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Translation Modes */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white drop-shadow-lg mb-4">
              Powerful Translation Features
            </h2>
            <p className="text-xl text-white/80">
              Everything you need to communicate across languages
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Text Translation */}
            <Link
              href="/text-translator"
              className="group glass p-8 rounded-3xl hover:bg-white/20 transition-all hover:scale-105 shadow-2xl"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-xl">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Text Translation
              </h3>
              <p className="text-white/80 mb-4">
                Type or paste text to translate instantly with support for 5000
                characters
              </p>
              <div className="flex items-center text-white font-semibold">
                Try it now
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
              </div>
            </Link>

            {/* Voice Translation */}
            <Link
              href="/voice-translator"
              className="group glass p-8 rounded-3xl hover:bg-white/20 transition-all hover:scale-105 shadow-2xl"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 via-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-xl">
                <Mic className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Voice Translation
              </h3>
              <p className="text-white/80 mb-4">
                Speak naturally and hear translations in real-time with natural
                voice output
              </p>
              <div className="flex items-center text-white font-semibold">
                Start speaking
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
              </div>
            </Link>

            {/* Conversation Mode */}
            <Link
              href="/conversation"
              className="group glass p-8 rounded-3xl hover:bg-white/20 transition-all hover:scale-105 shadow-2xl"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-pink-400 via-pink-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-xl">
                <MessageSquare className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Conversation Mode
              </h3>
              <p className="text-white/80 mb-4">
                Two-way real-time translation for seamless face-to-face
                conversations
              </p>
              <div className="flex items-center text-white font-semibold">
                Start conversation
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
              </div>
            </Link>

            {/* Camera Translation */}
            <Link
              href="/camera"
              className="group glass p-8 rounded-3xl hover:bg-white/20 transition-all hover:scale-105 shadow-2xl"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 via-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-xl">
                <Camera className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Camera Translation
              </h3>
              <p className="text-white/80 mb-4">
                Take photos of signs, menus, or documents and get instant OCR
                translations
              </p>
              <div className="flex items-center text-white font-semibold">
                Scan & translate
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
              </div>
            </Link>

            {/* Document Translation */}
            <Link
              href="/documents"
              className="group glass p-8 rounded-3xl hover:bg-white/20 transition-all hover:scale-105 shadow-2xl"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-orange-400 via-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-xl">
                <FileUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Document Translation
              </h3>
              <p className="text-white/80 mb-4">
                Upload PDF, DOCX, or TXT files and get complete document
                translations
              </p>
              <div className="flex items-center text-white font-semibold">
                Upload file
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
              </div>
            </Link>

            {/* Phrasebook */}
            <Link
              href="/phrasebook"
              className="group glass p-8 rounded-3xl hover:bg-white/20 transition-all hover:scale-105 shadow-2xl"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 via-cyan-500 to-cyan-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-xl">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Phrasebook</h3>
              <p className="text-white/80 mb-4">
                Access common phrases organized by category for quick reference
                while traveling
              </p>
              <div className="flex items-center text-white font-semibold">
                Browse phrases
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
              </div>
            </Link>

            {/* Voice Profile */}
            <Link
              href="/voice-profile"
              className="group glass p-8 rounded-3xl hover:bg-white/20 transition-all hover:scale-105 shadow-2xl"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-pink-400 via-pink-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-xl">
                <Mic className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Voice Profile
              </h3>
              <p className="text-white/80 mb-4">
                Clone your voice and use it for translations with ElevenLabs API
              </p>
              <div className="flex items-center text-white font-semibold">
                Setup voice
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
              </div>
            </Link>

            {/* Offline Mode */}
            <Link
              href="/offline"
              className="group glass p-8 rounded-3xl hover:bg-white/20 transition-all hover:scale-105 shadow-2xl"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-400 via-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-xl">
                <Download className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Offline Mode
              </h3>
              <p className="text-white/80 mb-4">
                Download language packs and translate without internet
                connection
              </p>
              <div className="flex items-center text-white font-semibold">
                Download packs
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
              </div>
            </Link>

            {/* Browser Extension */}
            <Link
              href="/extension"
              className="group glass p-8 rounded-3xl hover:bg-white/20 transition-all hover:scale-105 shadow-2xl"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-xl">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Browser Extension
              </h3>
              <p className="text-white/80 mb-4">
                Translate any webpage instantly with our browser extension
              </p>
              <div className="flex items-center text-white font-semibold">
                Get extension
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 relative">
        <div className="glass p-12 rounded-3xl max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold mb-2 text-white drop-shadow-lg">
                100+
              </div>
              <div className="text-white/80 text-lg">Languages</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2 text-white drop-shadow-lg">
                99%
              </div>
              <div className="text-white/80 text-lg">Accuracy</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2 text-white drop-shadow-lg">
                &lt;1s
              </div>
              <div className="text-white/80 text-lg">Translation Time</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2 text-white drop-shadow-lg">
                24/7
              </div>
              <div className="text-white/80 text-lg">Availability</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass p-16 rounded-3xl shadow-2xl">
            <h2 className="text-5xl font-bold text-white mb-6 drop-shadow-lg">
              Ready to Break Language Barriers?
            </h2>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              Start translating now - completely free, no registration required
              🚀
            </p>
            <Link
              href="/text-translator"
              className="inline-flex items-center gap-3 px-10 py-5 bg-white text-purple-700 font-bold text-lg rounded-2xl hover:bg-white/90 transition-all shadow-2xl hover:scale-105"
            >
              Get Started Free
              <ArrowRight className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
