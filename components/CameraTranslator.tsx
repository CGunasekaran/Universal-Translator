"use client";

import { useState, useRef } from "react";
import { Camera, Upload, X, Languages, Loader2, Copy } from "lucide-react";
import LanguageSelector from "./LanguageSelector";
import { Language } from "@/types";
import toast from "react-hot-toast";
import { TranslationService } from "@/lib/translation-service";

export default function CameraTranslator() {
  const [sourceLanguage, setSourceLanguage] = useState<Language | null>(null);
  const [targetLanguage, setTargetLanguage] = useState<Language | null>(null);
  const [image, setImage] = useState<string | null>(null);
  const [extractedText, setExtractedText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast.error("File size must be less than 10MB");
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target?.result as string);
        processImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const processImage = async (imageData: string) => {
    setIsProcessing(true);
    setExtractedText("");
    setTranslatedText("");

    try {
      // Simulate OCR processing (in production, use Tesseract.js or Google Vision API)
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Mock extracted text
      const mockText =
        "Hello, this is sample text extracted from the image. In a real implementation, this would use OCR technology like Tesseract.js or Google Cloud Vision API to extract text from images.";

      setExtractedText(mockText);
      toast.success("Text extracted successfully!");
    } catch (error) {
      toast.error("Failed to extract text from image");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleTranslate = async () => {
    if (!extractedText || !targetLanguage) {
      toast.error("Please extract text and select a target language");
      return;
    }

    setIsTranslating(true);
    try {
      const result = await TranslationService.translate(
        extractedText,
        sourceLanguage?.code || "auto",
        targetLanguage.code
      );
      setTranslatedText(result);
    } catch (error) {
      toast.error("Translation failed");
    } finally {
      setIsTranslating(false);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  const handleClear = () => {
    setImage(null);
    setExtractedText("");
    setTranslatedText("");
    if (fileInputRef.current) fileInputRef.current.value = "";
    if (cameraInputRef.current) cameraInputRef.current.value = "";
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
      {!image && (
        <div className="glass p-12 rounded-3xl shadow-2xl">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-3xl mx-auto shadow-2xl">
              <Camera className="w-12 h-12 text-white" />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Upload or Capture Image
              </h3>
              <p className="text-white/70">
                Take a photo or upload an image containing text to translate
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => cameraInputRef.current?.click()}
                className="px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold rounded-2xl transition-all shadow-lg hover:scale-105 flex items-center justify-center gap-3"
              >
                <Camera className="w-5 h-5" />
                Take Photo
              </button>

              <button
                onClick={() => fileInputRef.current?.click()}
                className="px-8 py-4 glass hover:bg-white/20 text-white font-semibold rounded-2xl transition-all shadow-lg hover:scale-105 flex items-center justify-center gap-3"
              >
                <Upload className="w-5 h-5" />
                Upload Image
              </button>
            </div>

            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileUpload}
              className="hidden"
            />
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />

            <p className="text-sm text-white/50">
              Supported formats: JPG, PNG, WEBP (Max 10MB)
            </p>
          </div>
        </div>
      )}

      {/* Image Preview & Results */}
      {image && (
        <div className="space-y-6">
          {/* Image Preview */}
          <div className="glass p-6 rounded-3xl shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">Uploaded Image</h3>
              <button
                onClick={handleClear}
                className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-xl transition-all flex items-center gap-2"
              >
                <X className="w-4 h-4" />
                Clear
              </button>
            </div>
            <div className="relative rounded-2xl overflow-hidden bg-black/20">
              <img
                src={image}
                alt="Uploaded"
                className="w-full h-auto max-h-96 object-contain"
              />
            </div>
          </div>

          {/* Processing Status */}
          {isProcessing && (
            <div className="glass p-8 rounded-3xl shadow-2xl text-center">
              <Loader2 className="w-12 h-12 text-white animate-spin mx-auto mb-4" />
              <p className="text-white text-lg">
                Extracting text from image...
              </p>
            </div>
          )}

          {/* Extracted Text */}
          {extractedText && (
            <div className="glass p-6 rounded-3xl shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white">Extracted Text</h3>
                <button
                  onClick={() => handleCopy(extractedText)}
                  className="px-4 py-2 glass hover:bg-white/20 text-white rounded-xl transition-all flex items-center gap-2"
                >
                  <Copy className="w-4 h-4" />
                  Copy
                </button>
              </div>
              <div className="glass p-4 rounded-2xl">
                <p className="text-white whitespace-pre-wrap">
                  {extractedText}
                </p>
              </div>

              {/* Translate Button */}
              <button
                onClick={handleTranslate}
                disabled={isTranslating || !targetLanguage}
                className="w-full mt-4 px-6 py-4 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 disabled:from-gray-500 disabled:to-gray-600 text-white font-semibold rounded-2xl transition-all shadow-lg disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {isTranslating ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Translating...
                  </>
                ) : (
                  <>
                    <Languages className="w-5 h-5" />
                    Translate Text
                  </>
                )}
              </button>
            </div>
          )}

          {/* Translated Text */}
          {translatedText && (
            <div className="glass p-6 rounded-3xl shadow-2xl border-2 border-green-500/30">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white">Translation</h3>
                <button
                  onClick={() => handleCopy(translatedText)}
                  className="px-4 py-2 bg-green-500/20 hover:bg-green-500/30 text-green-300 rounded-xl transition-all flex items-center gap-2"
                >
                  <Copy className="w-4 h-4" />
                  Copy
                </button>
              </div>
              <div className="glass p-4 rounded-2xl bg-green-500/10">
                <p className="text-white whitespace-pre-wrap text-lg">
                  {translatedText}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Info */}
      <div className="glass p-6 rounded-2xl border border-blue-400/20 bg-blue-400/5">
        <div className="flex gap-4">
          <div className="text-blue-400 text-2xl">ℹ️</div>
          <div>
            <h3 className="font-semibold text-white mb-2">How it works</h3>
            <ul className="text-white/70 text-sm space-y-1">
              <li>• Upload or capture an image containing text</li>
              <li>• OCR technology extracts text from the image</li>
              <li>• Select target language and translate</li>
              <li>• Works with signs, menus, documents, and more</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
