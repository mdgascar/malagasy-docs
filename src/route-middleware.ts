/** Adjusts Starlight route data before each page renders. */
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import type { StarlightRouteData } from '@astrojs/starlight/route-data';

type Entry = StarlightRouteData['sidebar'][number];
type Route = StarlightRouteData;

const INSTALLATION = /\/docs\/(intl|address)\/installation\//;
const JS_REFERENCE = /\/docs\/intl\/reference\/js\/([\w-]+)\/$/;
const PROJECT_PATH = /\/docs\/(intl|address)\//;
const PROJECT_ORDER = ['intl', 'address'];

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

/** Show only the tree of the project the page belongs to. */
function keepProject(route: Route, path: string): void {
  const project = PROJECT_PATH.exec(path)?.[1];
  const group = route.sidebar[project === undefined ? -1 : PROJECT_ORDER.indexOf(project)];
  if (group?.type === 'group') route.sidebar = group.entries;
}

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  const path = context.url.pathname;
  keepProject(route, path);
  markInstallation(route.sidebar, path);
  const module = JS_REFERENCE.exec(path)?.[1];
  if (module !== undefined) retitleJsReference(route, module);
});
