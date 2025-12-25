import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json();

    if (!text) {
      return NextResponse.json({ error: "Text is required" }, { status: 400 });
    }

    // Using LibreTranslate API to detect language
    const response = await axios.post("https://libretranslate.de/detect", {
      q: text,
    });

    const detections = response.data;

    if (detections && detections.length > 0) {
      return NextResponse.json({
        language: detections[0].language,
        confidence: detections[0].confidence,
      });
    }

    return NextResponse.json(
      { error: "Could not detect language" },
      { status: 500 }
    );
  } catch (error: any) {
    console.error(
      "Language detection error:",
      error.response?.data || error.message
    );
    return NextResponse.json(
      { error: "Language detection failed" },
      { status: 500 }
    );
  }
}
