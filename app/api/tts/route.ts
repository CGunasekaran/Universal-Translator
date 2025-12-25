import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { text, lang } = await request.json();

    if (!text || !lang) {
      return NextResponse.json(
        { error: "Missing required parameters" },
        { status: 400 }
      );
    }

    // Use Web Speech API on the client side instead
    // This endpoint is a placeholder for future server-side TTS integration
    return NextResponse.json({
      message: "Please use client-side TTS",
      useClientSide: true,
    });
  } catch (error: any) {
    console.error("TTS API error:", error.message);
    return NextResponse.json({ error: "TTS failed" }, { status: 500 });
  }
}
