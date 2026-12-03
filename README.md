# malagasy-intl-docs

Documentation and playground for [malagasy-intl](https://github.com/mdgascar/malagasy-intl-spec):
Malagasy number words, Madagascar phone numbers, Ariary amounts and dates, the same in every
language.

**Live site:** <https://mdgascar.github.io/malagasy-intl-docs/>

Built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build), styled with
Tailwind CSS, in English and French.

## Repository layout

```text
src/content/docs/   pages: English at the root, fr/ for French
src/components/     Header, PageTitle and Footer overrides, page components
src/config/         sidebar, site facts
src/i18n/           UI strings outside Starlight's own
spec/               malagasy-intl-spec, git submodule (rules, Public API tables, vectors)
ports/js/           malagasy-intl-js, git submodule
ports/php/          malagasy-intl-php, git submodule
tests/e2e/          Playwright browser tests
```

## Develop

```sh
git clone --recurse-submodules https://github.com/mdgascar/malagasy-intl-docs.git
cd malagasy-intl-docs
just setup
just dev   # http://localhost:4321/malagasy-intl-docs/
```

Needs Node.js 22.18+, pnpm and [just](https://just.systems). See [CONTRIBUTING.md](.github/CONTRIBUTING.md).

## License

[MIT](LICENSE)
