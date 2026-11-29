/**
 * Try it widgets for the newer calls of the words and date modules: ordinals, words read back
 * into numbers, and dates read back into calendar fields.
 */
import {
  parseDate,
  spellDateTime,
  spellTime,
} from '../../../ports/js/packages/date-time/src/index.ts';
import {
  parseWords,
  spellOrdinal,
  type NumberSystem,
} from '../../../ports/js/packages/number-words/src/index.ts';
import { attempt, quote, snippet } from './shared.ts';
import type { TryModule } from './types.ts';

/** System option → PHP enum case. The first system shown is the widget's default. */
const SYSTEMS = {
  standard: 'Standard',
  traditional: 'Traditional',
} as const satisfies Record<NumberSystem, string>;
const DEFAULT_SYSTEM: NumberSystem = 'standard';

export const ordinal: TryModule = {
  initialInput: '3',
  options: Object.keys(SYSTEMS),
  inputType: 'text',
  inputMode: 'numeric',
  compute(input, option) {
    const system = option as NumberSystem;
    const isDefault = system === DEFAULT_SYSTEM;
    const call = isDefault
      ? `spellOrdinal(${input})`
      : `spellOrdinal(${input}, { system: '${system}' })`;
    const phpSystem = isDefault ? '' : `, NumberSystem::${SYSTEMS[system]}`;
    return {
      ...attempt(() => spellOrdinal(input, { system })),
      js: call,
      php: `NumberWords::spellOrdinal(${input}${phpSystem})`,
      snippet: snippet('spellOrdinal', call),
    };
  },
};

export const readWords: TryModule = {
  initialInput: 'enina amby roapolo sy roa arivo',
  options: [],
  inputType: 'text',
  compute(input) {
    const call = `parseWords(${quote(input)})`;
    return {
      ...attempt(() => String(parseWords(input))),
      js: call,
      php: `NumberWords::parse(${quote(input)})->value()`,
      snippet: snippet('parseWords', call),
    };
  },
};

export const readDate: TryModule = {
  initialInput: '23 Novambra 2026',
  options: [],
  inputType: 'text',
  compute(input) {
    const call = `parseDate(${quote(input)})`;
    return {
      ...attempt(() => {
        const { year, month, day } = parseDate(input);
        return `{ year: ${String(year)}, month: ${String(month)}, day: ${String(day)} }`;
      }),
      js: call,
      php: `MalagasyDate::parse(${quote(input)})`,
      snippet: snippet('parseDate', call),
    };
  },
};

export const spellTimeModule: TryModule = {
  initialInput: '14:30',
  options: [],
  inputType: 'text',
  compute(input) {
    const call = `spellTime(${quote(input)})`;
    return {
      ...attempt(() => spellTime(input)),
      js: call,
      php: `MalagasyTime::fromString(${quote(input)})->spell()`,
      snippet: snippet('spellTime', call),
    };
  },
};

export const spellDateTimeModule: TryModule = {
  initialInput: '2026-11-23T14:30',
  options: [],
  inputType: 'text',
  compute(input) {
    const call = `spellDateTime(${quote(input)})`;
    return {
      ...attempt(() => spellDateTime(input)),
      js: call,
      php: `MalagasyDateTime::fromString(${quote(input)})->spell()`,
      snippet: snippet('spellDateTime', call),
    };
  },
};
