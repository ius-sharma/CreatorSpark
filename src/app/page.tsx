'use client';

import { useState, useEffect, useRef } from 'react';
import { CreatorSparkTool } from '@/components/creator-spark-tool';

/* ================================================================
   NAVBAR
   ================================================================ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <nav
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-glass border-b border-luxury-border shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        {/* Logo */}
        <a href="#" className="group flex items-center">
          <span className="font-timeless text-xl font-semibold tracking-[0.06em] text-white">
            CreatorSpark
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-lora text-sm text-text-muted transition-colors duration-300 hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#tool"
            className="premium-cta-primary px-5 py-2.5 text-sm"
          >
            Try It Free
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-luxury-border bg-white/[0.03] text-white transition-all duration-300 hover:border-brand-orange/40 hover:bg-white/[0.06] md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
        >
          {mobileOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-luxury-border bg-glass px-6 pb-6 pt-4 md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 font-lora text-text-secondary transition-colors hover:text-brand-orange"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#tool"
            onClick={() => setMobileOpen(false)}
            className="premium-cta-primary mt-3 block w-full px-5 py-3 text-center text-sm"
          >
            Try It Free
          </a>
        </div>
      )}
    </nav>
  );
}

/* ================================================================
   HERO
   ================================================================ */
function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-36 sm:pb-28 sm:pt-44 lg:pb-36 lg:pt-52">
      {/* Ambient glow orbs */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 bg-hero-radial" />
      <div className="pointer-events-none absolute left-[-6rem] top-[-4rem] h-72 w-72 rounded-full bg-brand-orange/10 blur-[100px]" />
      <div className="pointer-events-none absolute right-[-5rem] top-20 h-60 w-60 rounded-full bg-brand-gold/8 blur-[80px]" />

      <div className="relative mx-auto max-w-5xl px-6 text-center lg:px-8">
        {/* Pill badge */}
        <div className="animate-fade-in-down mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-brand-gold/30 bg-brand-gold/5 px-4 py-2">
          <span className="h-2 w-2 rounded-full bg-brand-gold animate-glow-pulse" />
          <span className="font-lora text-xs font-medium uppercase tracking-[0.25em] text-brand-gold-light">
            AI-Powered Content Engine
          </span>
        </div>

        {/* Main heading */}
        <h1 className="animate-fade-in-up font-playfair text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          <span className="text-white">Turn One Niche Into</span>
          <br />
          <span className="text-gradient-brand">Ten Powerful Ideas</span>
        </h1>

        {/* Supporting copy */}
        <p className="animate-fade-in-up animate-delay-200 mx-auto mt-6 max-w-2xl font-lora text-base leading-relaxed text-text-secondary sm:text-lg md:text-xl opacity-0">
          Generate compelling content ideas and ready-to-use social media image
          prompts in seconds. Built for creators who demand excellence.
        </p>

        {/* Dual CTA */}
        <div className="animate-fade-in-up animate-delay-300 mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row opacity-0">
          <a
            href="#tool"
            className="premium-cta-primary group px-8 py-4 text-base"
          >
            Start Creating
            <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
          <a
            href="#how-it-works"
            className="premium-cta-secondary px-8 py-4 text-base"
          >
            See How It Works
          </a>
        </div>

        {/* Social proof mini bar */}
        <div className="animate-fade-in animate-delay-500 mx-auto mt-16 flex max-w-lg flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-6 opacity-0">
          <div className="flex -space-x-2">
            {['🧑‍🎨', '👩‍💻', '🧑‍🏫', '👨‍🎤'].map((emoji, i) => (
              <div
                key={i}
                className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-luxury-black bg-luxury-surface text-sm"
              >
                {emoji}
              </div>
            ))}
          </div>
          <p className="font-lora text-sm text-text-muted">
            <span className="font-semibold text-white">100+</span> creators
            already sparking ideas
          </p>
        </div>
      </div>
    </section>
  );
}

/* ================================================================
   FEATURES
   ================================================================ */
const features = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
    title: 'Smart Idea Generation',
    description:
      'Generate 10 focused Instagram content ideas instantly from a single niche input.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
    ),
    title: 'AI Image Prompt Creation',
    description:
      'Turn a selected idea into a detailed, ready-to-use image generation prompt.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20V10" /><path d="M18 20V4" /><path d="M6 20v-4" />
      </svg>
    ),
    title: 'Caption Starter',
    description:
      'Get a caption starter that matches the selected idea and content direction.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'Fast Workflow Experience',
    description:
      'Move from niche to ideas to output in one smooth flow with minimal friction.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: 'Groq-Powered Intelligence',
    description:
      'Fast AI responses optimized for speed, structure, and clean outputs.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2" />
        <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
      </svg>
    ),
    title: 'Mobile-First Experience',
    description:
      'Designed to work smoothly across mobile, tablet, and desktop devices.',
  },
];

function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-lora text-sm font-medium uppercase tracking-[0.25em] text-brand-gold">
            Features
          </span>
          <h2 className="mt-4 font-playfair text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Everything You Need to{' '}
            <span className="text-gradient-brand">Create Fearlessly</span>
          </h2>
          <p className="mt-5 font-lora text-base leading-relaxed text-text-muted sm:text-lg">
            A carefully crafted toolkit designed for speed, quality, and
            simplicity. No fluff — just results.
          </p>
        </div>

        {/* Feature grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="hover-lift group rounded-2xl border border-luxury-border bg-luxury-charcoal/60 p-7 transition-all duration-300 hover:border-brand-orange/30 hover:shadow-card-hover"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-brand-orange/20 bg-brand-orange/10 text-brand-orange transition-colors duration-300 group-hover:bg-brand-orange/20">
                {feature.icon}
              </div>
              <h3 className="font-playfair text-lg font-bold text-white">
                {feature.title}
              </h3>
              <p className="mt-3 font-lora text-sm leading-relaxed text-text-muted">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================
   HOW IT WORKS
   ================================================================ */
const steps = [
  {
    step: '01',
    title: 'Enter Your Niche',
    description:
      'Enter a clear niche to shape the ideas.',
  },
  {
    step: '02',
    title: 'Pick Your Idea',
    description:
      'Review 10 focused ideas and choose the strongest one.',
  },
  {
    step: '03',
    title: 'Copy & Create',
    description:
      'Copy the prompt and start creating right away.',
  },
];

function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveStep((currentStep) => (currentStep + 1) % steps.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="how-it-works" className="relative py-20 sm:py-24 lg:py-32">
      {/* Subtle divider gradient */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-luxury-border-light to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center px-1 sm:px-0">
          <span className="font-lora text-xs font-medium uppercase tracking-[0.28em] text-brand-gold sm:text-sm">
            How It Works
          </span>
          <h2 className="mt-3 text-balance font-playfair text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-5xl">
            Three Steps to{' '}
            <span className="text-gradient-gold">Brilliant Content</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-lora text-sm leading-6 text-text-muted sm:text-base sm:leading-7">
            No complexity. No learning curve. Just a streamlined workflow that
            works.
          </p>
        </div>

        {/* Animated stepper */}
        <div className="relative mt-12 sm:mt-14 lg:mt-16">
          <div className="pointer-events-none absolute left-5 top-8 bottom-8 w-px rounded-full bg-gradient-to-b from-brand-orange/20 via-brand-gold/20 to-transparent md:left-6 lg:hidden" />

          <div className="mobile-stepper lg:hidden" aria-label="Mobile workflow timeline">
            {steps.map((item, index) => {
              const isActive = index === activeStep;
              const isComplete = index < activeStep;

              return (
                <article
                  key={index}
                  className={`mobile-stepper-item ${isActive ? 'mobile-stepper-item-active' : isComplete ? 'mobile-stepper-item-complete' : 'mobile-stepper-item-upcoming'}`}
                >
                  <div className="mobile-stepper-marker-wrap" aria-hidden="true">
                    <span
                      className={`mobile-stepper-marker ${isActive ? 'mobile-stepper-marker-active' : isComplete ? 'mobile-stepper-marker-complete' : 'mobile-stepper-marker-upcoming'}`}
                    >
                      <span className="mobile-stepper-marker-glow" />
                      <span className="relative z-10">{item.step}</span>
                    </span>
                    {index < steps.length - 1 ? <span className="mobile-stepper-connector" /> : null}
                  </div>

                  <div className="mobile-stepper-card premium-step-card">
                    <div className="mb-2 flex items-center gap-2">
                      <span
                        className={`h-2 w-2 rounded-full ${isActive ? 'bg-brand-gold shadow-[0_0_0_4px_rgba(212,175,55,0.12)]' : isComplete ? 'bg-brand-orange' : 'bg-text-subtle'}`}
                      />
                      <span className="font-lora text-[0.62rem] font-medium uppercase tracking-[0.24em] text-text-muted">
                        {isActive ? 'Active' : isComplete ? 'Completed' : 'Upcoming'}
                      </span>
                    </div>

                    <h3 className="text-balance font-playfair text-base font-bold leading-snug text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-[34ch] font-lora text-[0.82rem] leading-6 text-text-muted">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="relative hidden h-10 lg:block">
            <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 rounded-full bg-white/8" />
            <div
              className="absolute left-0 top-1/2 h-px w-1/3 -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-brand-gold/80 to-transparent shadow-[0_0_16px_rgba(212,175,55,0.12)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `translateX(${activeStep * 100}%) translateY(-50%)` }}
              aria-hidden="true"
            />
            <div className="absolute inset-0 flex items-center">
              {steps.map((_, index) => {
                const isActive = index === activeStep;
                const isComplete = index < activeStep;

                return (
                  <div key={index} className="flex w-1/3 justify-center">
                    <span
                      className={`stepper-track-dot ${isActive ? 'stepper-track-dot-active' : isComplete ? 'stepper-track-dot-complete' : 'stepper-track-dot-upcoming'}`}
                      aria-hidden="true"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 hidden gap-4 sm:gap-5 md:grid-cols-2 md:gap-4 lg:mt-8 lg:grid lg:grid-cols-3 lg:gap-5">
            {steps.map((item, index) => {
              const isActive = index === activeStep;
              const isComplete = index < activeStep;

              return (
                <article
                  key={index}
                  className={`premium-step-card ${isActive ? 'premium-step-card-active' : isComplete ? 'premium-step-card-complete' : 'premium-step-card-upcoming'} h-full`}
                >
                  <div className="flex items-start gap-3 sm:gap-4 lg:block">
                    <div className="relative flex-shrink-0 lg:mx-0 lg:mb-4">
                      <div
                        className={`premium-step-circle ${isActive ? 'premium-step-circle-active' : isComplete ? 'premium-step-circle-complete' : 'premium-step-circle-upcoming'}`}
                      >
                        <span className="relative z-10">{item.step}</span>
                        <span className="premium-step-circle-glow" aria-hidden="true" />
                      </div>
                    </div>

                    <div className="min-w-0 flex-1 lg:flex-none">
                      <div className="mb-2 flex items-center gap-2 lg:mb-4">
                        <span
                          className={`h-2 w-2 rounded-full ${isActive ? 'bg-brand-gold shadow-[0_0_0_4px_rgba(212,175,55,0.12)]' : isComplete ? 'bg-brand-orange' : 'bg-text-subtle'}`}
                        />
                        <span className="font-lora text-xs font-medium uppercase tracking-[0.24em] text-text-muted">
                          {isActive ? 'Active' : isComplete ? 'Completed' : 'Upcoming'}
                        </span>
                      </div>

                      <h3 className="text-balance font-playfair text-lg font-bold leading-snug text-white transition-colors duration-300 sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-[36ch] font-lora text-sm leading-6 text-text-muted sm:mt-3 sm:leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================
   TOOL SECTION (wrapper)
   ================================================================ */
function ToolSection() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-luxury-border-light to-transparent" />

      {/* Ambient background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-orange/[0.03] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-lora text-sm font-medium uppercase tracking-[0.25em] text-brand-gold">
            The Engine
          </span>
          <h2 className="mt-4 font-playfair text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Try It <span className="text-gradient-brand">Right Now</span>
          </h2>
          <p className="mt-5 font-lora text-base leading-relaxed text-text-muted sm:text-lg">
            No signup required. Enter your niche below and watch the magic
            happen.
          </p>
        </div>

        <CreatorSparkTool />
      </div>
    </section>
  );
}

/* ================================================================
   TESTIMONIALS
   ================================================================ */
const testimonials = [
  {
    quote:
      'CreatorSpark changed how I approach content entirely. I went from staring at a blank screen to having 10 polished ideas in seconds.',
    name: 'Ayush Sharma',
    role: 'Content Strategist',
    emoji: '👩‍💻',
  },
  {
    quote:
      'The image prompts are insanely detailed. I paste them straight into Midjourney and the results are gallery-worthy. Game changer.',
    name: 'ODD',
    role: 'Social Media Designer',
    emoji: '🧑‍🎨',
  },
  {
    quote:
      'I\'ve tried every AI content tool on the market. This is the only one that feels like it was built by creators, for creators.',
    name: 'JhajiOG',
    role: 'YouTube Creator',
    emoji: '🎬',
  },
];

function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-luxury-border-light to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-lora text-sm font-medium uppercase tracking-[0.25em] text-brand-gold">
            Testimonials
          </span>
          <h2 className="mt-4 font-playfair text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Loved by{' '}
            <span className="text-gradient-gold">Creators Worldwide</span>
          </h2>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="hover-lift rounded-2xl border border-luxury-border bg-luxury-charcoal/60 p-7 transition-all duration-300 hover:border-brand-gold/30"
            >
              {/* Stars */}
              <div className="mb-4 flex gap-1 text-brand-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>
              <p className="font-lora text-sm leading-relaxed text-text-secondary italic">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-luxury-border bg-luxury-surface text-lg">
                  {testimonial.emoji}
                </div>
                <div>
                  <p className="font-playfair text-sm font-bold text-white">
                    {testimonial.name}
                  </p>
                  <p className="font-lora text-xs text-text-muted">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================
   FAQ
   ================================================================ */
const faqs = [
  {
    question: 'Is CreatorSpark really free to use?',
    answer:
      'Yes! The core niche-to-idea-to-prompt workflow is completely free. We believe in empowering creators without paywalls. Premium features may be added in the future, but the foundation will always remain free.',
  },
  {
    question: 'What AI model powers the content generation?',
    answer:
      'We use Groq\'s lightning-fast inference running the Llama 3.3 70B Versatile model. This gives you enterprise-grade quality at consumer-grade speed — most generations complete in under 2 seconds.',
  },
  {
    question: 'Can I use the generated prompts with any image AI tool?',
    answer:
      'Absolutely. The prompts are designed to work with Midjourney, DALL·E 3, Stable Diffusion, Ideogram, and any other text-to-image tool. They include style notes and negative prompts for optimal results.',
  },
  {
    question: 'Which social platforms are supported?',
    answer:
      'Currently, we optimize for Instagram (4:5 aspect ratio), LinkedIn (1.91:1 aspect ratio), and YouTube (9:16 Shorts or 16:9 long-form). Each platform gets tailored prompts that match its visual language and audience expectations.',
  },
  {
    question: 'Do you store my data or generated content?',
    answer:
      'No. Everything is processed in real-time and nothing is stored on our servers. Your niche inputs, generated ideas, and prompts exist only in your browser session.',
  },
];

function FAQItem({
  item,
  isOpen,
  onToggle,
}: {
  item: (typeof faqs)[0];
  isOpen: boolean;
  onToggle: () => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setHeight(isOpen ? contentRef.current.scrollHeight : 0);
    }
  }, [isOpen]);

  return (
    <div className="border-b border-luxury-border last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between py-6 text-left transition-colors"
      >
        <span className="font-playfair text-base font-bold text-white pr-4 sm:text-lg">
          {item.question}
        </span>
        <div
          className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border transition-all duration-300 ${
            isOpen
              ? 'border-brand-orange/40 bg-brand-orange/10 text-brand-orange rotate-45'
              : 'border-luxury-border bg-luxury-surface text-text-muted'
          }`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </div>
      </button>
      <div
        style={{ maxHeight: height }}
        className="overflow-hidden transition-all duration-300 ease-in-out"
      >
        <div ref={contentRef} className="pb-6">
          <p className="font-lora text-sm leading-relaxed text-text-muted sm:text-base">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-luxury-border-light to-transparent" />

      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="text-center">
          <span className="font-lora text-sm font-medium uppercase tracking-[0.25em] text-brand-gold">
            FAQ
          </span>
          <h2 className="mt-4 font-playfair text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Questions?{' '}
            <span className="text-gradient-brand">We&apos;ve Got Answers</span>
          </h2>
        </div>

        <div className="mt-14 rounded-3xl border border-luxury-border bg-luxury-charcoal/40 px-6 sm:px-8">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              item={faq}
              isOpen={openIndex === index}
              onToggle={() =>
                setOpenIndex(openIndex === index ? null : index)
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================
   CTA BANNER
   ================================================================ */
function CTABanner() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-luxury-border-light to-transparent" />

      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-brand-orange/20 bg-gradient-to-br from-luxury-charcoal via-luxury-surface to-luxury-charcoal p-10 text-center sm:p-16">
          {/* Ambient glows */}
          <div className="pointer-events-none absolute left-0 top-0 h-40 w-40 rounded-full bg-brand-orange/10 blur-[80px]" />
          <div className="pointer-events-none absolute bottom-0 right-0 h-40 w-40 rounded-full bg-brand-gold/10 blur-[80px]" />

          <div className="relative">
            <h2 className="font-playfair text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Ready to Spark Your{' '}
              <span className="text-gradient-brand">Next Big Idea?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl font-lora text-base leading-relaxed text-text-muted sm:text-lg">
              Join thousands of creators who have transformed their content
              workflow. It&apos;s free, fast, and incredibly powerful.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#tool"
                className="premium-cta-primary group px-8 py-4 text-base"
              >
                Get Started — It&apos;s Free
                <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================
   FOOTER
   ================================================================ */
function Footer() {
  const footerLinks = [
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/ius.sharma',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/ius-sharma/CreatorSpark',
    },
    {
      label: 'YouTube',
      href: 'https://www.youtube.com/@ocnayush',
    },
  ];

  return (
    <footer className="border-t border-white/8 py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="font-timeless text-lg font-semibold tracking-[0.06em] text-white">
                CreatorSpark
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:justify-end">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-full border border-white/8 bg-white/[0.02] px-4 py-2 font-lora text-sm text-text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-orange/30 hover:bg-white/[0.05] hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2 border-t border-white/5 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-lora text-sm text-text-subtle">
              &copy; {new Date().getFullYear()} CreatorSpark.
            </p>
            <p className="font-lora text-sm text-text-subtle">
              Crafted for creators, powered by Groq.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ================================================================
   PAGE
   ================================================================ */
export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <ToolSection />
      <Testimonials />
      <FAQ />
      <CTABanner />
      <Footer />
    </main>
  );
}