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
import {
  attempt,
  jsSystemArgument,
  NUMBER_SYSTEMS,
  phpSystemArgument,
  quote,
  snippet,
} from './shared.ts';
import type { TryModule } from './types.ts';

export const ordinal: TryModule = {
  initialInput: '3',
  options: Object.keys(NUMBER_SYSTEMS),
  inputType: 'text',
  inputMode: 'numeric',
  compute(input, option) {
    const system = option as NumberSystem;
    const call = `spellOrdinal(${input}${jsSystemArgument(system)})`;
    return {
      ...attempt(() => spellOrdinal(input, { system })),
      js: call,
      php: `NumberWords::spellOrdinal(${input}${phpSystemArgument(system)})`,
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
