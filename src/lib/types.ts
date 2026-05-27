export type Platform = 'instagram' | 'linkedin' | 'youtube';

export type ContentType =
  | 'instagram-reel'
  | 'instagram-carousel'
  | 'instagram-story'
  | 'instagram-before-after'
  | 'instagram-quote-card'
  | 'linkedin-thought-leadership'
  | 'linkedin-case-study'
  | 'linkedin-framework'
  | 'linkedin-founder-story'
  | 'linkedin-document-post'
  | 'youtube-shorts'
  | 'youtube-thumbnail-led'
  | 'youtube-long-form'
  | 'youtube-series-episode'
  | 'youtube-behind-the-scenes';

export type ContentIdea = {
  id: string;
  title: string;
  hook: string;
  angle: string;
  whyItFits: string;
};

export type IdeaSet = {
  niche: string;
  ideas: ContentIdea[];
  source: 'groq' | 'fallback';
};

export type PromptResult = {
  platform: Platform;
  contentType: ContentType;
  ideaTitle: string;
  hook: string;
  angle: string;
  imagePrompt: string;
  caption: string;
  captionStarter: string;
  styleNotes: string;
  negativePrompt: string;
  aspectRatio: string;
  source: 'groq' | 'fallback';
};