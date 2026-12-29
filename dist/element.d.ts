export declare const SITE_MENU_TAG = "cp0x-site-menu";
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
declare const Base: typeof HTMLElement;
export declare class Cp0xSiteMenu extends Base {
    #private;
    static observedAttributes: string[];
    connectedCallback(): void;
    disconnectedCallback(): void;
    attributeChangedCallback(name: string, before: string | null, after: string | null): void;
    /** Closes the panel and the drawer. */
    close(): void;
}
/** Registers <cp0x-site-menu>. Importing `@cp0x/site-menu` does it; calling it again changes nothing. */
export declare function defineSiteMenu(): void;
export {};
