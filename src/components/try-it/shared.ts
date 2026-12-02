/** Helpers shared by the module definitions of the Try it widget. */
import { errorCodeOf } from '../../playground/error-code.ts';

/** A playground snippet that logs one call to @mdgascar/malagasy-intl. */
export const snippet = (names: string, call: string): string =>
  `import { ${names} } from '@mdgascar/malagasy-intl';\n\nconsole.log(${call});\n`;

/** Runs a call that may throw a MalagasyIntlError; keeps the value or the spec error code. */
export function attempt(compute: () => string): { value?: string; error?: string } {
  try {
    return { value: compute() };
  } catch (error) {
    return { error: errorCodeOf(error) ?? String(error) };
  }
}

/** A single-quoted string literal, valid in both JavaScript and PHP. */
export const quote = (text: string): string =>
  `'${text.replaceAll('\\', '\\\\').replaceAll("'", "\\'")}'`;

/** The `system` option as the widget shows it, per language. The default system is left out. */
export const NUMBER_SYSTEMS = {
  standard: 'Standard',
  traditional: 'Traditional',
} as const;
export type WidgetSystem = keyof typeof NUMBER_SYSTEMS;
const DEFAULT_SYSTEM: WidgetSystem = 'standard';

/** `, { system: 'traditional' }` for JavaScript; empty for the default system. */
export function jsSystemArgument(system: WidgetSystem): string {
  return system === DEFAULT_SYSTEM ? '' : `, { system: '${system}' }`;
}

/** `, NumberSystem::Traditional` for PHP; empty for the default system. */
export function phpSystemArgument(system: WidgetSystem): string {
  return system === DEFAULT_SYSTEM ? '' : `, NumberSystem::${NUMBER_SYSTEMS[system]}`;
}
