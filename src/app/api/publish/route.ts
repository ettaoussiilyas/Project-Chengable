import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";

// In-memory storage for portfolios (in production, use Redis/PostgreSQL)
const portfolioStore = new Map<
  string,
  {
    cvData: unknown;
    templateId: string;
    createdAt: string;
    expiresAt: string;
  }
>();

// Clean up expired portfolios periodically
function cleanupExpired() {
  const now = new Date().toISOString();
  for (const [key, value] of portfolioStore.entries()) {
    if (value.expiresAt < now) {
      portfolioStore.delete(key);
    }
  }
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip = request.headers.get("x-forwarded-for") || "unknown";
    const rateLimitKey = `publish-${ip}`;

    if (!checkRateLimit(rateLimitKey, 5, 60000)) {
      return NextResponse.json(
        { success: false, error: "Rate limit exceeded. Please try again later." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { cvData, templateId } = body;

    if (!cvData || !templateId) {
      return NextResponse.json(
        { success: false, error: "Missing data" },
        { status: 400 }
      );
    }

    // Generate a unique portfolio ID
    const portfolioId = uuidv4().slice(0, 8);
    const now = new Date();
    const expiresAt = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000); // 30 days

    // Store portfolio
    portfolioStore.set(portfolioId, {
      cvData,
      templateId,
      createdAt: now.toISOString(),
      expiresAt: expiresAt.toISOString(),
    });

    // Clean up old entries
    cleanupExpired();

    return NextResponse.json({
      success: true,
      portfolioId,
      expiresAt: expiresAt.toISOString(),
    });
  } catch (error) {
    console.error("Publish API error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Missing portfolio ID" },
        { status: 400 }
      );
    }

    const portfolio = portfolioStore.get(id);

    if (!portfolio) {
      return NextResponse.json(
        { success: false, error: "Portfolio not found" },
        { status: 404 }
      );
    }

    // Check if expired
    if (new Date(portfolio.expiresAt) < new Date()) {
      portfolioStore.delete(id);
      return NextResponse.json(
        { success: false, error: "Portfolio has expired" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      portfolio: {
        cvData: portfolio.cvData,
        templateId: portfolio.templateId,
      },
    });
  } catch (error) {
    console.error("Get portfolio error:", error);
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
