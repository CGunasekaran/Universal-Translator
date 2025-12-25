import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function POST(request: NextRequest) {
  try {
    const { text, sourceLang, targetLang } = await request.json();

    if (!text || !targetLang) {
      return NextResponse.json(
        { error: "Missing required parameters" },
        { status: 400 }
      );
    }

    const source = sourceLang === "auto" ? "en" : sourceLang;

    // Try multiple translation services

    // 1. Try Google Translate (unofficial API)
    try {
      const googleUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${source}&tl=${targetLang}&dt=t&q=${encodeURIComponent(
        text
      )}`;
      const googleResponse = await axios.get(googleUrl);

      if (googleResponse.data && googleResponse.data[0]) {
        const translatedText = googleResponse.data[0]
          .map((item: any) => item[0])
          .join("");
        return NextResponse.json({
          translatedText,
          detectedLanguage: googleResponse.data[2] || source,
        });
      }
    } catch (googleError) {
      console.log("Google Translate failed, trying LibreTranslate...");
    }

    // 2. Try LibreTranslate
    try {
      const response = await axios.post("https://libretranslate.de/translate", {
        q: text,
        source: source,
        target: targetLang,
        format: "text",
      });

      return NextResponse.json({
        translatedText: response.data.translatedText,
        detectedLanguage: response.data.detectedLanguage,
      });
    } catch (libreError: any) {
      console.log("LibreTranslate failed, trying MyMemory...");
    }

    // 3. Try MyMemory Translation API
    const myMemoryUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      text
    )}&langpair=${source}|${targetLang}`;
    const myMemoryResponse = await axios.get(myMemoryUrl);

    if (
      myMemoryResponse.data.responseStatus === 200 &&
      myMemoryResponse.data.responseData
    ) {
      return NextResponse.json({
        translatedText: myMemoryResponse.data.responseData.translatedText,
        detectedLanguage: source,
      });
    }

    throw new Error("All translation services failed");
  } catch (error: any) {
    console.error(
      "Translation API error:",
      error.response?.data || error.message
    );
    return NextResponse.json(
      {
        error:
          "Translation failed. Please try a different language pair or check your internet connection.",
      },
      { status: 500 }
    );
  }
}
