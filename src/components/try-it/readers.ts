/**
 * Try it widgets for the newer calls of the words and date modules: ordinals, words read back
 * into numbers, and dates read back into calendar fields.
 */
import {
  parseDate,
  parseDateTime,
  spellDateTime,
  spellTime,
} from '../../../ports/js/packages/date-time/src/index.ts';
import {
  parseOrdinal,
  parseWords,
  spellOrdinal,
  type NumberSystem,
} from '../../../ports/js/packages/number-words/src/index.ts';
import { formatAmountInput } from '../../../ports/js/packages/ariary/src/index.ts';
import { formatPhoneInput } from '../../../ports/js/packages/phone-number/src/index.ts';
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

export const readOrdinal: TryModule = {
  initialInput: 'fahatelo',
  options: [],
  inputType: 'text',
  compute(input) {
    const call = `parseOrdinal(${quote(input)})`;
    return {
      ...attempt(() => String(parseOrdinal(input))),
      js: call,
      php: `NumberWords::parseOrdinal(${quote(input)})->value()`,
      snippet: snippet('parseOrdinal', call),
    };
  },
};

export const readDateTime: TryModule = {
  initialInput: "23 Novambra 2026 amin'ny roa ora sy telopolo minitra tolakandro",
  options: [],
  inputType: 'text',
  compute(input) {
    const call = `parseDateTime(${quote(input)})`;
    return {
      ...attempt(() => {
        const { year, month, day, hour, minute } = parseDateTime(input);
        const date = `year: ${String(year)}, month: ${String(month)}, day: ${String(day)}`;
        return `{ ${date}, hour: ${String(hour)}, minute: ${String(minute)} }`;
      }),
      js: call,
      php: `MalagasyDateTime::parse(${quote(input)})`,
      snippet: snippet('parseDateTime', call),
    };
  },
};

export const typePhone: TryModule = {
  initialInput: '0341234',
  options: [],
  inputType: 'text',
  compute(input) {
    const call = `formatPhoneInput(${quote(input)})`;
    return {
      ...attempt(() => formatPhoneInput(input)),
      js: call,
      php: `PhoneNumber::formatInput(${quote(input)})`,
      snippet: snippet('formatPhoneInput', call),
    };
  },
};

export const typeAmount: TryModule = {
  initialInput: '1500',
  options: [],
  inputType: 'text',
  inputMode: 'numeric',
  compute(input) {
    const call = `formatAmountInput(${quote(input)})`;
    return {
      ...attempt(() => formatAmountInput(input)),
      js: call,
      php: `Ariary::formatInput(${quote(input)})`,
      snippet: snippet('formatAmountInput', call),
    };
  },
};
