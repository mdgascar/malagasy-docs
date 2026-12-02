/** A tiny syntax highlighter for the sample code blocks, rendered as HTML spans. */

type TokenKind = 'plain' | 'keyword' | 'string' | 'number' | 'fn' | 'type' | 'var' | 'punct';

interface Token {
  kind: TokenKind;
  text: string;
}

const KEYWORDS = new Set([
  'import',
  'from',
  'const',
  'let',
  'use',
  'new',
  'return',
  'export',
  'default',
  'function',
  'class',
  'if',
]);

/** Strings, numbers (with _ separators), PHP variables, words, then any other single character. */
const TOKEN = /('[^']*')|(\b\d[\d_]*\b)|(\$\w+)|([A-Za-z_@]\w*)|(\s+)|(.)/g;
const TYPE_START = /^[A-Z@]/;
const HTML_ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
};

function wordKind(word: string, after: string): TokenKind {
  if (KEYWORDS.has(word)) return 'keyword';
  if (after.startsWith('(')) return 'fn';
  return TYPE_START.test(word) ? 'type' : 'plain';
}

function kindOf(match: RegExpMatchArray, source: string): TokenKind {
  const [text, string, number, variable, word, space] = match;
  if (string) return 'string';
  if (number) return 'number';
  if (variable) return 'var';
  if (space) return 'plain';
  if (!word) return 'punct';
  return wordKind(word, source.slice((match.index ?? 0) + text.length));
}

function tokenize(source: string): Token[] {
  const tokens: Token[] = [];
  for (const match of source.matchAll(TOKEN)) {
    const kind = kindOf(match, source);
    const last = tokens.at(-1);
    if (last?.kind === kind) last.text += match[0];
    else tokens.push({ kind, text: match[0] });
  }
  return tokens;
}

function escapeHtml(text: string): string {
  return text.replace(/[&<>"]/g, (character) => HTML_ESCAPES[character] ?? character);
}

function lineHtml(source: string): string {
  const spans = tokenize(source)
    .map((token) => `<span class="tk-${token.kind}">${escapeHtml(token.text)}</span>`)
    .join('');
  return `<span class="mg-line">${spans === '' ? ' ' : spans}</span>`;
}

/**
 * The highlighted lines of a source as one HTML string: inside <pre>, any whitespace between
 * the line elements would show as blank lines, so they are joined with nothing in between.
 *
 * @example
 * highlightHtml("const a = 'b';")
 */
export function highlightHtml(source: string): string {
  return source.split('\n').map(lineHtml).join('');
}
