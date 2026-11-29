/** Public asset URLs used by the corporate Openroot Systems identity. */
export const BRAND_ASSETS = {
  icon: {
    app: "/assets/company-icon.png",
    // The supplied icon has transparent artwork that remains legible on both
    // application surfaces.  There are no separate icon-colour exports.
    dark: "/assets/company-icon.png",
    white: "/assets/company-icon.png",
  },
  wordmark: {
    dark: "/assets/company-wordmark-dark-nobg.png",
    white: "/assets/company-wordmark-white-nobg.png",
  },
  favicon: "/favicon.ico",
  founderPortrait: "/assets/founder-openroot-systems.avif",
} as const;

export type BrandMarkKind = "wordmark" | "symbol";
export type BrandMarkSurface = "theme" | "light" | "dark";
