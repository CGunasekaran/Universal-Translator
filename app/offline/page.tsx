import OfflineMode from "@/components/OfflineMode";

export default function OfflinePage() {
  return (
    <main className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="glass p-8 rounded-3xl mb-8 shadow-2xl">
          <h1 className="text-4xl font-bold text-white mb-4">Offline Mode</h1>
          <p className="text-white/80 text-lg">
            Download language packs to translate without internet connection
          </p>
        </div>
        <OfflineMode />
      </div>
    </main>
  );
}
