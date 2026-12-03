/**
 * The points the places map draws, read at build time from the pinned address spec, so the map
 * shows exactly the data the libraries use.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

export const MAP_LEVELS = ['region', 'district', 'commune', 'fokontany'] as const;
export type MapLevel = (typeof MAP_LEVELS)[number];

export type MapPoint = readonly [
  code: string,
  name: string,
  latitude: number,
  longitude: number,
  areaKm2: number,
];

type Entries = readonly (readonly [string, string])[];
type GeoTable = Readonly<Record<string, readonly [number, number, number]>>;

interface PlacesData {
  readonly bounds: Readonly<Record<string, number>>;
  readonly earth: { readonly radiusKm: number };
  readonly regions: Entries;
  readonly districts: Entries;
  readonly communes: Entries;
  readonly fokontany: Readonly<
    Record<string, readonly string[] | Readonly<Record<string, string>>>
  >;
  readonly geo: Readonly<Record<MapLevel, GeoTable>>;
}

const DATA_FILE = fileURLToPath(
  new URL('../../../spec-address/modules/places/data.yaml', import.meta.url),
);
const NUMBER_WIDTH = 3;
const data = parse(readFileSync(DATA_FILE, 'utf8')) as PlacesData;

function fokontanyNames(): Map<string, string> {
  const names = new Map<string, string>();
  for (const [communeCode, value] of Object.entries(data.fokontany)) {
    const numbered = Array.isArray(value)
      ? value.map((name, index): [string, string] => [
          String(index + 1).padStart(NUMBER_WIDTH, '0'),
          name,
        ])
      : Object.entries(value);
    for (const [number, name] of numbered) names.set(`${communeCode}${number}`, name);
  }
  return names;
}

function namesOf(level: MapLevel): ReadonlyMap<string, string> {
  if (level === 'fokontany') return fokontanyNames();
  const entries = { region: data.regions, district: data.districts, commune: data.communes }[level];
  return new Map(entries);
}

export function pointsOf(level: MapLevel): MapPoint[] {
  const names = namesOf(level);
  return Object.entries(data.geo[level]).map(([code, [latitude, longitude, areaKm2]]) => [
    code,
    names.get(code) ?? code,
    latitude,
    longitude,
    areaKm2,
  ]);
}

export const MAP_BOUNDS = data.bounds;
export const EARTH_RADIUS_KM = data.earth.radiusKm;
