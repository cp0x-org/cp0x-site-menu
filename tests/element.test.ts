// <cp0x-site-menu> in a page header: its links, the "More" panel and the phone drawer.
import {afterEach, describe, expect, it, vi} from "vitest";
import "../src/index";
import type {Cp0xSiteMenu} from "../src/index";
import {installMatchMedia} from "./matchMedia";

afterEach(() => {
  document.body.replaceChildren();
  document.documentElement.removeAttribute("lang");
});

function mount(width: number, attributes: Record<string, string> = {}) {
  const viewport = installMatchMedia(width);
  const header = document.createElement("header");
  const menu = document.createElement("cp0x-site-menu") as Cp0xSiteMenu;
  for (const [name, value] of Object.entries(attributes)) menu.setAttribute(name, value);
  header.append(menu);
  document.body.append(header);
  const root = menu.shadowRoot!;
  const one = <T extends Element = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const link = (label: string) => [...root.querySelectorAll("a")].find((anchor) => anchor.textContent === label);
  return {menu, root, one, link, viewport};
}

const drawer = () => document.querySelector("[data-cp0x-site-menu-drawer]")?.shadowRoot ?? null;
const key = (target: EventTarget, name: string, shiftKey = false) =>
  target.dispatchEvent(new KeyboardEvent("keydown", {key: name, shiftKey, bubbles: true, composed: true, cancelable: true}));
const hover = (target: EventTarget, type: "mouseenter" | "mouseleave") => target.dispatchEvent(new MouseEvent(type));

describe("<cp0x-site-menu> on a wide screen", () => {
  it("draws the header links and opens the panel on hover, closing it 160 ms after the pointer leaves", () => {
    vi.useFakeTimers();
    const {menu, one, link} = mount(1280);
    expect(menu.dataset.layout).toBe("desktop");
    expect(link("Deals")?.getAttribute("href")).toBe("https://cp0x.com/");
    expect(link("Staking")?.getAttribute("target")).toBe("_blank");
    const more = one("button.nav-link-dropdown");
    const panel = one(".more-menu");
    expect(more.textContent).toBe("More");
    expect(panel.classList.contains("is-open")).toBe(false);
    hover(more.parentElement!, "mouseenter");
    expect(panel.classList.contains("is-open")).toBe(true);
    expect(more.getAttribute("aria-expanded")).toBe("true");
    expect(panel.querySelectorAll("a.more-menu__link").length).toBe(25);
    hover(more.parentElement!, "mouseleave");
    hover(panel, "mouseenter");
    vi.advanceTimersByTime(500);
    expect(panel.classList.contains("is-open")).toBe(true);
    hover(panel, "mouseleave");
    vi.advanceTimersByTime(159);
    expect(panel.classList.contains("is-open")).toBe(true);
    vi.advanceTimersByTime(1);
    expect(panel.classList.contains("is-open")).toBe(false);
    vi.useRealTimers();
  });

  it("toggles the panel on click and closes it on Escape", () => {
    const {one} = mount(1280);
    const more = one("button.nav-link-dropdown");
    more.click();
    expect(more.getAttribute("aria-expanded")).toBe("true");
    key(window, "Escape");
    expect(more.getAttribute("aria-expanded")).toBe("false");
  });

  it("opens the site's pages in the same tab and marks the current one when asked", () => {
    const {link} = mount(1280, {origin: "", "same-tab": "", current: "staking"});
    expect(link("Staking")?.getAttribute("href")).toBe("/staking");
    expect(link("Staking")?.hasAttribute("target")).toBe(false);
    expect(link("Staking")?.getAttribute("aria-current")).toBe("page");
    expect(link("Permissionless Interfaces")?.getAttribute("target")).toBe("_blank");
  });

  it("draws the short header when compact: cp0x, Permissionless Interfaces, More", () => {
    const {root, one} = mount(1280, {compact: "", locale: "ru"});
    const links = [...root.querySelectorAll("nav a")];
    expect(links.map((anchor) => anchor.textContent)).toEqual(["cp0x", "Интерфейсы"]);
    expect(links.map((anchor) => anchor.getAttribute("href"))).toEqual(["https://cp0x.com/ru", "https://pi.cp0x.com"]);
    expect(one(".more-menu").querySelectorAll("a.more-menu__link").length).toBe(25);
  });

  it("follows the locale attribute, the page language by default", () => {
    document.documentElement.lang = "ru";
    const {menu, one} = mount(1280);
    expect(one("button.nav-link-dropdown").textContent).toBe("Ещё");
    menu.setAttribute("locale", "zh-CN");
    expect(one("button.nav-link-dropdown").textContent).toBe("更多");
  });

  it("shows the title's first letter when an icon does not load", () => {
    const {one} = mount(1280);
    const tile = one(".more-menu__icon");
    tile.querySelector("img")!.dispatchEvent(new Event("error"));
    expect(tile.querySelector("img")).toBeNull();
    expect(tile.textContent).toMatch(/^[A-Z0-9]$/);
  });
});

describe("<cp0x-site-menu> on a narrow screen", () => {
  it("shows the burger up to the mobile-below width", () => {
    expect(mount(1199, {"mobile-below": "1199"}).menu.dataset.layout).toBe("mobile");
    expect(mount(1200, {"mobile-below": "1199"}).menu.dataset.layout).toBe("desktop");
    expect(mount(960).menu.dataset.layout).toBe("mobile");
    expect(mount(961).menu.dataset.layout).toBe("desktop");
  });

  it("opens the drawer with the links and the tabbed panel", () => {
    const {one, link} = mount(390, {locale: "ru"});
    expect(link("Проекты")).toBeUndefined();
    const burger = one(".burger-menu");
    expect(burger.getAttribute("aria-label")).toBe("Ещё");
    burger.click();
    const links = [...drawer()!.querySelectorAll("a")];
    expect(links.find((anchor) => anchor.textContent === "Стейкинг")?.getAttribute("href")).toBe("https://cp0x.com/ru/staking");
    const tabs = [...drawer()!.querySelectorAll<HTMLElement>('[role="tab"]')];
    expect(tabs.map((tab) => tab.textContent)).toEqual(["Permissionless", "Инструменты", "Dashboards", "Ресурсы"]);
    tabs[1].click();
    expect(tabs[1].getAttribute("aria-selected")).toBe("true");
    expect(drawer()!.querySelector(".more-menu__tab-panel")!.textContent).toContain("Wrap");
    burger.click();
    expect(drawer()).toBeNull();
  });

  it("carries the keyboard into the drawer and back: Enter, Tab, Escape", () => {
    const {menu, root, one} = mount(800);
    const burger = one(".burger-menu");
    burger.focus();
    key(burger, "Enter");
    expect(drawer()).not.toBeNull();
    expect(burger.getAttribute("aria-expanded")).toBe("true");
    expect(document.documentElement.style.overflow).toBe("hidden");

    key(burger, "Tab");
    const stops = drawer()!.querySelectorAll<HTMLElement>("a[href], button");
    expect(stops[0].textContent).toBe("Deals");
    expect(drawer()!.activeElement).toBe(stops[0]);

    // Tab past either end of the drawer comes back to the burger.
    key(stops[0], "Tab", true);
    expect(root.activeElement).toBe(burger);
    const last = stops[stops.length - 1];
    last.focus();
    key(last, "Tab");
    expect(root.activeElement).toBe(burger);

    stops[0].focus();
    key(stops[0], "Escape");
    expect(drawer()).toBeNull();
    expect(burger.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(menu);
    expect(root.activeElement).toBe(burger);
    expect(document.documentElement.style.overflow).toBe("");
  });

  it("closes the drawer and draws the links when the window grows past the breakpoint", () => {
    const {menu, one, link, viewport} = mount(800);
    one(".burger-menu").click();
    expect(drawer()).not.toBeNull();
    viewport.setWidth(1300);
    expect(menu.dataset.layout).toBe("desktop");
    expect(drawer()).toBeNull();
    expect(document.documentElement.style.overflow).toBe("");
    expect(link("Deals")).toBeDefined();
  });

  it("takes the drawer away and unlocks the page when the element leaves the page", () => {
    const {menu, one} = mount(390);
    one(".burger-menu").click();
    expect(drawer()).not.toBeNull();
    menu.remove();
    expect(drawer()).toBeNull();
    expect(document.documentElement.style.overflow).toBe("");
  });
});
