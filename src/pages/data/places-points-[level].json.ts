import type { APIRoute, GetStaticPaths } from 'astro';
import { MAP_LEVELS, pointsOf, type MapLevel } from '../../components/places/map-data.ts';

export const getStaticPaths: GetStaticPaths = () =>
  MAP_LEVELS.map((level) => ({ params: { level } }));

export const GET: APIRoute = ({ params }) =>
  new Response(JSON.stringify(pointsOf(params['level'] as MapLevel)), {
    headers: { 'Content-Type': 'application/json' },
  });
