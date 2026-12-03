/**
 * Draws the COD-AB boundaries small enough for the places map: reads the admin1 to admin4
 * GeoJSON files of the dataset, thins every ring with Douglas-Peucker and writes one compact
 * JSON file per level. Usage: node tools/simplify-boundaries/index.ts <folder with the GeoJSON>
 * <output folder>
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

type Position = readonly [number, number];
type Ring = readonly Position[];
type Polygon = readonly Ring[];

interface Feature {
  readonly properties: Record<string, unknown>;
  readonly geometry: {
    readonly type: 'Polygon' | 'MultiPolygon';
    readonly coordinates: unknown;
  };
}

interface Level {
  readonly name: 'region' | 'district' | 'commune' | 'fokontany';
  readonly file: string;
  readonly codeProperty: string;
  readonly toleranceDegrees: number;
  readonly decimals: number;
  readonly minSpanDegrees: number;
}

const LEVELS: readonly Level[] = [
  {
    name: 'region',
    file: 'mdg_admin1.geojson',
    codeProperty: 'adm1_pcode',
    toleranceDegrees: 0.01,
    decimals: 3,
    minSpanDegrees: 0.02,
  },
  {
    name: 'district',
    file: 'mdg_admin2.geojson',
    codeProperty: 'adm2_pcode',
    toleranceDegrees: 0.015,
    decimals: 3,
    minSpanDegrees: 0.02,
  },
  {
    name: 'commune',
    file: 'mdg_admin3.geojson',
    codeProperty: 'adm3_pcode',
    toleranceDegrees: 0.004,
    decimals: 3,
    minSpanDegrees: 0.002,
  },
  {
    name: 'fokontany',
    file: 'mdg_admin4.geojson',
    codeProperty: 'adm4_pcode',
    toleranceDegrees: 0.0015,
    decimals: 3,
    minSpanDegrees: 0,
  },
];
const MIN_RING_POSITIONS = 4;
const ARGUMENT_COUNT = 2;
const SOURCE_URL = 'https://data.humdata.org/dataset/cod-ab-mdg';

function squaredDistanceToSegment(point: Position, start: Position, end: Position): number {
  const [startX, startY] = start;
  const spanX = end[0] - startX;
  const spanY = end[1] - startY;
  const lengthSquared = spanX * spanX + spanY * spanY;
  const along =
    lengthSquared === 0
      ? 0
      : Math.max(
          0,
          Math.min(1, ((point[0] - startX) * spanX + (point[1] - startY) * spanY) / lengthSquared),
        );
  const offsetX = point[0] - (startX + along * spanX);
  const offsetY = point[1] - (startY + along * spanY);
  return offsetX * offsetX + offsetY * offsetY;
}

function farthestPoint(
  ring: Ring,
  first: number,
  last: number,
): { index: number; distance: number } {
  let farthest = { index: first, distance: 0 };
  for (let index = first + 1; index < last; index += 1) {
    const distance = squaredDistanceToSegment(
      ring[index] as Position,
      ring[first] as Position,
      ring[last] as Position,
    );
    if (distance > farthest.distance) farthest = { index, distance };
  }
  return farthest;
}

function thin(ring: Ring, toleranceDegrees: number): Position[] {
  const keep = new Set<number>([0, ring.length - 1]);
  const pending: [number, number][] = [[0, ring.length - 1]];
  const toleranceSquared = toleranceDegrees * toleranceDegrees;
  for (let range = pending.pop(); range !== undefined; range = pending.pop()) {
    const [first, last] = range;
    const farthest = farthestPoint(ring, first, last);
    if (farthest.distance <= toleranceSquared) continue;
    keep.add(farthest.index);
    pending.push([first, farthest.index], [farthest.index, last]);
  }
  return [...keep].sort((left, right) => left - right).map((index) => ring[index] as Position);
}

function roundTo(value: number, decimals: number): number {
  return Number(value.toFixed(decimals));
}

function isTooSmall(ring: readonly Position[], minSpanDegrees: number): boolean {
  const longitudes = ring.map((position) => position[0]);
  const latitudes = ring.map((position) => position[1]);
  const span = Math.max(
    Math.max(...longitudes) - Math.min(...longitudes),
    Math.max(...latitudes) - Math.min(...latitudes),
  );
  return ring.length < MIN_RING_POSITIONS || span < minSpanDegrees;
}

function flatRing(ring: Ring, level: Level): number[] | undefined {
  const thinned = thin(ring, level.toleranceDegrees);
  return isTooSmall(thinned, level.minSpanDegrees)
    ? undefined
    : thinned.flatMap(([x, y]) => [roundTo(x, level.decimals), roundTo(y, level.decimals)]);
}

function flatPolygon(polygon: Polygon, level: Level): number[][] | undefined {
  const outer = polygon[0];
  const flatOuter = outer === undefined ? undefined : flatRing(outer, level);
  if (flatOuter === undefined) return undefined;
  const holes = polygon
    .slice(1)
    .map((hole) => flatRing(hole, level))
    .filter((hole): hole is number[] => hole !== undefined);
  return [flatOuter, ...holes];
}

function polygonsOf(feature: Feature): Polygon[] {
  return feature.geometry.type === 'Polygon'
    ? [feature.geometry.coordinates as Polygon]
    : (feature.geometry.coordinates as Polygon[]);
}

function shapesOf(folder: string, level: Level): Record<string, number[][][]> {
  const collection = JSON.parse(readFileSync(join(folder, level.file), 'utf8')) as {
    features: Feature[];
  };
  const shapes: Record<string, number[][][]> = {};
  for (const feature of collection.features) {
    const code = String(feature.properties[level.codeProperty]);
    shapes[code] = polygonsOf(feature)
      .map((polygon) => flatPolygon(polygon, level))
      .filter((polygon): polygon is number[][] => polygon !== undefined);
  }
  return shapes;
}

function main(): void {
  const [folder, output] = process.argv.slice(ARGUMENT_COUNT);
  if (folder === undefined || output === undefined) {
    throw new Error('Usage: node tools/simplify-boundaries/index.ts <folder> <output folder>');
  }
  mkdirSync(output, { recursive: true });
  for (const level of LEVELS) {
    const shapes = shapesOf(folder, level);
    writeFileSync(
      join(output, `places-shapes-${level.name}.json`),
      `${JSON.stringify({ source: SOURCE_URL, shapes })}\n`,
    );
  }
}

main();
