/**
 * Importing this module registers <cp0x-site-menu>, the top menu of cp0x.com.
 * `@cp0x/site-menu/data` gives the same menu as plain data, without the element.
 */
import {defineSiteMenu} from "./element.js";

export {Cp0xSiteMenu, defineSiteMenu, SITE_MENU_TAG, type SiteMenuAttributes} from "./element.js";
export {siteMenu, siteMenuLanguage, type SiteMenu, type SiteMenuLink, type SiteMenuOptions} from "./menu.js";

defineSiteMenu();
