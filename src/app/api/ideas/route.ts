import { NextResponse } from 'next/server';
import { generateContentIdeas } from '@/lib/ai';
import type { ContentType, Platform } from '@/lib/types';

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    niche?: string;
    platform?: Platform;
    contentType?: ContentType;
  } | null;

  if (!body?.niche?.trim()) {
    return NextResponse.json({ error: 'Niche is required.' }, { status: 400 });
  }

  const result = await generateContentIdeas(body.niche.trim(), {
    platform: body.platform,
    contentType: body.contentType
  });

  return NextResponse.json(result);
}