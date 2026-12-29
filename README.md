# @cp0x/site-menu

The top menu of [cp0x.com](https://cp0x.com) as one custom element, `<cp0x-site-menu>`: the header links (Deals, For Projects, Reports, Permissionless Interfaces, Delegations, Staking) and the "More" entry with its full-width panel. On a narrow screen it becomes the burger with a drawer. It is the same menu in the site and in every cp0x interface, whatever they are built with: React, Vue or plain HTML. English, Russian and Chinese.

The package has no dependencies. Its styles and the Space Mono font are inside the script, and the element draws itself in a shadow root, so the page's styles and the menu's do not touch each other.

## Install

The package is published as a file attached to each [release](https://github.com/cp0x-org/cp0x-site-menu/releases) of this repository. Put the address of that file in `package.json`:

```json
"dependencies": {
  "@cp0x/site-menu": "https://github.com/cp0x-org/cp0x-site-menu/releases/download/v0.1.0/cp0x-site-menu-0.1.0.tgz"
}
```

To take a new version, change the version in that address (both places) and install.

## Use

Import the package once; that registers the element. Then put the element in the page header.

```html
<header>
  <a href="/">Logo</a>
  <cp0x-site-menu locale="ru"></cp0x-site-menu>
  <button>Connect wallet</button>
</header>
```

```ts
import "@cp0x/site-menu";
```

The header must be a flex row and a positioned box (`position: relative` or `sticky`). The links come where the element stands, the burger moves to the end of the row, and the panel hangs under the header across its whole width.

### React

```tsx
import "@cp0x/site-menu";
import type {} from "@cp0x/site-menu/react"; // JSX types of the element

<cp0x-site-menu locale={locale} mobile-below={1199} />
```

With `AppShell` of `@cp0x/pi-ui`, pass the element as `menu`.

### Vue

Tell the compiler that the tag is a custom element, then use it in a template.

```ts
// vite.config.ts
vue({template: {compilerOptions: {isCustomElement: (tag) => tag === "cp0x-site-menu"}}});
```

```vue
<cp0x-site-menu :locale="locale" origin="" same-tab :current="route.name" />
```

## Attributes

All are optional. Changing one redraws the menu.

| Attribute | Default | Meaning |
| --- | --- | --- |
| `locale` | `lang` of `<html>`, then English | Page locale such as `zh-CN`. The menu is in English, Russian or Chinese. |
| `mobile-below` | `960` | The burger replaces the links up to this viewport width in px. Raise it when the header has no room for the links. |
| `origin` | `https://cp0x.com` | Where the site's own pages live. The site itself passes `""` for relative links. |
| `icon-base` | `<origin>/uploads/icons/` | Folder of the panel icons, with the trailing slash. |
| `same-tab` | absent | Present: the site's own pages open in the same tab, as on the site. Absent: they open in a new tab, so an interface keeps its state. Links that leave cp0x.com always open in a new tab. |
| `current` | none | Id of the header link to mark as the current page: `deals`, `for_projects`, `reports`, `pi`, `delegations`, `staking`. |

The page can set three custom properties on the element or above it: `--cp0x-menu-font` (the panel's text face; the page's own by default), `--cp0x-menu-header-h` (header height, `64px`; the panel never grows past the screen under it) and `--cp0x-menu-z` (layer of the phone drawer, `40`).

The icons of the panel are loaded from cp0x.com. An icon that does not load is replaced by the first letter of the title.

## Behaviour

- Hovering "More" opens the panel; it closes 160 ms after the pointer leaves. A click toggles it. Escape closes it.
- The burger opens a drawer that fills the screen under the header; the page behind it does not scroll.
- Keyboard: Enter or Space on the burger opens the drawer, Tab moves into it, Tab past either end comes back to the burger, Escape closes it and returns focus to the burger.

## The menu as data

A page that draws the menu itself can read the same content without the element:

```ts
import {siteMenu} from "@cp0x/site-menu/data";

const menu = siteMenu("ru"); // {language, links, more, explore: {title, subtitle, community, sections, social}}
```

## Changing the menu

The content is in `src/data.ts`: the header links and the sections of the panel, each text in three languages. It mirrors `vue/src/router.js` and `vue/src/pages/front/components/exploreMenu.js` of cp0x-org/cp0x-com. The look is in `src/styles.css`, the behaviour in `src/element.ts`.

```sh
npm install
npm test          # vitest
npm run check-ts
npm run build     # dist/
```

## Releasing

1. Set the new version in `package.json` and commit.
2. `npm pack` checks types, runs the tests, builds and writes `cp0x-site-menu-<version>.tgz`.
3. `git tag v<version> && git push origin main v<version>`
4. `gh release create v<version> cp0x-site-menu-<version>.tgz --title v<version>`

Interfaces then change the version in the address of the package and install.

## Licence

Apache-2.0. Space Mono is under the SIL Open Font License 1.1 (`OFL.txt`).
