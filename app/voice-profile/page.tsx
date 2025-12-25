import VoiceProfile from "@/components/VoiceProfile";

export default function VoiceProfilePage() {
  return (
    <main className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="glass p-8 rounded-3xl mb-8 shadow-2xl">
          <h1 className="text-4xl font-bold text-white mb-4">Voice Profile</h1>
          <p className="text-white/80 text-lg">
            Clone your voice and use it for translations
          </p>
        </div>
        <VoiceProfile />
      </div>
    </main>
  );
}
