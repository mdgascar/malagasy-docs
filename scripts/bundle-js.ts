/**
 * Bundles the JS ports from their sources into browser ES modules: public/js/malagasy-intl.js
 * (`malagasy-intl` re-exports every intl module) and public/js/malagasy-address.js (`places`).
 * The playground maps `@mdgascar/places` to the second and every other `@mdgascar/*` import to the first.
 */
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const PACKAGES = `${ROOT}ports/js/packages`;

await build({
  entryPoints: [`${PACKAGES}/malagasy-intl/src/index.ts`],
  outfile: `${ROOT}public/js/malagasy-intl.js`,
  bundle: true,
  format: 'esm',
  target: 'es2022',
  minify: true,
  legalComments: 'none',
  logLevel: 'warning',
  plugins: [
    {
      name: 'workspace-packages',
      setup(builder) {
        builder.onResolve({ filter: /^@mdgascar\/[a-z-]+$/ }, (args) => ({
          path: `${PACKAGES}/${args.path.split('/')[1] ?? ''}/src/index.ts`,
        }));
      },
    },
  ],
});
await build({
  entryPoints: [`${ROOT}ports/address-js/packages/places/src/index.ts`],
  outfile: `${ROOT}public/js/malagasy-address.js`,
  bundle: true,
  format: 'esm',
  target: 'es2022',
  minify: true,
  legalComments: 'none',
  logLevel: 'warning',
});
console.log('Bundled the JS ports into public/js/malagasy-intl.js and malagasy-address.js');
