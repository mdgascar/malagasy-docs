/**
 * Landing demo data. Every value shown on the landing page is computed here, at build time, by
 * the library itself (the pinned ports/js submodule), so the page can never show a wrong result.
 */
import { formatAriary, spellAriary } from '../../../ports/js/packages/ariary/src/index.ts';
import { formatDate } from '../../../ports/js/packages/date-time/src/index.ts';
import { spell } from '../../../ports/js/packages/number-words/src/index.ts';
import {
  OPERATOR_NAMES,
  formatPhone,
  parsePhone,
} from '../../../ports/js/packages/phone-number/src/index.ts';
import { findPlace } from '../../../ports/address-js/packages/places/src/index.ts';
import { AMOUNT, DATE, PHONE } from './samples.ts';

export type FieldId = 'amount' | 'words' | 'phone' | 'date';

/** Preview values, from the library. */
export const fields: Record<FieldId, string> = {
  amount: formatAriary(AMOUNT),
  words: spellAriary(AMOUNT),
  phone: formatPhone(PHONE, 'international'),
  date: formatDate(DATE, 'full'),
};
export const operatorName: string = OPERATOR_NAMES[parsePhone(PHONE).operator];

const MODULE_EXAMPLE_NUMBER = 2026;
const MODULE_EXAMPLE_AMOUNT = 1500.5;
const PLACE_EXAMPLE_CODE = 'MG11102';

/** One-line examples for the intl modules, computed by the library. */
export const intlModules = [
  {
    id: 'words',
    call: `spell(${String(MODULE_EXAMPLE_NUMBER)})`,
    result: spell(MODULE_EXAMPLE_NUMBER),
  },
  {
    id: 'phone',
    call: `formatPhone('${PHONE}', 'national')`,
    result: formatPhone(PHONE, 'national'),
  },
  {
    id: 'ariary',
    call: `formatAriary(${String(MODULE_EXAMPLE_AMOUNT)})`,
    result: formatAriary(MODULE_EXAMPLE_AMOUNT),
  },
  {
    id: 'date',
    call: `formatDate('${DATE}', 'full')`,
    result: formatDate(DATE, 'full'),
  },
] as const;

/** One-line examples for the address modules, computed by the library. */
export const addressModules = [
  {
    id: 'places',
    call: `findPlace('${PLACE_EXAMPLE_CODE}')`,
    result: findPlace(PLACE_EXAMPLE_CODE).name,
  },
] as const;

const INTL_NPM = '@mdgascar/malagasy-intl';
const ADDRESS_NPM = '@mdgascar/places';

export const installs = {
  js: [
    { manager: 'npm', commands: [`npm i ${INTL_NPM}`, `npm i ${ADDRESS_NPM}`] },
    { manager: 'pnpm', commands: [`pnpm add ${INTL_NPM}`, `pnpm add ${ADDRESS_NPM}`] },
    { manager: 'bun', commands: [`bun add ${INTL_NPM}`, `bun add ${ADDRESS_NPM}`] },
  ],
  php: ['composer require mdgascar/malagasy-intl', 'composer require mdgascar/malagasy-address'],
  laravel: [
    'composer require mdgascar/malagasy-intl-laravel',
    'composer require mdgascar/malagasy-address-laravel',
  ],
  symfony: [
    'composer require mdgascar/malagasy-intl-symfony',
    'composer require mdgascar/malagasy-address-symfony',
  ],
} as const;
