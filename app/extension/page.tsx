import { Globe, Chrome, Download, CheckCircle, Star } from "lucide-react";
import Link from "next/link";

export default function ExtensionPage() {
  return (
    <main className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="glass p-8 rounded-3xl mb-8 shadow-2xl text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-3xl mx-auto mb-6 shadow-2xl">
            <Globe className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">
            Browser Extension
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Translate any webpage instantly with our powerful browser extension
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="glass p-6 rounded-2xl shadow-xl hover:bg-white/10 transition-all">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Instant Translation
                </h3>
                <p className="text-white/70">
                  Translate entire webpages or selected text with one click
                </p>
              </div>
            </div>
          </div>

          <div className="glass p-6 rounded-2xl shadow-xl hover:bg-white/10 transition-all">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">
                  100+ Languages
                </h3>
                <p className="text-white/70">
                  Support for all major languages including Tamil, Telugu, and
                  more
                </p>
              </div>
            </div>
          </div>

          <div className="glass p-6 rounded-2xl shadow-xl hover:bg-white/10 transition-all">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Hover Translation
                </h3>
                <p className="text-white/70">
                  Hover over any word or sentence to see instant translations
                </p>
              </div>
            </div>
          </div>

          <div className="glass p-6 rounded-2xl shadow-xl hover:bg-white/10 transition-all">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Privacy Focused
                </h3>
                <p className="text-white/70">
                  No data collection, all translations happen securely
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Download Section */}
        <div className="glass p-10 rounded-3xl shadow-2xl mb-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Download for Your Browser
          </h2>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-2xl transition-all shadow-lg hover:scale-105 flex items-center justify-center gap-3">
              <Chrome className="w-6 h-6" />
              Chrome Web Store
            </button>

            <button className="px-8 py-4 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-semibold rounded-2xl transition-all shadow-lg hover:scale-105 flex items-center justify-center gap-3">
              <Download className="w-6 h-6" />
              Firefox Add-ons
            </button>

            <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white font-semibold rounded-2xl transition-all shadow-lg hover:scale-105 flex items-center justify-center gap-3">
              <Download className="w-6 h-6" />
              Edge Add-ons
            </button>
          </div>

          <p className="text-white/60 text-sm">
            Extension is currently in development. Coming soon!
          </p>
        </div>

        {/* How it Works */}
        <div className="glass p-8 rounded-3xl shadow-2xl mb-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            How It Works
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl mb-4 shadow-lg">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Install</h3>
              <p className="text-white/70">
                Add the extension to your browser from the store
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl mb-4 shadow-lg">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Select</h3>
              <p className="text-white/70">
                Choose your preferred target language
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl mb-4 shadow-lg">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Translate</h3>
              <p className="text-white/70">
                Click the icon to translate any webpage instantly
              </p>
            </div>
          </div>
        </div>

        {/* Use Web App Instead */}
        <div className="glass p-8 rounded-3xl shadow-2xl text-center border-2 border-green-500/30">
          <h3 className="text-2xl font-bold text-white mb-4">
            Try Our Web App Now
          </h3>
          <p className="text-white/70 mb-6">
            While the browser extension is in development, you can use our
            full-featured web application
          </p>
          <Link
            href="/text-translator"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold rounded-2xl transition-all shadow-lg hover:scale-105"
          >
            Launch Web App
            <Globe className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </main>
  );
}
