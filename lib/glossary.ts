export interface GlossaryEntry {
  readonly id: string;
  readonly term: string;
  readonly aliases?: readonly string[];
  readonly short: string;
  readonly detail: string;
  readonly learnMoreSlug?: string;
}

export const AI_GLOSSARY: readonly GlossaryEntry[] = [
  {
    id: 'rag',
    term: 'RAG',
    aliases: ['Retrieval-Augmented Generation', 'retrieval-augmented generation'],
    short: 'Fetching matching passages from your own documents before asking an LLM to answer.',
    detail:
      'Retrieval-Augmented Generation splits documents into chunks, searches them for relevant evidence and passes only those passages to the model so answers stay grounded and citable.',
    learnMoreSlug: 'rag-retrieval-augmented-generation-guide',
  },
  {
    id: 'mcp',
    term: 'MCP',
    aliases: ['Model Context Protocol'],
    short: 'An open protocol that lets any AI agent plug into external tools and data sources.',
    detail:
      'Model Context Protocol standardises how coding agents and chat apps discover tools, read resources and invoke actions without writing a custom adapter per client.',
    learnMoreSlug: 'model-context-protocol-mcp-guide',
  },
  {
    id: 'quantization',
    term: 'quantization',
    aliases: ['Q4_K_M'],
    short:
      'Storing model weights with fewer bits (such as 4-bit instead of 16-bit) so models fit in laptop RAM.',
    detail:
      'Lower-precision formats like 4-bit Q4_K_M cut memory size and boost CPU generation speed by about 3 to 4 times with only a small quality drop.',
    learnMoreSlug: 'run-llm-locally-16gb-laptop',
  },
  {
    id: 'embeddings',
    term: 'embeddings',
    aliases: ['embedding'],
    short: 'Lists of numbers that represent the meaning of a text so similar ideas land close together.',
    detail:
      'Vector search converts documents and user queries into embeddings and ranks matches by geometric similarity, catching paraphrases that keyword search misses.',
    learnMoreSlug: 'rag-retrieval-augmented-generation-guide',
  },
  {
    id: 'hallucination',
    term: 'hallucination',
    aliases: ['hallucinations'],
    short: 'A confident, fluent answer that invents facts, numbers or citations not in any source.',
    detail:
      'Language models predict likely next tokens rather than looking up verified facts, so unverified claims must always be checked against primary sources.',
    learnMoreSlug: 'ai-hallucinations-fact-checking',
  },
  {
    id: 'tokens',
    term: 'token',
    aliases: ['tokens'],
    short: 'A small piece of text (roughly three-quarters of an English word) that models read and bill by.',
    detail:
      'APIs price input and output per million tokens. Indian-language scripts often split into more tokens per word than English, raising cost and latency.',
    learnMoreSlug: 'ai-api-token-costs-india',
  },
  {
    id: 'context-window',
    term: 'context window',
    short: 'The maximum amount of text (prompt, files and reply combined) a model can hold in one turn.',
    detail:
      'Exceeding the context window drops earlier conversation or fails the request. Very long contexts also raise token cost and can dilute retrieval accuracy.',
    learnMoreSlug: 'prompt-engineering-practical-guide',
  },
  {
    id: 'webgpu',
    term: 'WebGPU',
    short: 'A browser API that lets web pages run small AI models on your device GPU without uploading data.',
    detail:
      'WebGPU powers in-browser runtimes like WebLLM and transformers.js so background removal, speech transcription and tiny LLMs run privately inside a tab.',
    learnMoreSlug: 'browser-ai-webgpu-guide',
  },
  {
    id: 'bhashini',
    term: 'BHASHINI',
    short:
      'India’s national public digital platform for translation, speech and OCR across Indian languages.',
    detail:
      'Run under MeitY’s National Language Translation Mission, BHASHINI aggregates hundreds of open models across dozens of Indian text and voice languages.',
    learnMoreSlug: 'indian-language-ai-bhashini-sarvam-guide',
  },
  {
    id: 'c2pa',
    term: 'C2PA',
    aliases: ['Content Credentials'],
    short:
      'A cryptographic metadata standard that records how an image, video or audio file was created or edited.',
    detail:
      'Coalition for Content Provenance and Authenticity (C2PA) manifests help platforms and readers verify whether media came from a camera or an AI generator.',
    learnMoreSlug: 'deepfakes-india-it-rules-2026',
  },
  {
    id: 'synthid',
    term: 'SynthID',
    short: 'Google DeepMind’s imperceptible watermark embedded directly inside AI-generated media.',
    detail:
      'Unlike file metadata that can be stripped on re-upload, SynthID embeds subtle statistical signals into pixels, audio or text to survive light edits.',
    learnMoreSlug: 'ai-images-video-voice-guide',
  },
  {
    id: 'oidar',
    term: 'OIDAR',
    short: 'Online Information and Database Access or Retrieval services under India’s IGST Act.',
    detail:
      'Foreign digital subscriptions sold to individuals in India fall under OIDAR rules, making the overseas supplier responsible for charging and remitting GST.',
    learnMoreSlug: 'ai-subscription-prices-india',
  },
  {
    id: 'golden-set',
    term: 'golden set',
    short:
      'A fixed collection of real user questions with written grading rubrics used to evaluate an LLM app.',
    detail:
      'Running every prompt or model change against a 40 to 100 question golden set replaces guesswork with measurable pass rates and confidence intervals.',
    learnMoreSlug: 'evaluating-llm-applications',
  },
  {
    id: 'pgvector',
    term: 'pgvector',
    short: 'An open-source PostgreSQL extension for storing embeddings and running vector similarity search.',
    detail:
      'Using pgvector lets teams combine SQL permission filters, full-text keyword search and vector ranking inside one Postgres database.',
    learnMoreSlug: 'rag-retrieval-augmented-generation-guide',
  },
  {
    id: 'wcag',
    term: 'WCAG',
    short: 'Web Content Accessibility Guidelines — the international standard for accessible websites.',
    detail:
      'WCAG 2.2 criterion 1.1.1 requires meaningful text alternatives (alt text) for informative images and empty alt attributes for decorative ones.',
    learnMoreSlug: 'ai-alt-text-guide',
  },
  {
    id: 'byok',
    term: 'BYOK',
    short:
      'Bring Your Own Key — supplying your own API key so a browser app calls your chosen provider directly.',
    detail:
      'In a strictly client-side BYOK app, the key stays on your device and requests go straight to the provider you configured, with no middleman server.',
    learnMoreSlug: 'ai-apis-own-keys-guide',
  },
];

const GLOSSARY_BY_ID = new Map<string, GlossaryEntry>(AI_GLOSSARY.map((entry) => [entry.id, entry]));

export function getGlossaryEntry(id: string): GlossaryEntry | undefined {
  return GLOSSARY_BY_ID.get(id);
}
