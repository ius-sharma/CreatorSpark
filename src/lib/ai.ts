import Groq from 'groq-sdk';
import { z } from 'zod';
import type { ContentType, IdeaSet, Platform, PromptResult } from './types';

const rawIdeasSchema = z.object({
  niche: z.string().trim().min(1),
  ideas: z.array(z.unknown()).min(1)
});

const ideaItemSchema = z.object({
  id: z.preprocess(coerceId, z.string().trim().min(1)),
  title: z.string().trim().min(1),
  hook: z.string().trim().min(1),
  angle: z.string().trim().min(1),
  whyItFits: z.string().trim().min(1)
});

const promptSchema = z.object({
  platform: z.enum(['instagram', 'linkedin', 'youtube']),
  contentType: z.string().trim().min(1),
  ideaTitle: z.string().trim().min(1),
  hook: z.string().trim().min(1),
  angle: z.string().trim().min(1),
  imagePrompt: z.string().trim().min(1),
  caption: z.string().trim().min(1),
  captionStarter: z.string().trim().min(1),
  styleNotes: z.string().trim().min(1),
  negativePrompt: z.string().trim().min(1),
  aspectRatio: z.string().trim().min(1)
});

const MAX_IDEAS = 10;

const defaultModel = process.env.GROQ_MODEL ?? 'llama-3.3-70b-versatile';

function hasGroqKey() {
  return Boolean(process.env.GROQ_API_KEY);
}

function groqClient() {
  return new Groq({ apiKey: process.env.GROQ_API_KEY ?? '' });
}

function safeJsonParse(content: string) {
  try {
    return JSON.parse(content) as unknown;
  } catch {
    return null;
  }
}

function coerceId(value: unknown) {
  if (typeof value === 'string') {
    return value.trim();
  }

  if (typeof value === 'number' && Number.isFinite(value)) {
    return String(value);
  }

  return value;
}

function normalizeIdeaItem(rawIdea: unknown, index: number): { id: string; title: string; hook: string; angle: string; whyItFits: string } | null {
  const parsedIdea = ideaItemSchema.safeParse(rawIdea);

  if (parsedIdea.success) {
    return parsedIdea.data;
  }

  if (!rawIdea || typeof rawIdea !== 'object') {
    return null;
  }

  const candidate = rawIdea as Record<string, unknown>;
  const title = typeof candidate.title === 'string' ? candidate.title.trim() : '';
  const hook = typeof candidate.hook === 'string' ? candidate.hook.trim() : '';
  const angle = typeof candidate.angle === 'string' ? candidate.angle.trim() : '';
  const whyItFits = typeof candidate.whyItFits === 'string' ? candidate.whyItFits.trim() : '';

  if (!title || !hook || !angle || !whyItFits) {
    return null;
  }

  return {
    id: normalizeIdeaId(candidate.id, index),
    title,
    hook,
    angle,
    whyItFits
  };
}

function normalizeIdeaId(value: unknown, index: number) {
  if (typeof value === 'string' && value.trim()) {
    return value.trim();
  }

  if (typeof value === 'number' && Number.isFinite(value)) {
    return String(value);
  }

  return `idea-${index + 1}`;
}

function normalizeRawIdeasResponse(rawResponse: unknown, fallbackNiche: string): IdeaSet {
  const parsed = rawIdeasSchema.safeParse(rawResponse);

  if (!parsed.success) {
    return fallbackIdeas(fallbackNiche);
  }

  const ideas = parsed.data.ideas
    .map((idea, index) => normalizeIdeaItem(idea, index))
    .filter((idea): idea is NonNullable<typeof idea> => Boolean(idea))
    .slice(0, MAX_IDEAS);

  if (!ideas.length) {
    return fallbackIdeas(parsed.data.niche || fallbackNiche);
  }

  return {
    niche: parsed.data.niche || fallbackNiche,
    ideas,
    source: 'groq'
  };
}

function normalizePromptResponse(rawResponse: unknown, fallbackInput: { niche: string; idea: string; platform: Platform }): PromptResult {
  const parsed = promptSchema.safeParse(rawResponse);

  if (!parsed.success) {
    return fallbackPrompt(fallbackInput);
  }

  const normalized = parsed.data;
  const expectedMinimumLength = 220;

  if (
    normalized.imagePrompt.length < expectedMinimumLength ||
    normalized.caption.length < 140 ||
    normalized.captionStarter.length < 60 ||
    normalized.styleNotes.length < 40 ||
    normalized.negativePrompt.length < 40
  ) {
    return fallbackPrompt(fallbackInput);
  }

  return {
    ...normalized,
    contentType: normalized.contentType as ContentType,
    source: 'groq'
  };
}

function buildDetailedImagePrompt(input: {
  niche: string;
  idea: string;
  platform: Platform;
  contentType: ContentType;
  ideaHook?: string;
  ideaAngle?: string;
}) {
  const aspectRatio = input.platform === 'instagram' ? '4:5' : input.platform === 'youtube' ? '16:9' : '1.91:1';
  const focus = input.ideaHook || input.idea;
  const angle = input.ideaAngle || `A premium ${input.platform} concept built for ${input.niche}.`;

  return {
    aspectRatio,
    contentType: input.contentType,
    imagePrompt:
      `Create an ultra-detailed premium ${input.platform} ${input.contentType} visual for ${input.niche}. Main subject/topic: ${input.idea}. Visual scene: show a polished creator-led concept that clearly communicates the idea at a glance. Composition and framing: use a clean editorial layout with strong focal hierarchy, intentional negative space, and framing that fits ${aspectRatio} without cropping the main message. Style direction: premium social-first design, modern creator brand aesthetic, sharp typography, subtle texture, and magazine-quality visual polish. Color palette: warm luxury neutrals with brand-friendly orange and gold accents, balanced against deep charcoal and soft cream tones. Typography style: use bold, highly legible headline typography only if text is present, with minimal words and strong hierarchy. Lighting details: soft directional lighting, controlled highlights, gentle contrast, and crisp separation between subject and background. Mood/emotion: confident, aspirational, high-value, and premium. Background elements: subtle supporting shapes, soft gradients, refined props, and unobtrusive depth layers that never compete with the topic. Design hierarchy: the main idea should dominate first, followed by supporting details, then small accent information. Instagram optimization: prioritize a scroll-stopping 4:5 composition, readable details on mobile, and a carousel-ready premium aesthetic. Use ${focus} as the core hook and emphasize ${angle}.`,
    styleNotes:
      `Modern editorial composition, refined spacing, creator-first layout, premium Instagram carousel/post finish, crisp typography, clear hierarchy, and a polished high-end presentation.`,
    negativePrompt:
      'blurry text, cluttered layout, noisy background, low contrast, distorted anatomy, cropped subject, oversaturated colors, cheap stock look, messy typography, unreadable text, weak focal point, generic template, random icons, watermark, logo marks'
  };
}

function buildDetailedCaption(input: {
  niche: string;
  idea: string;
  ideaHook?: string;
  ideaAngle?: string;
}) {
  const hook = input.ideaHook || `If you create content for ${input.niche}, this is the kind of idea that instantly earns attention.`;
  const body = input.ideaAngle || `Turn ${input.idea} into a clear, useful post that gives your audience a specific takeaway.`;

  return [
    `${hook}`,
    `${body}`,
    `The goal is simple: keep it clean, make it actionable, and let the value land fast.`,
    'If this gave you an idea, save it, repost it, or turn it into your next carousel.',
    '#contentcreator #instagramtips #contentstrategy #creatorworkflow #aicontent #socialmediamarketing #carouseldesign #creatoreconomy'
  ].join('\n\n');
}

function fallbackIdeas(niche: string): IdeaSet {
  const themes = [
    'behind-the-scenes process breakdown',
    'myth-busting carousel',
    'before-and-after transformation',
    'mistakes to avoid post',
    'framework or checklist post',
    'hot take with practical proof',
    'simple teardown of a successful example',
    'day-in-the-life workflow spotlight',
    'trend adaptation for the niche',
    'question-led story post'
  ];

  return {
    niche,
    source: 'fallback',
    ideas: themes.map((theme, index) => ({
      id: `idea-${index + 1}`,
      title: `${capitalize(niche)} idea ${index + 1}: ${theme}`,
      hook: `A clear angle for ${niche} built around ${theme}.`,
      angle: `Frame the post as a useful, easy-to-scan insight for ${niche}.`,
      whyItFits: `It gives ${niche} an immediately practical content format without needing a complex strategy.`
    }))
  };
}

function fallbackPrompt(input: { niche: string; idea: string; platform: Platform }): PromptResult {
  const aspectRatio = input.platform === 'instagram' ? '4:5' : input.platform === 'youtube' ? '16:9' : '1.91:1';
  const contentType = input.platform === 'instagram' ? 'instagram-carousel' : input.platform === 'youtube' ? 'youtube-long-form' : 'linkedin-thought-leadership';
  const detailedPrompt = buildDetailedImagePrompt({
    niche: input.niche,
    idea: input.idea,
    platform: input.platform,
    contentType,
  });

  return {
    platform: input.platform,
    contentType,
    ideaTitle: input.idea,
    hook: `A sharp ${input.platform} hook for ${input.idea}.`,
    angle: `Position ${input.idea} as a premium, useful idea for ${input.niche}.`,
    source: 'fallback',
    aspectRatio,
    imagePrompt: detailedPrompt.imagePrompt,
    caption: buildDetailedCaption({ niche: input.niche, idea: input.idea }),
    captionStarter: buildDetailedCaption({ niche: input.niche, idea: input.idea }).split('\n\n')[0],
    styleNotes: detailedPrompt.styleNotes,
    negativePrompt: detailedPrompt.negativePrompt
  };
}

export async function generateContentIdeas(niche: string, context?: { platform?: Platform; contentType?: ContentType }): Promise<IdeaSet> {
  if (!hasGroqKey()) {
    return fallbackIdeas(niche);
  }

  try {
    const completion = await groqClient().chat.completions.create({
      model: defaultModel,
      temperature: 0.8,
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content:
            'You are a content strategist. Return only valid JSON with keys niche and ideas. Generate exactly 10 ideas. Each idea must include id, title, hook, angle, and whyItFits.'
        },
        {
          role: 'user',
          content: `Generate 10 strong content ideas for the niche: ${niche}.${context?.platform ? ` Platform: ${context.platform}.` : ''}${context?.contentType ? ` Content type: ${context.contentType}.` : ''} Keep the ideas diverse, specific, and platform-friendly.`
        }
      ]
    });

    const content = completion.choices[0]?.message?.content ?? '{}';
    const parsedResponse = safeJsonParse(content);

    if (!parsedResponse) {
      return fallbackIdeas(niche);
    }

    return normalizeRawIdeasResponse(parsedResponse, niche);
  } catch {
    return fallbackIdeas(niche);
  }
}

export async function generatePostImagePrompt(input: {
  niche: string;
  idea: string;
  platform: Platform;
  contentType: ContentType;
  ideaHook?: string;
  ideaAngle?: string;
}): Promise<PromptResult> {
  if (!hasGroqKey()) {
    return fallbackPrompt(input);
  }

  try {
    const completion = await groqClient().chat.completions.create({
      model: defaultModel,
      temperature: 0.7,
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content:
            'You are a senior creative strategist and art director. Return only valid JSON with keys platform, contentType, ideaTitle, hook, angle, imagePrompt, caption, captionStarter, styleNotes, negativePrompt, and aspectRatio. The imagePrompt must be ultra-detailed, production-ready, and long-form. The caption must be a complete social caption with a strong hook, body, CTA, and relevant hashtags. Do not return short or generic output.'
        },
        {
          role: 'user',
          content: `Write a premium creator output package for a ${input.platform} post. Niche: ${input.niche}. Content type: ${input.contentType}. Selected idea: ${input.idea}.${input.ideaHook ? ` Hook: ${input.ideaHook}.` : ''}${input.ideaAngle ? ` Angle: ${input.ideaAngle}.` : ''} The output must feel ready to paste directly into tools like Midjourney, Flux, Ideogram, or GPT Image. Make the image prompt highly detailed and the caption complete, polished, and niche-specific.`
        }
      ]
    });

    const content = completion.choices[0]?.message?.content ?? '{}';
    const parsedResponse = safeJsonParse(content);

    if (!parsedResponse) {
      return fallbackPrompt(input);
    }

    return normalizePromptResponse(parsedResponse, input);
  } catch {
    return fallbackPrompt(input);
  }
}

function capitalize(value: string) {
  return value.replace(/\b\w/g, (char) => char.toUpperCase());
}