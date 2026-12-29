/**
 * Types of <cp0x-site-menu> for JSX in a React project. Types only, nothing runs:
 *
 *   import "@cp0x/site-menu";
 *   import type {} from "@cp0x/site-menu/react";
 *
 *   <cp0x-site-menu locale={locale} mobile-below={1199} />
 */
import type { DetailedHTMLProps, HTMLAttributes } from "react";
import type { Cp0xSiteMenu, SiteMenuAttributes } from "./element.js";
type SiteMenuElementProps = DetailedHTMLProps<HTMLAttributes<Cp0xSiteMenu>, Cp0xSiteMenu> & SiteMenuAttributes;
declare module "react" {
    namespace JSX {
        interface IntrinsicElements {
            "cp0x-site-menu": SiteMenuElementProps;
        }
    }
}
export {};
