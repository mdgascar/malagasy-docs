/** The accent colours a reader can pick, the key they are stored under and the script that applies them. */
export const ACCENTS = ['blue', 'purple', 'yellow', 'green'] as const;
export type Accent = (typeof ACCENTS)[number];

export const DEFAULT_ACCENT: Accent = 'blue';
export const ACCENT_STORAGE_KEY = 'mg-accent';

/** Runs before the first paint, so the page never flashes the default accent. */
export const ACCENT_INIT_SCRIPT = `(() => {
  try {
    const accent = localStorage.getItem('${ACCENT_STORAGE_KEY}');
    if (${JSON.stringify(ACCENTS)}.includes(accent)) document.documentElement.dataset.accent = accent;
  } catch {}
})();`;
