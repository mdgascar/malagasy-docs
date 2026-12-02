/** Real-world uses shown on the docs Use cases page, computed by the library at build time. */
import {
  fmgToAriary,
  formatAriary,
  formatFmg,
  parseAriary,
  spellAriary,
} from '../../../ports/js/packages/ariary/src/index.ts';
import { formatDate, monthName } from '../../../ports/js/packages/date-time/src/index.ts';
import { spell } from '../../../ports/js/packages/number-words/src/index.ts';
import {
  OPERATOR_NAMES,
  parsePhone,
  safeParsePhone,
} from '../../../ports/js/packages/phone-number/src/index.ts';

const UNKNOWN_OPERATOR_PHONE = '031 12 345 67';
const KNOWN_OPERATOR_PHONE = '034 12 345 67';
const signup = safeParsePhone(UNKNOWN_OPERATOR_PHONE);
const knownPhone = parsePhone(KNOWN_OPERATOR_PHONE);
const CHEQUE_AMOUNT = 1_250_000;
const TYPED_AMOUNT = 'Ar 1.500,50';
const OLD_FRANCS = 7500;
const TRADITIONAL_NUMBER = 30_000_000;
const THOUSANDS_GROUP = /\B(?=(\d{3})+$)/g;

function underscored(value: number): string {
  return String(value).replace(THOUSANDS_GROUP, '_');
}
const INDEPENDENCE_DAY = '2026-06-26';
const JUNE = 6;

export type UseCaseId = 'signup' | 'cheque' | 'form' | 'francs' | 'traditional' | 'calendar';

/** Real-world uses: TypeScript to write, and the result the library gives for it. */
interface UseCase {
  id: UseCaseId;
  code: string;
  results: string[];
}

const useCases: UseCase[] = [
  {
    id: 'signup',
    code: `const result = safeParsePhone(input);
if (!result.success) return showError(result.error.code);
save(result.data.e164, result.data.operator);`,
    results: [
      `'${UNKNOWN_OPERATOR_PHONE}' → ${signup.success ? '' : signup.error.code}`,
      `'${KNOWN_OPERATOR_PHONE}' → ${knownPhone.e164}, ${OPERATOR_NAMES[knownPhone.operator]}`,
    ],
  },
  {
    id: 'cheque',
    code: `spellAriary(${String(CHEQUE_AMOUNT)});`,
    results: [spellAriary(CHEQUE_AMOUNT)],
  },
  {
    id: 'form',
    code: `const amount: number = parseAriary('${TYPED_AMOUNT}');
formatAriary(amount, { symbolPosition: 'after' });`,
    results: [
      String(parseAriary(TYPED_AMOUNT)),
      formatAriary(parseAriary(TYPED_AMOUNT), { symbolPosition: 'after' }),
    ],
  },
  {
    id: 'francs',
    code: `formatFmg(${String(OLD_FRANCS)});
fmgToAriary(${String(OLD_FRANCS)});`,
    results: [formatFmg(OLD_FRANCS), `${String(fmgToAriary(OLD_FRANCS))} ariary`],
  },
  {
    id: 'traditional',
    code: `spell(${underscored(TRADITIONAL_NUMBER)});
spell(${underscored(TRADITIONAL_NUMBER)}, { system: 'traditional' });`,
    results: [spell(TRADITIONAL_NUMBER), spell(TRADITIONAL_NUMBER, { system: 'traditional' })],
  },
  {
    id: 'calendar',
    code: `formatDate('${INDEPENDENCE_DAY}', 'full');
monthName(${String(JUNE)}, 'abbreviated');`,
    results: [formatDate(INDEPENDENCE_DAY, 'full'), monthName(JUNE, 'abbreviated')],
  },
];

/** A use case by id, for the docs Use cases page. */
export function useCaseById(id: UseCaseId): UseCase {
  const found = useCases.find((item) => item.id === id);
  if (found === undefined) throw new Error(`No use case "${id}"`);
  return found;
}
