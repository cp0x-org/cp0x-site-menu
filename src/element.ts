/**
 * <cp0x-site-menu>: the top menu of cp0x.com as a custom element, the same in the site and in every
 * cp0x interface, whatever they are built with. It draws the header links and the "More" entry with
 * its full-width panel; up to the `mobile-below` width it draws the burger with the drawer instead.
 * Markup, class names and behaviour are ported from cp0x-org/cp0x-com (vue/src/pages/front/layout.vue
 * and components/MoreMenu.vue): hover opens the panel, leaving closes it after 160 ms, a click toggles
 * it, Escape closes it.
 *
 * Put the element in a header that is a flex row and a positioned box: the links come where the
 * element stands, the burger moves to the end of the row, the panel hangs under that header.
 *
 * The drawer is a child of <body> (a header with a backdrop filter would otherwise clip it), so the
 * element carries the keyboard across: Tab on the open burger enters the drawer, Tab past either end
 * of the drawer comes back to the burger, Escape closes the drawer and returns focus to the burger.
 */
import {siteMenu, type SiteMenu, type SiteMenuLink} from "./menu.js";
import fontUrl from "./SpaceMono-Regular.woff2?inline";
import styles from "./styles.css?inline";

export const SITE_MENU_TAG = "cp0x-site-menu";

/** The element's attributes. All are optional. */
export interface SiteMenuAttributes {
  /** Page locale such as "zh-CN"; the menu is in English, Russian or Chinese. Default: the `lang` of <html>. */
  locale?: string;
  /** Where the site's own pages live. Default "https://cp0x.com"; the site itself passes "" for relative links. */
  origin?: string;
  /** Folder of the menu icons, with the trailing slash. Default: `<origin>/uploads/icons/`. */
  "icon-base"?: string;
  /** The burger replaces the links up to this viewport width in px. Default 960, as on the site. */
  "mobile-below"?: number | string;
  /**
   * Present: the site's own pages (Deals, Staking…) open in the same tab, as on the site itself.
   * Absent: they open in a new tab, so an interface keeps its state. Links that leave cp0x.com
   * always open in a new tab.
   */
  "same-tab"?: boolean | "";
  /** Id of the header link to mark as the current page: deals, for_projects, reports, pi, delegations, staking. */
  current?: string;
  /**
   * Present: the short header for an interface: a link to cp0x.com, "Permissionless Interfaces" and
   * "More". Absent: all the header links of the site.
   */
  compact?: boolean | "";
}

const CLOSE_DELAY_MS = 160;
const DEFAULT_MOBILE_BELOW = 960;
const DRAWER_STOPS = "a[href], button:not([disabled])";

const CHEVRON =
  '<svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1L5 5L9 1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const SOCIAL_ICONS: Record<"x" | "telegram" | "github", string> = {
  telegram:
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M9.633 14.8632L9.227 19.8558C9.767 19.8558 10.003 19.6218 10.288 19.3378L12.793 16.9498L17.729 20.5378C18.705 21.0858 19.397 20.7978 19.662 19.8838L22.944 5.0838L22.945 5.0818C23.255 3.9318 22.426 3.3458 21.475 3.7098L2.36599 11.0578C1.24299 11.6058 1.26699 12.3938 2.17499 12.7578L7.20799 14.2628L18.392 7.1318C18.973 6.7478 19.505 6.9598 19.068 7.3438L9.633 14.8632Z" fill="currentColor"/></svg>',
  x: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" fill="currentColor"/></svg>',
  github:
    '<svg width="20" height="20" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z" fill="currentColor"/></svg>',
};

type Child = Node | string | null | undefined | false;
type Attributes = Record<string, string | boolean | undefined>;

/** Builds an element. Texts are set as text nodes, never as markup. */
function h<Tag extends keyof HTMLElementTagNameMap>(tag: Tag, attributes: Attributes = {}, ...children: Child[]): HTMLElementTagNameMap[Tag] {
  const element = document.createElement(tag);
  for (const [name, value] of Object.entries(attributes)) {
    if (value === undefined || value === false) continue;
    element.setAttribute(name, value === true ? "" : value);
  }
  for (const child of children) if (child) element.append(child);
  return element;
}

/** Parses one of this file's own icon constants. */
function icon(markup: string): Node {
  const template = document.createElement("template");
  template.innerHTML = markup;
  return template.content;
}

const NEW_TAB: Attributes = {target: "_blank", rel: "noopener noreferrer"};

/**
 * Space Mono, the face of the site's header links. A shadow root cannot declare a font, so it is
 * registered in the document, once.
 */
function registerFont() {
  if (typeof FontFace !== "function" || !document.fonts?.add) return;
  const marked = document as Document & {cp0xSiteMenuFont?: true};
  if (marked.cp0xSiteMenuFont) return;
  marked.cp0xSiteMenuFont = true;
  document.fonts.add(new FontFace("Space Mono", `url(${fontUrl}) format("woff2")`, {style: "normal", weight: "400", display: "swap"}));
}

/** One link of the panel: the icon tile (or the title's first letter), the title and the description. */
function panelLink(item: SiteMenuLink, onNavigate: () => void): HTMLAnchorElement {
  const letter = () => h("span", {class: "more-menu__icon-letter"}, (item.label.replace(/^\./, "").trim()[0] || "?").toUpperCase());
  const tile = h("span", {class: "more-menu__icon", "aria-hidden": "true"});
  if (item.icon === undefined) {
    tile.append(letter());
  } else {
    const image = h("img", {src: item.icon, alt: "", class: "more-menu__icon-img"});
    image.addEventListener("error", () => {
      tile.classList.remove("more-menu__icon--image");
      tile.replaceChildren(letter());
    });
    tile.classList.add("more-menu__icon--image");
    tile.append(image);
  }
  const link = h(
    "a",
    {href: item.href, ...NEW_TAB, class: `more-menu__link${item.description ? "" : " more-menu__link--solo"}`},
    tile,
    h(
      "span",
      {class: "more-menu__link-text"},
      h("span", {class: "more-menu__link-title"}, item.label),
      item.description && h("span", {class: "more-menu__link-desc"}, item.description),
    ),
  );
  link.addEventListener("click", onNavigate);
  return link;
}

function panelFooter(menu: SiteMenu, mobile: boolean): HTMLElement {
  return h(
    "div",
    {class: "more-menu__footer"},
    !mobile && h("span", {class: "more-menu__community"}, menu.explore.community),
    ...menu.explore.social.map((social) =>
      h("a", {href: social.href, ...NEW_TAB, class: "more-menu__social", title: social.label, "aria-label": social.label}, icon(SOCIAL_ICONS[social.id])),
    ),
  );
}

/** The panel under the header: a title and the sections side by side. */
function desktopPanel(menu: SiteMenu, id: string, onNavigate: () => void): HTMLElement {
  const {explore} = menu;
  return h(
    "div",
    {class: "more-menu", id},
    h("div", {class: "more-menu__bridge", "aria-hidden": "true"}),
    h(
      "div",
      {class: "more-menu__inner"},
      h("div", {class: "more-menu__header"}, h("h2", {class: "more-menu__title"}, explore.title), h("p", {class: "more-menu__subtitle"}, explore.subtitle)),
      h(
        "div",
        {class: "more-menu__columns"},
        ...explore.sections.map((section) =>
          h("div", {class: "more-menu__column"}, h("h3", {class: "more-menu__column-title"}, section.title), ...section.items.map((item) => panelLink(item, onNavigate))),
        ),
      ),
      panelFooter(menu, false),
    ),
  );
}

/** The panel inside the drawer: the sections as tabs, one shown at a time. */
function mobilePanel(menu: SiteMenu, onNavigate: () => void): HTMLElement {
  const {explore} = menu;
  const tabPanel = h("div", {class: "more-menu__tab-panel", role: "tabpanel"});
  const tabs = explore.sections.map((section) =>
    h("button", {type: "button", role: "tab", class: "more-menu__tab", id: `more-tab-${section.id}`, "aria-controls": `more-panel-${section.id}`}, section.title),
  );
  const show = (index: number) => {
    const section = explore.sections[index];
    if (!section) return;
    tabs.forEach((tab, at) => {
      tab.classList.toggle("is-active", at === index);
      tab.setAttribute("aria-selected", String(at === index));
    });
    tabPanel.id = `more-panel-${section.id}`;
    tabPanel.setAttribute("aria-labelledby", `more-tab-${section.id}`);
    tabPanel.replaceChildren(...section.items.map((item) => panelLink(item, onNavigate)));
  };
  tabs.forEach((tab, index) => tab.addEventListener("click", () => show(index)));
  show(0);
  return h(
    "div",
    {class: "more-menu is-open more-menu--mobile"},
    h("div", {class: "more-menu__inner"}, h("div", {class: "more-menu__tabs", role: "tablist", "aria-label": explore.title}, ...tabs), tabPanel, panelFooter(menu, true)),
  );
}

// Importing the package where there is no DOM (a server render) must not throw.
const Base = (typeof HTMLElement === "undefined" ? class {} : HTMLElement) as typeof HTMLElement;

export class Cp0xSiteMenu extends Base {
  static observedAttributes = ["locale", "origin", "icon-base", "mobile-below", "same-tab", "current", "compact"];

  #root = this.attachShadow({mode: "open"});
  #media: MediaQueryList | undefined;
  #desktop = true;
  #open = false;
  #closeTimer: ReturnType<typeof setTimeout> | undefined;
  /** The parts of the current layout that change with the menu's state. */
  #more: {button: HTMLElement; chevron: HTMLElement; panel: HTMLElement} | undefined;
  #burger: HTMLElement | undefined;
  /** The open drawer: its host in <body> and the page's `overflow` to restore when it closes. */
  #drawer: {host: HTMLElement; root: ShadowRoot; pageOverflow: string} | undefined;

  connectedCallback() {
    registerFont();
    window.addEventListener("keydown", this.#onKeyDown);
    this.#watchWidth();
    this.#render();
  }

  disconnectedCallback() {
    window.removeEventListener("keydown", this.#onKeyDown);
    this.#media?.removeEventListener("change", this.#onWidthChange);
    this.#media = undefined;
    this.#closeMenus();
  }

  attributeChangedCallback(name: string, before: string | null, after: string | null) {
    if (!this.isConnected || before === after) return;
    if (name === "mobile-below") this.#watchWidth();
    this.#render();
  }

  /** Closes the panel and the drawer. */
  close() {
    this.#closeMenus();
  }

  get #menu(): SiteMenu {
    const locale = this.getAttribute("locale") ?? document.documentElement.lang;
    return siteMenu(locale || undefined, {origin: this.getAttribute("origin") ?? undefined, iconBase: this.getAttribute("icon-base") ?? undefined, compact: this.hasAttribute("compact")});
  }

  #watchWidth() {
    this.#media?.removeEventListener("change", this.#onWidthChange);
    this.#media = undefined;
    this.#desktop = true;
    if (typeof window.matchMedia !== "function") return;
    const below = Number(this.getAttribute("mobile-below")) || DEFAULT_MOBILE_BELOW;
    this.#media = window.matchMedia(`(min-width: ${below + 1}px)`);
    this.#media.addEventListener("change", this.#onWidthChange);
    this.#desktop = this.#media.matches;
  }

  // Each layout has its own menu: crossing the breakpoint closes the one left behind.
  #onWidthChange = (event: MediaQueryListEvent) => {
    this.#desktop = event.matches;
    this.#render();
  };

  // Escape closes whichever menu is open; after the drawer, focus goes back to the burger that opened it.
  #onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape") return;
    const hadDrawer = this.#drawer !== undefined;
    this.#closeMenus();
    if (hadDrawer) this.#burger?.focus();
  };

  #closeMenus = () => {
    this.#setOpen(false);
    this.#closeDrawer();
  };

  #setOpen(open: boolean) {
    clearTimeout(this.#closeTimer);
    this.#open = open;
    if (!this.#more) return;
    this.#more.button.classList.toggle("active", open);
    this.#more.button.setAttribute("aria-expanded", String(open));
    this.#more.chevron.classList.toggle("is-open", open);
    this.#more.panel.classList.toggle("is-open", open);
  }

  #scheduleClose = () => {
    clearTimeout(this.#closeTimer);
    this.#closeTimer = setTimeout(() => this.#setOpen(false), CLOSE_DELAY_MS);
  };

  #linkAttributes(link: SiteMenuLink): Attributes {
    return {
      href: link.href,
      ...(link.external || !this.hasAttribute("same-tab") ? NEW_TAB : {}),
      "aria-current": link.id === this.getAttribute("current") ? "page" : undefined,
    };
  }

  #render() {
    this.#closeMenus();
    this.#more = undefined;
    this.#burger = undefined;
    this.dataset.layout = this.#desktop ? "desktop" : "mobile";
    this.#root.replaceChildren(h("style", {}, styles), ...(this.#desktop ? this.#desktopParts() : this.#mobileParts()));
  }

  #desktopParts(): HTMLElement[] {
    const menu = this.#menu;
    const current = this.getAttribute("current");
    const chevron = h("span", {class: "nav-dropdown-chevron", "aria-hidden": "true"}, icon(CHEVRON));
    const button = h(
      "button",
      {type: "button", class: "navigation-link nav-link nav-link-dropdown", "aria-expanded": "false", "aria-controls": "more-menu"},
      h("span", {class: "nav-item-inner nav-dropdown-trigger"}, menu.more, chevron),
    );
    const trigger = h("div", {class: "nav-dropdown-wrapper nav-more-trigger"}, button);
    const panel = desktopPanel(menu, "more-menu", this.#closeMenus);
    this.#more = {button, chevron, panel};

    button.addEventListener("click", () => this.#setOpen(!this.#open));
    for (const zone of [trigger, panel]) {
      zone.addEventListener("mouseenter", () => this.#setOpen(true));
      zone.addEventListener("mouseleave", this.#scheduleClose);
    }

    const nav = h(
      "nav",
      {class: "desktop-menu"},
      ...menu.links.map((link) =>
        h("a", {class: `navigation-link nav-link${link.id === current ? " active" : ""}`, ...this.#linkAttributes(link)}, h("span", {class: "nav-item-inner"}, link.label)),
      ),
      trigger,
    );
    return [nav, panel];
  }

  #mobileParts(): HTMLElement[] {
    const burger = h(
      "div",
      {class: "burger-menu", role: "button", tabindex: "0", "aria-label": this.#menu.more, "aria-expanded": "false"},
      h("span"),
      h("span"),
      h("span"),
    );
    this.#burger = burger;
    const toggle = () => (this.#drawer ? this.#closeDrawer() : this.#openDrawer());
    burger.addEventListener("click", toggle);
    burger.addEventListener("keydown", (event) => {
      if (event.key === "Tab" && !event.shiftKey && this.#drawer) {
        // The drawer is not next to the burger in the document: hand the focus over.
        const first = this.#drawer.root.querySelector<HTMLElement>(DRAWER_STOPS);
        if (!first) return;
        event.preventDefault();
        first.focus();
        return;
      }
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      toggle();
    });
    return [h("div", {class: "mobile-menu"}, burger)];
  }

  #openDrawer() {
    const menu = this.#menu;
    const current = this.getAttribute("current");
    // The drawer fills the screen under the header the element sits in.
    const bar = this.closest("header") ?? this.parentElement;
    const top = Math.max(0, bar?.getBoundingClientRect().bottom ?? 0);

    const links = menu.links.map((link) => {
      const anchor = h(
        "a",
        {class: `navigation-link mobile-nav__item${link.id === current ? " active" : ""}`, ...this.#linkAttributes(link)},
        h("span", {class: "nav-item-inner"}, link.label),
      );
      anchor.addEventListener("click", this.#closeMenus);
      return anchor;
    });
    const drawer = h(
      "div",
      {class: "mobile-nav is-active", style: `top: ${top}px`},
      h("div", {class: "mobile-nav__content"}, h("div", {class: "mobile-nav__items"}, ...links, mobilePanel(menu, this.#closeMenus))),
    );
    drawer.addEventListener("keydown", (event) => {
      if (event.key !== "Tab") return;
      const stops = drawer.querySelectorAll<HTMLElement>(DRAWER_STOPS);
      const edge = event.shiftKey ? stops[0] : stops[stops.length - 1];
      if (event.target !== edge) return;
      event.preventDefault();
      this.#burger?.focus();
    });

    const host = h("div", {"data-cp0x-site-menu-drawer": true});
    const root = host.attachShadow({mode: "open"});
    root.append(h("style", {}, styles), drawer);
    document.body.append(host);

    // The page under the open drawer does not scroll.
    const page = document.documentElement;
    this.#drawer = {host, root, pageOverflow: page.style.overflow};
    page.style.overflow = "hidden";
    this.#burger?.classList.add("is-active");
    this.#burger?.setAttribute("aria-expanded", "true");
  }

  #closeDrawer() {
    if (!this.#drawer) return;
    this.#drawer.host.remove();
    document.documentElement.style.overflow = this.#drawer.pageOverflow;
    this.#drawer = undefined;
    this.#burger?.classList.remove("is-active");
    this.#burger?.setAttribute("aria-expanded", "false");
  }
}

/** Registers <cp0x-site-menu>. Importing `@cp0x/site-menu` does it; calling it again changes nothing. */
export function defineSiteMenu() {
  if (typeof customElements === "undefined" || customElements.get(SITE_MENU_TAG)) return;
  customElements.define(SITE_MENU_TAG, Cp0xSiteMenu);
}
