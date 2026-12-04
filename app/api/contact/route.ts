import { NextRequest, NextResponse } from "next/server";
import { validateContactInput } from "@/lib/portfolio-utils";

interface InquiryRecord {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  receivedAt: string;
}

const RATE_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 5;
const rateLimiter = new Map<string, number[]>();
const recentInquiries: InquiryRecord[] = [];

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimiter.get(clientKey) ?? []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  );
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    rateLimiter.set(clientKey, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimiter.set(clientKey, timestamps);
  return false;
}

export async function POST(req: NextRequest) {
  const forwarded = req.headers.get("x-forwarded-for");
  const clientKey = forwarded ? forwarded.split(",")[0].trim() : "local";

  if (isRateLimited(clientKey)) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a minute before trying again." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const validation = validateContactInput({
    name: typeof body.name === "string" ? body.name : "",
    email: typeof body.email === "string" ? body.email : "",
    subject: typeof body.subject === "string" ? body.subject : "",
    message: typeof body.message === "string" ? body.message : "",
  });

  if (!validation.valid) {
    return NextResponse.json(
      {
        error: "Please correct the highlighted fields.",
        errors: validation.errors,
      },
      { status: 422 }
    );
  }

  const record: InquiryRecord = {
    id: `INQ-${Date.now().toString(36).toUpperCase()}`,
    ...validation.sanitized,
    subject: validation.sanitized.subject || "Portfolio Inquiry",
    receivedAt: new Date().toISOString(),
  };

  recentInquiries.unshift(record);
  if (recentInquiries.length > 50) {
    recentInquiries.length = 50;
  }

  return NextResponse.json(
    {
      ok: true,
      referenceId: record.id,
      receivedAt: record.receivedAt,
    },
    { status: 200 }
  );
}
