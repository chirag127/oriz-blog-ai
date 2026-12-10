export interface SubcategoryDef {
  readonly slug: string;
  readonly name: string;
  readonly description: string;
}

export interface CategoryDef {
  readonly slug: string;
  readonly name: string;
  readonly shortName: string;
  readonly description: string;
  readonly subcategories: readonly SubcategoryDef[];
}

export const AI_CATEGORIES: readonly CategoryDef[] = [
  {
    slug: 'assistants',
    name: 'Chat assistants and AI search',
    shortName: 'Assistants',
    description:
      'Comparisons, free tiers, privacy settings and practical guides to ChatGPT, Gemini, Claude and Perplexity in India.',
    subcategories: [
      {
        slug: 'chatgpt',
        name: 'ChatGPT',
        description: 'Plans, features, settings and workflows for ChatGPT.',
      },
      { slug: 'gemini', name: 'Gemini', description: 'Google Gemini, Workspace integration and Jio offers.' },
      {
        slug: 'claude',
        name: 'Claude',
        description: 'Anthropic Claude for long documents, writing and coding.',
      },
      {
        slug: 'perplexity-and-ai-search',
        name: 'Perplexity and AI search',
        description: 'Source-backed AI search engines and research workflows.',
      },
      {
        slug: 'free-and-no-login-ai',
        name: 'Free and no-login AI',
        description: 'Keyless, free-tier and no-account AI tools you can use safely.',
      },
      {
        slug: 'ai-for-documents-and-pdfs',
        name: 'AI for documents and PDFs',
        description: 'Summarising, extracting and checking long documents.',
      },
      {
        slug: 'comparisons',
        name: 'Comparisons',
        description: 'Side-by-side guides to choosing the right AI assistant.',
      },
    ],
  },
  {
    slug: 'prompts',
    name: 'Prompting and reliable answers',
    shortName: 'Prompts',
    description:
      'Clear prompting habits, structured JSON output, fact-checking hallucinations and measuring LLM quality.',
    subcategories: [
      {
        slug: 'prompt-basics',
        name: 'Prompt basics',
        description: 'Foundational prompt structure that works across every model.',
      },
      {
        slug: 'prompts-by-job',
        name: 'Prompts by job',
        description: 'Reusable prompt templates for work, study and everyday tasks.',
      },
      {
        slug: 'image-and-photo-prompts',
        name: 'Image and photo prompts',
        description: 'Writing clear prompts for visual generation and edits.',
      },
      {
        slug: 'structured-output-and-json',
        name: 'Structured output and JSON',
        description: 'JSON schemas, tables and reliable machine-readable answers.',
      },
      {
        slug: 'fact-checking-and-hallucinations',
        name: 'Fact-checking and hallucinations',
        description: 'Why models invent facts and how to verify every claim.',
      },
      {
        slug: 'evals-and-benchmarks',
        name: 'Evals and benchmarks',
        description: 'Golden sets, rubrics, confidence intervals and release gates.',
      },
    ],
  },
  {
    slug: 'ai-media',
    name: 'AI images, video and voice',
    shortName: 'AI media',
    description:
      'Image generation, on-device background removal, accessible alt text, voice tools and India’s 2026 synthetic media rules.',
    subcategories: [
      {
        slug: 'image-generation',
        name: 'Image generation',
        description: 'Free and paid image tools, prompting and provenance labels.',
      },
      {
        slug: 'photo-editing-with-ai',
        name: 'Photo editing with AI',
        description: 'Retouching, product shots and safe photo edits.',
      },
      {
        slug: 'background-removal-and-upscaling',
        name: 'Background removal and upscaling',
        description: 'On-device segmentation with MODNet, BiRefNet and upscalers.',
      },
      {
        slug: 'video-generation',
        name: 'Video generation',
        description: 'Short AI video tools, limits and disclosure rules.',
      },
      {
        slug: 'voice-and-text-to-speech',
        name: 'Voice and text to speech',
        description: 'Natural speech synthesis, Indian voices and open TTS models.',
      },
      {
        slug: 'alt-text-and-accessible-media',
        name: 'Alt text and accessible media',
        description: 'WCAG 2.2 alt text, captions and screen-reader checks.',
      },
      {
        slug: 'deepfakes-labels-and-law',
        name: 'Deepfakes, labels and law',
        description: 'India’s 2026 IT Rules on synthetic media, C2PA and reporting fakes.',
      },
    ],
  },
  {
    slug: 'coding-agents',
    name: 'AI coding agents and MCP',
    shortName: 'Coding agents',
    description:
      'Terminal and IDE coding agents, Model Context Protocol (MCP), multi-agent loops, code review and secrets safety.',
    subcategories: [
      {
        slug: 'claude-code',
        name: 'Claude Code',
        description: 'Workflows, hooks, skills and subagents in Claude Code.',
      },
      {
        slug: 'ide-agents-cursor-copilot',
        name: 'IDE agents (Cursor and Copilot)',
        description: 'Comparing Cursor, GitHub Copilot and terminal agents.',
      },
      {
        slug: 'cli-agents',
        name: 'CLI agents',
        description: 'Terminal coding agents including Claude Code and OpenCode.',
      },
      {
        slug: 'mcp',
        name: 'MCP (Model Context Protocol)',
        description: 'How MCP connects tools, docs and local services to any agent.',
      },
      {
        slug: 'agent-config-skills-and-plugins',
        name: 'Agent config, skills and plugins',
        description: 'AGENTS.md instructions, reusable skills and safe extensions.',
      },
      {
        slug: 'multi-agent-workflows',
        name: 'Multi-agent workflows',
        description: 'Tool loops, state machines and parallel delegation.',
      },
      {
        slug: 'reviewing-ai-written-code',
        name: 'Reviewing AI-written code',
        description: 'Catching subtle bugs, tests and review checklists.',
      },
      {
        slug: 'agent-safety-and-secrets',
        name: 'Agent safety and secrets',
        description: 'Permissions, prompt injection and keeping keys out of agent runs.',
      },
    ],
  },
  {
    slug: 'local-ai',
    name: 'Local and on-device AI',
    shortName: 'Local AI',
    description:
      'Running LLMs, Whisper and vision models privately on a laptop or inside a browser tab with WebGPU.',
    subcategories: [
      {
        slug: 'ollama-lm-studio-llama-cpp',
        name: 'Ollama, LM Studio and llama.cpp',
        description: 'Choosing and tuning local model runners on Windows, Mac and Linux.',
      },
      {
        slug: 'hardware-ram-gpu-and-quantization',
        name: 'Hardware, RAM, GPU and quantization',
        description: 'Memory bandwidth maths, 4-bit quantization and 16 GB laptop setups.',
      },
      {
        slug: 'browser-ai-webgpu',
        name: 'Browser AI and WebGPU',
        description: 'Chrome built-in AI, transformers.js and WebLLM inside a browser tab.',
      },
      {
        slug: 'local-speech-to-text',
        name: 'Local speech to text',
        description: 'Offline transcription in English and Indian languages with Whisper.',
      },
      {
        slug: 'local-ocr-and-vision',
        name: 'Local OCR and vision',
        description: 'Private text extraction and image understanding without uploads.',
      },
      {
        slug: 'npu-and-copilot-plus-pcs',
        name: 'NPUs and Copilot+ PCs',
        description: 'What laptop NPUs accelerate and where they still fall short.',
      },
    ],
  },
  {
    slug: 'indian-language-ai',
    name: 'Indian-language AI',
    shortName: 'Indian languages',
    description:
      'BHASHINI, Sarvam AI, the IndiaAI Mission and reliable translation, transliteration and voice across India’s languages.',
    subcategories: [
      {
        slug: 'hindi-ai',
        name: 'Hindi AI',
        description: 'Prompting, drafting and checking AI output in Hindi.',
      },
      {
        slug: 'regional-languages',
        name: 'Regional languages',
        description: 'Support and accuracy across India’s 22 scheduled languages.',
      },
      {
        slug: 'bhashini-and-government-ai',
        name: 'BHASHINI and government AI',
        description: 'BHASHINI models, IndiaAI Mission funding and public digital infrastructure.',
      },
      {
        slug: 'sarvam-and-indian-models',
        name: 'Sarvam and Indian models',
        description: 'India-built speech, translation and text models.',
      },
      {
        slug: 'translation-and-transliteration',
        name: 'Translation and transliteration',
        description: 'Hinglish, script conversion and checking official translations.',
      },
      {
        slug: 'voice-ai-in-indian-languages',
        name: 'Voice AI in Indian languages',
        description: 'Speech recognition and synthesis for Indian accents and scripts.',
      },
      {
        slug: 'ai-for-everyday-bharat',
        name: 'AI for everyday Bharat',
        description: 'Practical low-bandwidth and phone-first AI workflows.',
      },
    ],
  },
  {
    slug: 'pricing',
    name: 'AI pricing and plans in INR',
    shortName: 'Pricing in INR',
    description:
      'Rupee plan prices, GST on foreign subscriptions, bank forex charges, API token costs and active free offers.',
    subcategories: [
      {
        slug: 'plan-prices-india-vs-world',
        name: 'Plan prices: India vs world',
        description: 'Monthly and yearly rupee prices for ChatGPT, Gemini, Claude and Perplexity.',
      },
      {
        slug: 'free-offers-and-telecom-bundles',
        name: 'Free offers and telecom bundles',
        description: 'Jio, Airtel and student offers — what is open and what closed.',
      },
      {
        slug: 'api-and-token-costs',
        name: 'API and token costs',
        description: 'Per-million-token pricing, caching and rupee cost per task.',
      },
      {
        slug: 'gst-and-foreign-billing',
        name: 'GST and foreign billing',
        description: 'OIDAR GST rules, forex markups and invoices for individuals and freelancers.',
      },
      {
        slug: 'student-and-team-plans',
        name: 'Student and team plans',
        description: 'Education discounts and team seat economics in India.',
      },
      {
        slug: 'price-change-log',
        name: 'Price change log',
        description: 'Dated log of major AI plan and API price changes in India.',
      },
    ],
  },
  {
    slug: 'automation',
    name: 'Automation workflows and AI APIs',
    shortName: 'Automation',
    description:
      'RAG pipelines, self-hosted n8n, Zapier vs Make, WhatsApp and Telegram bots, own API keys and scheduled jobs.',
    subcategories: [
      {
        slug: 'n8n',
        name: 'n8n',
        description: 'Self-hosting n8n on Windows or a home server with local or cloud models.',
      },
      {
        slug: 'zapier-and-make',
        name: 'Zapier and Make',
        description: 'Comparing Zapier, Make and n8n on free limits and rupee costs.',
      },
      {
        slug: 'ai-in-sheets-and-office',
        name: 'AI in sheets and office',
        description: 'Safe spreadsheet, document and email automation.',
      },
      {
        slug: 'whatsapp-and-telegram-bots',
        name: 'WhatsApp and Telegram bots',
        description: 'Official APIs, webhooks, rules and message costs in India.',
      },
      {
        slug: 'browser-automation',
        name: 'Browser automation',
        description: 'Reliable headless browser scripts and where AI helps.',
      },
      {
        slug: 'ai-apis-and-own-keys',
        name: 'AI APIs and own keys',
        description: 'BYOK setup, OpenAI-compatible endpoints, rate limits and spend caps.',
      },
      {
        slug: 'chat-with-your-docs-rag',
        name: 'Chat with your docs (RAG)',
        description: 'Chunking, hybrid search, pgvector, permissions and citations.',
      },
      {
        slug: 'scheduled-jobs-and-github-actions',
        name: 'Scheduled jobs and GitHub Actions',
        description: 'Cron automations and CI workflows that stay free and reliable.',
      },
    ],
  },
];

const CATEGORY_MAP = new Map<string, CategoryDef>(AI_CATEGORIES.map((c) => [c.slug, c]));

export function getCategory(slug: string): CategoryDef | undefined {
  return CATEGORY_MAP.get(slug);
}

export function getSubcategory(categorySlug: string, subcategorySlug: string): SubcategoryDef | undefined {
  return CATEGORY_MAP.get(categorySlug)?.subcategories.find((s) => s.slug === subcategorySlug);
}

export function formatSlugLabel(slug: string): string {
  return slug
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}
