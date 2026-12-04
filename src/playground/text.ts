import { t, type Locale } from '../i18n/ui.ts';
import type { ModuleId } from './types.ts';

/** Translated labels of the playground, one set per site language. */
export interface PlaygroundText {
  readonly title: string;
  readonly run: string;
  readonly share: string;
  readonly copied: string;
  readonly reset: string;
  readonly output: string;
  readonly empty: string;
  readonly loading: string;
  readonly ranIn: string;
  readonly noOutput: string;
  readonly docs: string;
  readonly code: string;
  readonly editor: string;
  readonly language: string;
  readonly moduleLabel: string;
  readonly modules: Record<ModuleId, string>;
}

export function playgroundText(locale: Locale): PlaygroundText {
  return {
    title: t(locale, 'play.title'),
    run: t(locale, 'play.run'),
    share: t(locale, 'play.share'),
    copied: t(locale, 'play.copied'),
    reset: t(locale, 'play.reset'),
    output: t(locale, 'play.output'),
    empty: t(locale, 'play.empty'),
    loading: t(locale, 'play.loading'),
    ranIn: t(locale, 'play.ranIn'),
    noOutput: t(locale, 'play.noOutput'),
    docs: t(locale, 'play.docs'),
    code: t(locale, 'play.code'),
    editor: t(locale, 'play.editor'),
    language: t(locale, 'play.language'),
    moduleLabel: t(locale, 'play.moduleLabel'),
    modules: {
      words: t(locale, 'play.module.words'),
      phone: t(locale, 'play.module.phone'),
      ariary: t(locale, 'play.module.ariary'),
      date: t(locale, 'play.module.date'),
      places: t(locale, 'play.module.places'),
    },
  };
}
