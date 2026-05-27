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

  return {
    ...parsed.data,
    contentType: parsed.data.contentType as ContentType,
    source: 'groq'
  };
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

  return {
    platform: input.platform,
    contentType,
    ideaTitle: input.idea,
    hook: `A sharp ${input.platform} hook for ${input.idea}.`,
    angle: `Position ${input.idea} as a premium, useful idea for ${input.niche}.`,
    source: 'fallback',
    aspectRatio,
    imagePrompt: `Create a polished ${input.platform} post image for ${input.niche}. Visualize: ${input.idea}. Use a bold editorial layout, high contrast, modern typography, and a premium creator-brand aesthetic.`,
    captionStarter: `Hook your audience by framing ${input.idea} as a practical win for ${input.niche}.`,
    styleNotes: 'Clean composition, strong visual hierarchy, premium social-media finish, no clutter.',
    negativePrompt: 'blurry text, cluttered layout, low contrast, distorted typography, cheap stock look'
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
            'You are a creative art director. Return only valid JSON with keys platform, contentType, ideaTitle, hook, angle, imagePrompt, captionStarter, styleNotes, negativePrompt, and aspectRatio.'
        },
        {
          role: 'user',
          content: `Write a premium creator output package for a ${input.platform} post. Niche: ${input.niche}. Content type: ${input.contentType}. Selected idea: ${input.idea}.${input.ideaHook ? ` Hook: ${input.ideaHook}.` : ''}${input.ideaAngle ? ` Angle: ${input.ideaAngle}.` : ''} Return a concise but premium result optimized for a creator workflow.`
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