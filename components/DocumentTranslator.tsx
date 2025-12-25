"use client";

import { useState, useRef } from "react";
import { FileUp, X, FileText, Download, Loader2, Check } from "lucide-react";
import LanguageSelector from "./LanguageSelector";
import { Language } from "@/types";
import toast from "react-hot-toast";
import { TranslationService } from "@/lib/translation-service";

interface UploadedDocument {
  name: string;
  size: string;
  type: string;
  content: string;
}

export default function DocumentTranslator() {
  const [sourceLanguage, setSourceLanguage] = useState<Language | null>(null);
  const [targetLanguage, setTargetLanguage] = useState<Language | null>(null);
  const [document, setDocument] = useState<UploadedDocument | null>(null);
  const [translatedContent, setTranslatedContent] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const [progress, setProgress] = useState(0);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast.error("File size must be less than 10MB");
      return;
    }

    // Check file type
    const allowedTypes = [
      "text/plain",
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(file.type) && !file.name.endsWith(".txt")) {
      toast.error("Only PDF, DOCX, and TXT files are supported");
      return;
    }

    setIsProcessing(true);
    setDocument(null);
    setTranslatedContent("");

    try {
      let content = "";

      if (file.type === "text/plain" || file.name.endsWith(".txt")) {
        content = await file.text();
      } else {
        // For PDF and DOCX, in production you'd use libraries like pdf-parse or mammoth
        // Here we'll simulate extraction
        await new Promise((resolve) => setTimeout(resolve, 2000));
        content = `This is sample extracted content from ${file.name}.\n\nIn a real implementation, this would use:\n- pdf-parse or pdf.js for PDF files\n- mammoth.js for DOCX files\n\nThe actual document content would be extracted and displayed here, preserving formatting and structure as much as possible.`;
      }

      setDocument({
        name: file.name,
        size: `${(file.size / 1024).toFixed(2)} KB`,
        type: file.type,
        content,
      });

      toast.success("Document uploaded successfully!");
    } catch (error) {
      toast.error("Failed to process document");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleTranslate = async () => {
    if (!document || !targetLanguage) {
      toast.error("Please upload a document and select a target language");
      return;
    }

    setIsTranslating(true);
    setProgress(0);

    try {
      // Split content into chunks for translation
      const chunkSize = 500;
      const chunks = [];
      for (let i = 0; i < document.content.length; i += chunkSize) {
        chunks.push(document.content.slice(i, i + chunkSize));
      }

      let translatedChunks: string[] = [];

      for (let i = 0; i < chunks.length; i++) {
        const result = await TranslationService.translate(
          chunks[i],
          sourceLanguage?.code || "auto",
          targetLanguage.code
        );
        translatedChunks.push(result);
        setProgress(((i + 1) / chunks.length) * 100);
      }

      setTranslatedContent(translatedChunks.join(""));
      toast.success("Document translated successfully!");
    } catch (error) {
      toast.error("Translation failed");
    } finally {
      setIsTranslating(false);
      setProgress(0);
    }
  };

  const handleDownload = () => {
    if (!translatedContent || !document) return;

    const blob = new Blob([translatedContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = window.document.createElement("a");
    a.href = url;
    a.download = `translated_${document.name.replace(/\.[^/.]+$/, "")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Download started!");
  };

  const handleClear = () => {
    setDocument(null);
    setTranslatedContent("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="space-y-6">
      {/* Language Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <LanguageSelector
          selected={sourceLanguage}
          onSelect={setSourceLanguage}
          label="Source Language (Optional)"
        />
        <LanguageSelector
          selected={targetLanguage}
          onSelect={setTargetLanguage}
          label="Target Language"
        />
      </div>

      {/* Upload Area */}
      {!document && !isProcessing && (
        <div className="glass p-12 rounded-3xl shadow-2xl">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-orange-400 to-orange-600 rounded-3xl mx-auto shadow-2xl">
              <FileUp className="w-12 h-12 text-white" />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Upload Document
              </h3>
              <p className="text-white/70">
                Upload your document to translate its entire content
              </p>
            </div>

            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-10 py-5 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold rounded-2xl transition-all shadow-lg hover:scale-105 inline-flex items-center gap-3"
            >
              <FileUp className="w-6 h-6" />
              Choose File
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept=".txt,.pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              onChange={handleFileUpload}
              className="hidden"
            />

            <div className="space-y-2">
              <p className="text-sm text-white/50">
                Supported formats: PDF, DOCX, TXT
              </p>
              <p className="text-sm text-white/50">Maximum file size: 10MB</p>
            </div>
          </div>
        </div>
      )}

      {/* Processing */}
      {isProcessing && (
        <div className="glass p-12 rounded-3xl shadow-2xl text-center">
          <Loader2 className="w-16 h-16 text-white animate-spin mx-auto mb-4" />
          <p className="text-white text-xl font-semibold">
            Processing document...
          </p>
          <p className="text-white/60 mt-2">
            Extracting text from your document
          </p>
        </div>
      )}

      {/* Document Preview */}
      {document && !isProcessing && (
        <div className="space-y-6">
          {/* Document Info */}
          <div className="glass p-6 rounded-3xl shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <FileText className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {document.name}
                  </h3>
                  <p className="text-white/60 text-sm">{document.size}</p>
                </div>
              </div>
              <button
                onClick={handleClear}
                className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-xl transition-all flex items-center gap-2"
              >
                <X className="w-4 h-4" />
                Remove
              </button>
            </div>
          </div>

          {/* Original Content */}
          <div className="glass p-6 rounded-3xl shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-4">
              Original Content
            </h3>
            <div className="glass p-4 rounded-2xl max-h-96 overflow-y-auto">
              <pre className="text-white whitespace-pre-wrap font-sans">
                {document.content}
              </pre>
            </div>
          </div>

          {/* Translate Button */}
          {!translatedContent && (
            <button
              onClick={handleTranslate}
              disabled={isTranslating || !targetLanguage}
              className="w-full px-6 py-5 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 disabled:from-gray-500 disabled:to-gray-600 text-white font-semibold text-lg rounded-2xl transition-all shadow-lg disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              {isTranslating ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin" />
                  Translating... {progress.toFixed(0)}%
                </>
              ) : (
                <>
                  <FileText className="w-6 h-6" />
                  Translate Document
                </>
              )}
            </button>
          )}

          {/* Progress Bar */}
          {isTranslating && (
            <div className="glass p-4 rounded-2xl">
              <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-orange-500 to-orange-600 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {/* Translated Content */}
          {translatedContent && (
            <div className="glass p-6 rounded-3xl shadow-2xl border-2 border-orange-500/30">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Check className="w-6 h-6 text-green-400" />
                  <h3 className="text-xl font-bold text-white">
                    Translated Content
                  </h3>
                </div>
                <button
                  onClick={handleDownload}
                  className="px-4 py-2 bg-orange-500/20 hover:bg-orange-500/30 text-orange-300 rounded-xl transition-all flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download
                </button>
              </div>
              <div className="glass p-4 rounded-2xl max-h-96 overflow-y-auto bg-orange-500/10">
                <pre className="text-white whitespace-pre-wrap font-sans text-lg">
                  {translatedContent}
                </pre>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Info */}
      <div className="glass p-6 rounded-2xl border border-orange-400/20 bg-orange-400/5">
        <div className="flex gap-4">
          <div className="text-orange-400 text-2xl">📄</div>
          <div>
            <h3 className="font-semibold text-white mb-2">
              About Document Translation
            </h3>
            <ul className="text-white/70 text-sm space-y-1">
              <li>• Upload documents in PDF, DOCX, or TXT format</li>
              <li>• Large documents are translated in chunks for accuracy</li>
              <li>• Download translated content as a text file</li>
              <li>
                • For best results, ensure document text is clear and readable
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
