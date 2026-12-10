export interface ToolDef {
  readonly app: string;
  readonly tool: string;
  readonly label: string;
  readonly href: string;
  readonly description: string;
}

const TOOL_CATALOG: Record<string, Omit<ToolDef, 'app' | 'tool'>> = {
  'dev-tools/json': {
    label: 'JSON Formatter & Validator',
    href: 'https://oriz.in/dev-tools/json/',
    description: 'Format, inspect and validate JSON in your browser.',
  },
  'documents/pdf-text': {
    label: 'Extract Text from PDF',
    href: 'https://oriz.in/pdf/extract-text/',
    description: 'Pull raw text out of a PDF locally on your device.',
  },
  'images/alt-text': {
    label: 'AI Alt Text Generator',
    href: 'https://oriz.in/images/alt-text/',
    description: 'Draft editable WCAG-friendly alt text on your device.',
  },
  'images/bg-remove': {
    label: 'Free Background Remover',
    href: 'https://oriz.in/images/bg-remove/',
    description: 'Remove photo backgrounds in your browser with no upload.',
  },
  'images/ocr': {
    label: 'Image OCR (Text Extractor)',
    href: 'https://oriz.in/images/ocr/',
    description: 'Extract printed text from images offline with Tesseract.js.',
  },
  'money/inflation': {
    label: 'India Inflation Calculator',
    href: 'https://oriz.in/money/inflation/',
    description: 'Measure how rupee purchasing power changes over time.',
  },
  'money/sip': {
    label: 'SIP Calculator',
    href: 'https://oriz.in/money/sip/',
    description: 'Deterministic monthly SIP and compounding calculator.',
  },
  'text/dictate': {
    label: 'Browser Speech to Text',
    href: 'https://oriz.in/text/dictate/',
    description: 'Dictate or transcribe audio right in your browser.',
  },
  'text/rewrite': {
    label: 'Text Rewriter',
    href: 'https://oriz.in/text/rewrite/',
    description: 'Rewrite tone and clarity with keyless or local AI.',
  },
  'text/summarize': {
    label: 'Text Summariser',
    href: 'https://oriz.in/text/summarize/',
    description: 'Summarise long notes or articles in your browser.',
  },
  'text/translate': {
    label: 'Indian-Language Translator',
    href: 'https://oriz.in/text/translate/',
    description: 'Translate text using Chrome built-in AI or your chosen provider.',
  },
};

export function resolveToolLink(app: string, tool: string, customLabel?: string): ToolDef {
  const key = `${app}/${tool}`;
  const found = TOOL_CATALOG[key];
  if (found) {
    return {
      app,
      tool,
      label: customLabel ?? found.label,
      href: found.href,
      description: found.description,
    };
  }
  const fallbackLabel = customLabel ?? `${app} / ${tool}`;
  return {
    app,
    tool,
    label: fallbackLabel,
    href: `https://oriz.in/${app}/${tool}/`,
    description: 'Free browser tool on oriz.in.',
  };
}
