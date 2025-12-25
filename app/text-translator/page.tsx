import TextTranslator from "@/components/TextTranslator";
import { FileText } from "lucide-react";

export default function TextTranslatorPage() {
  return (
    <main className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="flex items-center gap-4 justify-center mb-4">
            <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center shadow-xl">
              <FileText className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-5xl font-bold text-white drop-shadow-lg">
              Text Translator
            </h1>
          </div>
          <p className="text-white/90 text-lg">
            Translate text between any languages instantly ✨
          </p>
        </div>

        {/* Translator */}
        <TextTranslator />
      </div>
    </main>
  );
}
