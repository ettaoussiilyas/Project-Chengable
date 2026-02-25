import { NextRequest, NextResponse } from "next/server";
import { parseCV } from "@/lib/ai";

export async function POST(request: NextRequest) {
  try {
    // Rate limiting check (simple in-memory for demo)
    const ip = request.headers.get("x-forwarded-for") || "unknown";
    const rateLimitKey = `parse-${ip}`;

    if (!checkRateLimit(rateLimitKey, 10, 60000)) {
      return NextResponse.json(
        { success: false, error: "Rate limit exceeded. Please try again later." },
        { status: 429 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { success: false, error: "No file provided" },
        { status: 400 }
      );
    }

    // Validate file size (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { success: false, error: "File too large. Maximum 10MB allowed." },
        { status: 400 }
      );
    }

    // Read file content as text
    const text = await file.text();

    if (!text.trim()) {
      return NextResponse.json(
        { success: false, error: "File appears to be empty" },
        { status: 400 }
      );
    }

    // Parse with AI
    const result = await parseCV(text);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Parse API error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}

// Simple in-memory rate limiter
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(key);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (entry.count >= maxRequests) {
    return false;
  }

  entry.count++;
  return true;
}
