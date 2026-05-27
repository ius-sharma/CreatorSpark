import { NextResponse } from 'next/server';
import { generatePostImagePrompt } from '@/lib/ai';
import type { ContentType, Platform } from '@/lib/types';

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    niche?: string;
    idea?: string;
    platform?: Platform;
    contentType?: ContentType;
    ideaHook?: string;
    ideaAngle?: string;
  } | null;

  if (!body?.niche?.trim() || !body?.idea?.trim() || !body?.platform) {
    return NextResponse.json({ error: 'Niche, idea, and platform are required.' }, { status: 400 });
  }

  const result = await generatePostImagePrompt({
    niche: body.niche.trim(),
    idea: body.idea.trim(),
    platform: body.platform,
    contentType: body.contentType ?? 'linkedin-thought-leadership',
    ideaHook: body.ideaHook?.trim(),
    ideaAngle: body.ideaAngle?.trim()
  });

  return NextResponse.json({ prompt: result });
}