<p align="center"><img src="https://raw.githubusercontent.com/mdgascar/.github/main/profile/assets/mark.png" alt="md.gascar" width="72"></p>

# malagasy-docs

Documentation and playground for the Mdgascar libraries, one section per family:

- [malagasy-intl](https://github.com/mdgascar/malagasy-intl-spec): Malagasy number words, Madagascar
  phone numbers, Ariary amounts and dates.
- [malagasy-address](https://github.com/mdgascar/malagasy-address-spec): the regions, districts,
  communes and fokontany of Madagascar.

The same in every language.

**Live site:** <https://mdgascar.github.io/malagasy-docs/>

Built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build), styled with
Tailwind CSS, in English and French.

## Repository layout

```text
src/content/docs/   pages: English at the root, fr/ for French
src/components/     Header, PageTitle and Footer overrides, page components
src/config/         sidebar, site facts
src/i18n/           UI strings outside Starlight's own
spec/               malagasy-intl-spec, git submodule (rules, Public API tables, vectors)
spec-address/       malagasy-address-spec, git submodule (same, for the address family)
ports/js/           malagasy-intl-js, git submodule
ports/php/          malagasy-intl-php, git submodule
tests/e2e/          Playwright browser tests
```

## Develop

```sh
git clone --recurse-submodules https://github.com/mdgascar/malagasy-docs.git
cd malagasy-docs
just setup
just dev   # http://localhost:4321/malagasy-docs/
```

Needs Node.js 22.18+, pnpm and [just](https://just.systems). See [CONTRIBUTING.md](.github/CONTRIBUTING.md).

## License

[MIT](LICENSE)
