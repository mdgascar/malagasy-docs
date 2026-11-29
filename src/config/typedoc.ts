/**
 * JavaScript API reference generated from the TSDoc comments of the JS port (every export has one).
 */
import starlightTypeDoc from 'starlight-typedoc';

const MODULES = ['number-words', 'phone-number', 'ariary', 'date-time'];

export const typeDocPlugin = starlightTypeDoc({
  entryPoints: MODULES.map((module) => `./ports/js/packages/${module}/src/index.ts`),
  tsconfig: './tsconfig.typedoc.json',
  output: 'docs/reference/js',
  sidebar: { label: 'JavaScript API', collapsed: true },
  typeDoc: {
    excludeExternals: true,
    router: 'module',
    pageTitleTemplates: { module: '@mdgascar/{name}' },
    disableSources: true,
    plugin: ['./scripts/typedoc-module-names.mjs'],
  },
});
