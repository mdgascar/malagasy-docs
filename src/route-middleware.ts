/** Adjusts Starlight route data before each page renders. */
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import type { StarlightRouteData } from '@astrojs/starlight/route-data';
import { familyOfPath, familyStyle } from './config/family.ts';

type Entry = StarlightRouteData['sidebar'][number];
type Route = StarlightRouteData;

const INSTALLATION = /\/docs\/installation\//;
const JS_REFERENCE = /\/docs\/reference\/js\/([\w-]+)\/$/;

/** Keep "Installation" current on every installation method page (like tailwindcss.com/docs). */
function markInstallation(entries: Entry[], path: string): void {
  for (const entry of entries) {
    if (entry.type === 'group') markInstallation(entry.entries, path);
    else if (INSTALLATION.test(entry.href) && INSTALLATION.test(path)) entry.isCurrent = true;
  }
}

/** Generated JS reference pages are titled after the folder ("phone"); show the npm name. */
function retitleJsReference(route: Route, module: string): void {
  const title = `@mdgascar/${module}`;
  route.entry.data.title = title;
  for (const tag of route.head) {
    if (tag.tag === 'title') tag.content = tag.content?.replace(module, title);
  }
}

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  const path = context.url.pathname;
  markInstallation(route.sidebar, path);
  const style = familyStyle(familyOfPath(path));
  if (style !== undefined) route.head.push({ tag: 'style', attrs: {}, content: style });
  const module = JS_REFERENCE.exec(path)?.[1];
  if (module !== undefined) retitleJsReference(route, module);
});
