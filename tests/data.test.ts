// @vitest-environment node
// The menu as data: the links of cp0x.com in the site's order, per language.
import {describe, expect, it} from "vitest";
import {siteMenu} from "../src/menu";

describe("site menu data", () => {
  it("lists the site's header links in order and resolves pages against cp0x.com", () => {
    const menu = siteMenu("en");
    expect(menu.links.map((link) => link.label)).toEqual(["Deals", "For Projects", "Reports", "Permissionless Interfaces", "Delegations", "Staking"]);
    expect(menu.links.map((link) => link.href)).toEqual([
      "https://cp0x.com/",
      "https://cp0x.com/forprojects",
      "https://cp0x.com/docs/reports/2025",
      "https://pi.cp0x.com",
      "https://cp0x.com/delegations",
      "https://cp0x.com/staking",
    ]);
    expect(menu.more).toBe("More");
    expect(menu.explore.sections.map((section) => section.title)).toEqual(["Permissionless", "Tools", "Dashboards", "Resources"]);
  });

  it("prefixes the site's pages with the language and translates the labels", () => {
    const menu = siteMenu("zh-CN");
    expect(menu.more).toBe("更多");
    expect(menu.links[5]).toMatchObject({label: "质押", href: "https://cp0x.com/zh/staking", external: false});
    expect(menu.links[0].href).toBe("https://cp0x.com/zh");
    expect(menu.links[3]).toMatchObject({href: "https://pi.cp0x.com", external: true});
    const mediaKit = menu.explore.sections[3].items.find((item) => item.id === "mediaKit");
    expect(mediaKit?.href).toBe("https://cp0x.com/zh/about#media-kit");
  });

  it("gives relative links and icons to the site itself", () => {
    const menu = siteMenu("en", {origin: ""});
    expect(menu.links[1].href).toBe("/forprojects");
    expect(menu.links[0].href).toBe("/");
    expect(menu.explore.sections[0].items[0].icon).toBe("/uploads/icons/aave.svg");
  });

  it("can be imported where there is no DOM", async () => {
    const module = await import("../src/index");
    expect(typeof module.defineSiteMenu).toBe("function");
  });
});
