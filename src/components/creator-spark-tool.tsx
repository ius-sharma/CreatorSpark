'use client';

import { useEffect, useMemo, useRef, useState, type FormEvent, type RefObject } from 'react';
import type { ContentIdea, PromptResult } from '@/lib/types';

type StepStatus = 'idle' | 'loading-ideas' | 'ready' | 'loading-prompt' | 'error';

type WorkspaceStage = 'niche' | 'ideas' | 'output';

const workspaceStages: Array<{
  key: WorkspaceStage;
  label: string;
  note: string;
}> = [
  { key: 'niche', label: 'Niche', note: 'Define the focus' },
  { key: 'ideas', label: 'Ideas', note: 'Generate and choose' },
  { key: 'output', label: 'Output', note: 'Review the result' },
];

export function CreatorSparkTool() {
  const [niche, setNiche] = useState('');
  const [ideas, setIdeas] = useState<ContentIdea[]>([]);
  const [selectedIdeaId, setSelectedIdeaId] = useState<string | null>(null);
  const [promptResult, setPromptResult] = useState<PromptResult | null>(null);
  const [status, setStatus] = useState<StepStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [activeStage, setActiveStage] = useState<WorkspaceStage>('niche');
  const requestRef = useRef(0);
  const nicheSectionRef = useRef<HTMLDivElement | null>(null);
  const ideasSectionRef = useRef<HTMLDivElement | null>(null);
  const outputSectionRef = useRef<HTMLDivElement | null>(null);

  const selectedIdea = useMemo(
    () => ideas.find((idea) => idea.id === selectedIdeaId) ?? null,
    [ideas, selectedIdeaId]
  );

  useEffect(() => {
    const panelMap: Record<WorkspaceStage, RefObject<HTMLDivElement | null>> = {
      niche: nicheSectionRef,
      ideas: ideasSectionRef,
      output: outputSectionRef,
    };

    window.requestAnimationFrame(() => {
      panelMap[activeStage].current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      panelMap[activeStage].current?.focus({ preventScroll: true });
    });
  }, [activeStage]);

  async function generateIdeas(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedNiche = niche.trim();
    if (!trimmedNiche) {
      setError('Enter a niche before sparking ideas.');
      return;
    }

    setStatus('loading-ideas');
    setError(null);
    setPromptResult(null);
    setSelectedIdeaId(null);
    setActiveStage('ideas');

    const response = await fetch('/api/ideas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ niche: trimmedNiche })
    });

    const data = (await response.json()) as { ideas?: ContentIdea[]; error?: string };

    if (!response.ok || !data.ideas?.length) {
      setStatus('error');
      setError(data.error ?? 'Unable to generate ideas right now.');
      setActiveStage('niche');
      return;
    }

    setIdeas(data.ideas);
    setStatus('ready');
  }

  async function generatePrompt(idea: ContentIdea) {
    const currentRequest = ++requestRef.current;
    setStatus('loading-prompt');
    setError(null);

    const response = await fetch('/api/prompt', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        niche,
        idea: idea.title,
        ideaHook: idea.hook,
        ideaAngle: idea.angle,
        platform: 'instagram',
        contentType: 'instagram-carousel'
      })
    });

    const data = (await response.json()) as { prompt?: PromptResult; error?: string };

    if (currentRequest !== requestRef.current) {
      return;
    }

    if (!response.ok || !data.prompt) {
      setStatus('error');
      setError(data.error ?? 'Unable to generate the prompt.');
      return;
    }

    setPromptResult(data.prompt);
    setStatus('ready');
  }

  async function selectIdea(idea: ContentIdea) {
    setSelectedIdeaId(idea.id);
    setIdeas((currentIdeas) => currentIdeas.filter((currentIdea) => currentIdea.id === idea.id));
    setActiveStage('output');
    await generatePrompt(idea);
  }

  const completedStages = {
    niche: Boolean(niche.trim()),
    ideas: ideas.length > 0,
    output: Boolean(promptResult),
  };
  const progressPercent = activeStage === 'niche' ? 18 : activeStage === 'ideas' ? 62 : 100;
  const selectedIdeaSummary = selectedIdea?.title ?? 'Awaiting a choice';
  const nicheSummary = niche.trim() || 'Describe your audience, offer, or creator angle.';
  const ideasSummary =
    status === 'loading-ideas'
      ? 'Generating ideas...'
      : selectedIdea
        ? `Selected: ${selectedIdeaSummary}`
        : ideas.length
          ? `${ideas.length} ideas ready`
          : 'Waiting for your niche';
  const outputSummary =
    status === 'loading-prompt'
      ? 'Creating the output package...'
      : promptResult
        ? 'Prompt ready'
        : 'Waiting for a selected idea';

  return (
    <section id="tool" className="w-full">
      <div className="premium-panel animate-fade-in overflow-hidden p-4 sm:p-6 lg:p-8">
        <div className="guided-workspace">
          <div className="space-y-3 sm:space-y-4">
            <span className="inline-flex rounded-full border border-brand-gold/30 bg-brand-gold/10 px-3 py-1 font-lora text-[10px] font-medium uppercase tracking-[0.3em] text-brand-gold sm:text-xs">
              Instagram Content Engine
            </span>
            <div className="space-y-2 sm:space-y-3">
              <h1 className="max-w-[14ch] font-playfair text-[1.7rem] leading-[1.03] tracking-tight text-gradient-brand text-balance break-words sm:max-w-xl sm:text-3xl sm:leading-[1.05] lg:max-w-2xl lg:text-[3rem] lg:leading-[1.02]">
                Spark ideas instantly.
              </h1>
              <p className="max-w-md font-lora text-sm leading-6 text-text-secondary sm:max-w-xl sm:text-base sm:leading-7">
                A focused Instagram workspace that turns one niche into a polished prompt and caption package with one active action at a time.
              </p>
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-white/7 bg-white/[0.02] p-4 sm:p-5">
            <div className="guided-progress" aria-label="Workflow progress">
              {workspaceStages.map((stage, index) => {
                const isActive = activeStage === stage.key;
                const isComplete = completedStages[stage.key];

                return (
                  <div key={stage.key} className="guided-progress-item">
                    <span
                      className={`guided-progress-chip ${isActive ? 'guided-progress-chip-active' : isComplete ? 'guided-progress-chip-complete' : 'guided-progress-chip-idle'}`}
                    >
                      <span className="guided-progress-chip-dot" aria-hidden="true" />
                      <span>{stage.label}</span>
                    </span>
                    {index < workspaceStages.length - 1 ? <span className="guided-progress-spacer" aria-hidden="true" /> : null}
                  </div>
                );
              })}
            </div>
            <div className="guided-progress-track" aria-hidden="true">
              <span className="guided-progress-track-fill" style={{ width: `${progressPercent}%` }} />
            </div>
          </div>

          {error ? (
            <p className="rounded-2xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 font-lora text-sm text-rose-100">
              {error}
            </p>
          ) : null}

          <div className="guided-stack">
            <section
              ref={nicheSectionRef}
              tabIndex={-1}
              className={`guided-panel ${activeStage === 'niche' ? 'guided-panel-active' : completedStages.niche ? 'guided-panel-complete' : 'guided-panel-idle'}`}
            >
              <div className="guided-panel-head">
                <div className="space-y-1.5">
                  <span className="guided-panel-kicker">Niche</span>
                  <h2 className="font-playfair text-lg text-white sm:text-xl">Describe the audience</h2>
                  <p className="max-w-xl font-lora text-sm leading-6 text-text-muted">{nicheSummary}</p>
                </div>
                <span className={`guided-panel-status ${activeStage === 'niche' ? 'guided-panel-status-active' : completedStages.niche ? 'guided-panel-status-complete' : ''}`}>
                  {activeStage === 'niche' ? 'Active' : completedStages.niche ? 'Captured' : 'Ready'}
                </span>
              </div>

              <div className={`guided-panel-body ${activeStage === 'niche' ? 'guided-panel-body-open' : ''}`}>
                <div className="guided-panel-body-inner">
                  <form onSubmit={generateIdeas} className="space-y-4 pt-4 sm:pt-5">
                    <label className="block">
                      <span className="mb-2 block font-lora text-xs font-semibold uppercase tracking-[0.22em] text-text-muted">
                        Your niche
                      </span>
                      <input
                        value={niche}
                        onChange={(event) => setNiche(event.target.value)}
                        placeholder="Example: fitness coaches for busy professionals"
                        className="premium-input"
                      />
                    </label>

                    <button
                      type="submit"
                      disabled={status === 'loading-ideas' || status === 'loading-prompt'}
                      className="premium-cta-primary w-full justify-center disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {status === 'loading-ideas' ? 'Sparking ideas...' : 'Spark Ideas'}
                    </button>

                    <p className="font-lora text-xs leading-5 text-text-subtle">
                      Focus the niche first, then the workspace will move forward automatically.
                    </p>
                  </form>
                </div>
              </div>
            </section>

            <section
              ref={ideasSectionRef}
              tabIndex={-1}
              className={`guided-panel ${activeStage === 'ideas' ? 'guided-panel-active' : completedStages.ideas ? 'guided-panel-complete' : 'guided-panel-idle'}`}
            >
              <div className="guided-panel-head">
                <div className="space-y-1.5">
                  <span className="guided-panel-kicker guided-panel-kicker-accent">Ideas</span>
                  <h2 className="font-playfair text-lg text-white sm:text-xl">Choose the strongest angle</h2>
                  <p className="max-w-xl font-lora text-sm leading-6 text-text-muted">{ideasSummary}</p>
                </div>
                <span className={`guided-panel-status ${activeStage === 'ideas' ? 'guided-panel-status-active' : completedStages.ideas ? 'guided-panel-status-complete' : ''}`}>
                  {activeStage === 'ideas' ? 'Active' : completedStages.ideas ? 'Ready' : 'Queued'}
                </span>
              </div>

              <div className={`guided-panel-body ${activeStage === 'ideas' ? 'guided-panel-body-open' : ''}`}>
                <div className="guided-panel-body-inner">
                  <div className="pt-4 sm:pt-5">
                    {status === 'loading-ideas' ? (
                      <IdeasSkeleton />
                    ) : ideas.length ? (
                      <div className="grid gap-3 lg:grid-cols-2">
                        {ideas.map((idea, index) => {
                          const isSelected = idea.id === selectedIdeaId;

                          return (
                            <button
                              key={idea.id}
                              type="button"
                              onClick={() => void selectIdea(idea)}
                              data-active={isSelected}
                              className={`premium-idea-card group ${selectedIdeaId && !isSelected ? 'pointer-events-none hidden' : ''}`}
                            >
                              <div className="mb-3 flex items-center justify-between gap-3 font-lora text-xs uppercase tracking-[0.24em] text-text-muted">
                                <span>Idea {index + 1}</span>
                                {isSelected ? <span className="text-brand-orange">Selected</span> : <span>Tap to use</span>}
                              </div>
                              <h3 className="font-playfair text-base font-semibold text-white">
                                {idea.title}
                              </h3>
                              <p className="mt-2 font-lora text-sm leading-6 text-text-secondary">
                                {idea.hook}
                              </p>
                              <p className="mt-3 font-lora text-xs leading-5 text-text-muted">
                                {idea.angle}
                              </p>
                              <p className="mt-4 border-t border-white/6 pt-3 font-lora text-xs leading-5 text-brand-gold-light/85">
                                {idea.whyItFits}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <EmptyIdeasState />
                    )}
                  </div>
                </div>
              </div>
            </section>

            <section
              ref={outputSectionRef}
              tabIndex={-1}
              className={`guided-panel ${activeStage === 'output' ? 'guided-panel-active' : completedStages.output ? 'guided-panel-complete' : 'guided-panel-idle'}`}
            >
              <div className="guided-panel-head">
                <div className="space-y-1.5">
                  <span className="guided-panel-kicker">Output</span>
                  <h2 className="font-playfair text-lg text-white sm:text-xl">Review the final package</h2>
                  <p className="max-w-xl font-lora text-sm leading-6 text-text-muted">{outputSummary}</p>
                </div>
                <span className={`guided-panel-status ${activeStage === 'output' ? 'guided-panel-status-active' : completedStages.output ? 'guided-panel-status-complete' : ''}`}>
                  {activeStage === 'output' ? 'Active' : completedStages.output ? 'Ready' : 'Locked'}
                </span>
              </div>

              <div className={`guided-panel-body ${activeStage === 'output' ? 'guided-panel-body-open' : ''}`}>
                <div className="guided-panel-body-inner">
                  <div className="pt-4 sm:pt-5">
                    {status === 'loading-prompt' ? (
                      <OutputSkeleton />
                    ) : promptResult && selectedIdea ? (
                      <div className="space-y-4">
                        <OutputCard label="Image Generation Prompt" value={promptResult.imagePrompt} accent="brand-orange" mono />
                        <OutputCard label="Caption / What to write" value={promptResult.captionStarter} accent="brand-gold" />
                        <CopyButton value={promptResult.imagePrompt} />
                      </div>
                    ) : (
                      <EmptyPromptState hasIdeas={ideas.length > 0} hasSelection={Boolean(selectedIdea)} />
                    )}
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}

function OutputCard({
  label,
  value,
  accent,
  mono = false,
}: {
  label: string;
  value: string;
  accent: 'brand-orange' | 'brand-gold' | 'text-white';
  mono?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-luxury-border bg-luxury-surface p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] transition-transform duration-300 hover:-translate-y-0.5">
      <span className={`mb-2 block font-lora text-xs font-semibold uppercase tracking-[0.22em] ${accent === 'text-white' ? 'text-text-muted' : accent === 'brand-gold' ? 'text-brand-gold' : 'text-brand-orange'}`}>
        {label}
      </span>
      <p className={`font-lora text-sm leading-6 ${mono ? 'whitespace-pre-wrap rounded-2xl border border-white/6 bg-luxury-black/70 p-4 text-white' : 'text-text-secondary'}`}>
        {value}
      </p>
    </div>
  );
}

function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  }

  return (
    <button
      type="button"
      onClick={() => void copy()}
      className="premium-cta-primary premium-copy-btn px-4 py-3 font-lora text-sm font-semibold"
    >
      {copied ? 'Copied' : 'Copy prompt'}
    </button>
  );
}

function IdeasSkeleton() {
  return (
    <div className="grid gap-3 lg:grid-cols-2">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="h-36 animate-pulse rounded-2xl border border-luxury-border bg-luxury-surface" />
      ))}
    </div>
  );
}

function OutputSkeleton() {
  return (
    <div className="space-y-4">
      <div className="h-28 animate-pulse rounded-2xl border border-luxury-border bg-luxury-surface" />
      <div className="h-28 animate-pulse rounded-2xl border border-luxury-border bg-luxury-surface" />
      <div className="h-12 animate-pulse rounded-2xl border border-luxury-border bg-luxury-surface" />
    </div>
  );
}

function EmptyIdeasState() {
  return (
    <div className="rounded-2xl border border-dashed border-luxury-border bg-luxury-surface p-6 font-lora text-sm leading-6 text-text-muted">
      Choose a niche first, then spark your 10 Instagram ideas.
    </div>
  );
}

function EmptyPromptState({ hasIdeas, hasSelection }: { hasIdeas: boolean; hasSelection: boolean }) {
  const message = hasSelection
    ? 'Prompt generation is in progress or the latest result has not loaded yet.'
    : hasIdeas
      ? 'Select one idea to unlock the Instagram output package.'
      : 'Spark ideas first, then choose one to generate the output package.';

  return (
    <div className="rounded-2xl border border-dashed border-luxury-border bg-luxury-surface p-6 font-lora text-sm leading-6 text-text-muted">
      {message}
    </div>
  );
}
