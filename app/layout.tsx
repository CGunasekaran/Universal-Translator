import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { Toaster } from "react-hot-toast";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Universal Translator - Text & Voice Translation",
  description:
    "Free online translator supporting 100+ languages. Translate text and voice instantly with AI-powered accuracy.",
  keywords:
    "translator, translation, voice translator, language translator, free translator, AI translation",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <div className="min-h-screen">{children}</div>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "rgba(255, 255, 255, 0.95)",
              backdropFilter: "blur(10px)",
              color: "#1e293b",
              borderRadius: "12px",
              border: "1px solid rgba(255, 255, 255, 0.3)",
              boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
            },
          }}
        />

        {/* Footer */}
        <footer className="glass border-t border-white/20 text-white mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center space-y-3">
              <p className="text-white/80 text-lg">
                © 2025 Universal Translator. Breaking language barriers
                worldwide. 🌍
              </p>
              <p className="text-white/70 text-sm">
                Developed by{" "}
                <a
                  href="https://gunasekaran-portfolio.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-300 hover:text-blue-200 underline transition-colors"
                >
                  Gunasekaran
                </a>
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
