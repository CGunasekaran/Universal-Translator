"use client";

import { useState } from "react";
import { Download, Check, Trash2, HardDrive } from "lucide-react";
import { languages } from "@/data/languages";
import toast from "react-hot-toast";

interface LanguagePack {
  code: string;
  name: string;
  size: string;
  downloaded: boolean;
  downloadDate?: string;
}

export default function OfflineMode() {
  const [languagePacks, setLanguagePacks] = useState<LanguagePack[]>(
    languages.map((lang) => ({
      code: lang.code,
      name: lang.name,
      size: `${(Math.random() * 50 + 10).toFixed(1)} MB`,
      downloaded: false,
    }))
  );

  const [downloading, setDownloading] = useState<string | null>(null);

  const handleDownload = async (code: string) => {
    setDownloading(code);

    // Simulate download
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setLanguagePacks((packs) =>
      packs.map((pack) =>
        pack.code === code
          ? {
              ...pack,
              downloaded: true,
              downloadDate: new Date().toLocaleDateString(),
            }
          : pack
      )
    );

    setDownloading(null);
    toast.success("Language pack downloaded successfully!");
  };

  const handleDelete = (code: string) => {
    setLanguagePacks((packs) =>
      packs.map((pack) =>
        pack.code === code
          ? { ...pack, downloaded: false, downloadDate: undefined }
          : pack
      )
    );
    toast.success("Language pack removed");
  };

  const downloadedPacks = languagePacks.filter((pack) => pack.downloaded);
  const totalSize = downloadedPacks.reduce(
    (sum, pack) => sum + parseFloat(pack.size),
    0
  );

  return (
    <div className="space-y-8">
      {/* Stats */}
      <div className="glass p-8 rounded-3xl shadow-2xl">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 bg-gradient-to-br from-indigo-400 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
            <HardDrive className="w-7 h-7 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Storage Usage</h2>
            <p className="text-white/70">Manage your offline language packs</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass p-6 rounded-2xl border border-white/10">
            <div className="text-3xl font-bold text-white mb-2">
              {downloadedPacks.length}
            </div>
            <div className="text-white/70">Downloaded Packs</div>
          </div>
          <div className="glass p-6 rounded-2xl border border-white/10">
            <div className="text-3xl font-bold text-white mb-2">
              {totalSize.toFixed(1)} MB
            </div>
            <div className="text-white/70">Total Size</div>
          </div>
          <div className="glass p-6 rounded-2xl border border-white/10">
            <div className="text-3xl font-bold text-white mb-2">
              {languagePacks.length - downloadedPacks.length}
            </div>
            <div className="text-white/70">Available Packs</div>
          </div>
        </div>
      </div>

      {/* Downloaded Packs */}
      {downloadedPacks.length > 0 && (
        <div className="glass p-8 rounded-3xl shadow-2xl">
          <h2 className="text-2xl font-bold text-white mb-6">
            Downloaded Language Packs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {downloadedPacks.map((pack) => {
              const lang = languages.find((l) => l.code === pack.code);
              return (
                <div
                  key={pack.code}
                  className="glass p-6 rounded-2xl border border-white/10 hover:bg-white/10 transition-all"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl">{lang?.flag}</span>
                    <div className="flex-1">
                      <div className="font-semibold text-white">
                        {pack.name}
                      </div>
                      <div className="text-sm text-white/60">{pack.size}</div>
                    </div>
                    <Check className="w-5 h-5 text-green-400" />
                  </div>
                  <div className="text-xs text-white/50 mb-3">
                    Downloaded: {pack.downloadDate}
                  </div>
                  <button
                    onClick={() => handleDelete(pack.code)}
                    className="w-full px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-xl flex items-center justify-center gap-2 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                    Remove
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Available Packs */}
      <div className="glass p-8 rounded-3xl shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-6">
          Available Language Packs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {languagePacks
            .filter((pack) => !pack.downloaded)
            .map((pack) => {
              const lang = languages.find((l) => l.code === pack.code);
              const isDownloading = downloading === pack.code;

              return (
                <div
                  key={pack.code}
                  className="glass p-6 rounded-2xl border border-white/10 hover:bg-white/10 transition-all"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl">{lang?.flag}</span>
                    <div className="flex-1">
                      <div className="font-semibold text-white">
                        {pack.name}
                      </div>
                      <div className="text-sm text-white/60">{pack.size}</div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDownload(pack.code)}
                    disabled={isDownloading}
                    className="w-full px-4 py-2 bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Download
                      className={`w-4 h-4 ${
                        isDownloading ? "animate-bounce" : ""
                      }`}
                    />
                    {isDownloading ? "Downloading..." : "Download"}
                  </button>
                </div>
              );
            })}
        </div>
      </div>

      {/* Info */}
      <div className="glass p-6 rounded-2xl border border-yellow-400/20 bg-yellow-400/5">
        <div className="flex gap-4">
          <div className="text-yellow-400 text-2xl">💡</div>
          <div>
            <h3 className="font-semibold text-white mb-2">
              About Offline Mode
            </h3>
            <p className="text-white/70 text-sm">
              Download language packs to use the translator without an internet
              connection. Note: Offline mode provides basic translations and may
              have reduced accuracy compared to online mode. Voice features
              require internet connectivity.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
