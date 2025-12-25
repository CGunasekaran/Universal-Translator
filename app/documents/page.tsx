import DocumentTranslator from "@/components/DocumentTranslator";

export default function DocumentsPage() {
  return (
    <main className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="glass p-8 rounded-3xl mb-8 shadow-2xl">
          <h1 className="text-4xl font-bold text-white mb-4">
            Document Translation
          </h1>
          <p className="text-white/80 text-lg">
            Upload PDF, DOCX, or TXT files and get complete document
            translations
          </p>
        </div>
        <DocumentTranslator />
      </div>
    </main>
  );
}
