import ConversationMode from "@/components/ConversationMode";
import { MessageSquare } from "lucide-react";

export default function ConversationPage() {
  return (
    <main className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="flex items-center gap-4 justify-center mb-4">
            <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center shadow-xl">
              <MessageSquare className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-5xl font-bold text-white drop-shadow-lg">
              Conversation Mode
            </h1>
          </div>
          <p className="text-white/90 text-lg">
            Have a real-time conversation with instant translation 💬
          </p>
        </div>

        {/* Conversation Mode */}
        <ConversationMode />
      </div>
    </main>
  );
}
