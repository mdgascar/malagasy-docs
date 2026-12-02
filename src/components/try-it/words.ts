import { spell, type NumberSystem } from '../../../ports/js/packages/number-words/src/index.ts';
import {
  attempt,
  jsSystemArgument,
  NUMBER_SYSTEMS,
  phpSystemArgument,
  quote,
  snippet,
} from './shared.ts';
import type { TryModule } from './types.ts';

/**
 * The field holds text, so the widget spells it as decimal text: every digit exact, and
 * '1 500' shows INVALID_FORMAT like the library. The call shown is a plain number when a number
 * would keep every digit, and text otherwise ('1500.25' stays a number).
 */
function argument(input: string): string {
  const value = Number(input);
  return input !== '' && String(value) === input ? input : quote(input);
}

function jsCall(input: string, system: NumberSystem): string {
  return `spell(${argument(input)}${jsSystemArgument(system)})`;
}

/** PHP has one method for every number type: spell(int|float|string). */
function phpCall(input: string, system: NumberSystem): string {
  return `NumberWords::spell(${argument(input)}${phpSystemArgument(system)})`;
}

export const words: TryModule = {
  initialInput: '2026',
  options: Object.keys(NUMBER_SYSTEMS),
  inputType: 'text',
  inputMode: 'decimal',
  compute(input, option) {
    const system = option as NumberSystem;
    const call = jsCall(input, system);
    return {
      ...attempt(() => spell(input, { system })),
      js: call,
      php: phpCall(input, system),
      snippet: snippet('spell', call),
    };
  },
};
