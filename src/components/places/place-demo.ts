/**
 * What the places pages show, computed at build time by the library itself (the pinned
 * ports/address-js submodule), so a page can never show a wrong result.
 */
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import {
  loadPlaces,
  type BlobReader,
} from '../../../ports/address-js/packages/places/src/index.ts';

const DATA_DIR = fileURLToPath(
  new URL('../../../ports/address-js/packages/places/data/', import.meta.url),
);
const readBlob: BlobReader = async (path) =>
  JSON.parse(await readFile(`${DATA_DIR}${path}`, 'utf8'));

const DEMO_FOKONTANY_CODE = 'MG11121001012';
const DEMO_DISTRICT_CODE = 'MG11121';
const DEMO_REGION_CODE = 'MG11';
const DEMO_SEARCH_TEXT = 'mahamasina';
const SHOWN_NAMES = 3;
const NAME_SEPARATOR = ', ';

export interface LevelStep {
  readonly level: 'region' | 'district' | 'commune' | 'fokontany';
  readonly code: string;
  readonly segment: string;
  readonly name: string;
}

const { findPlace, listPlaces, searchPlaces } = await loadPlaces({
  read: readBlob,
  regions: ['MG11'],
});

function pathOf(code: string): string {
  const place = findPlace(code);
  return [place.name, ...place.parents.map((parent) => parent.name).reverse()].join(NAME_SEPARATOR);
}

function namesOf(places: readonly { readonly name: string }[]): string {
  return places
    .slice(0, SHOWN_NAMES)
    .map((place) => place.name)
    .join(NAME_SEPARATOR);
}

/** The demo fokontany and the places that contain it, from the region down, with the part of the code each level adds. */
export const chain: readonly LevelStep[] = (() => {
  const place = findPlace(DEMO_FOKONTANY_CODE);
  const steps = [...place.parents, place];
  return steps.map((step, index) => ({
    level: step.level,
    code: step.code,
    segment: step.code.slice(steps[index - 1]?.code.length ?? 0),
    name: step.name,
  }));
})();

const districts = listPlaces(DEMO_REGION_CODE);

/** One row per thing a developer can do: what you have, the call, what you get. */
export const flows = [
  {
    id: 'find',
    have: DEMO_DISTRICT_CODE,
    call: `findPlace('${DEMO_DISTRICT_CODE}')`,
    get: pathOf(DEMO_DISTRICT_CODE),
  },
  {
    id: 'list',
    have: DEMO_REGION_CODE,
    call: `listPlaces('${DEMO_REGION_CODE}')`,
    get: `${String(districts.length)}: ${namesOf(districts)}, …`,
  },
  {
    id: 'search',
    have: DEMO_SEARCH_TEXT,
    call: `searchPlaces('${DEMO_SEARCH_TEXT}')`,
    get: namesOf(searchPlaces(DEMO_SEARCH_TEXT)),
  },
  {
    id: 'format',
    have: DEMO_DISTRICT_CODE,
    call: `formatPlace('${DEMO_DISTRICT_CODE}')`,
    get: pathOf(DEMO_DISTRICT_CODE),
  },
] as const;
