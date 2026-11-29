# Openroot Systems brand asset audit

Audit date: 2026-11-29. Images were inspected visually and with Pillow metadata/pixel checks. Public files are referenced with Vite root-relative URLs; no public assets were imported through source-relative paths.

## Inspected artwork

| File | Format and dimensions | Transparency / visible content | Suitable use |
| --- | --- | --- | --- |
| `public/assets/company-wordmark-dark.png` | PNG, 2172×724, RGBA | Transparent canvas; black lettering and violet hand-drawn outline | Light surfaces |
| `public/assets/company-wordmark-white.png` | PNG, 2172×724, RGBA | Transparent canvas; white lettering and violet hand-drawn outline | Dark surfaces |
| `public/assets/company-icon-dark.png` | PNG, 1536×1024, RGBA | Transparent canvas; black symbol with violet accent; 3:2 canvas, not a square icon | Light surfaces, compact mark |
| `public/assets/company-icon-white.png` | PNG, 1536×1024, RGBA | Transparent canvas; white symbol with violet accent; 3:2 canvas, not a square icon | Dark surfaces, compact mark |
| `public/assets/company-icon.png` | PNG, 512×512, RGBA | Square app artwork with a white rounded-square face, black symbol, violet accent, and transparent corner pixels | App/PWA/touch icon; light document/PDF logo |
| `public/favicon.ico`, `public/assets/favicon.ico` | ICO, 16, 24, 32, 48, 64, 128, and 256 px frames | Same bytes; square icon artwork | Browser favicon |
| `public/assets/founder-openroot-systems.avif` | AVIF, 1536×1536, RGB | Opaque square founder portrait | Founder profile |
| `public/assets/founder-flamepost.avif` | AVIF, 1536×1536, RGB | Opaque square founder portrait | Historical copy, retained |
| `public/assets/old-icon.png` | PNG, 1254×1254, RGBA | Black rounded-square mark with white and lime artwork | Retained for the independent G Drive product |
| `public/logo.png` | PNG, 512×512, RGBA | Byte-identical to `company-icon.png` | Retained compatibility copy; no current source reference |

The two founder AVIF files are byte-identical (SHA-256 `91061dc4a10c0dbadcfab3e6e7a1368821135e282e1e1c0e3a281b48cf66fbd5`). The new Openroot-named path is in use, but the image itself has not visibly changed. `old-icon.png` is byte-identical to `public/assets-gdrive/logo.png`; it is not the corporate Openroot Systems mark and remains untouched. `public/assets/favicon.ico` is byte-identical to `/favicon.ico` and is retained as a compatibility copy.

## Central asset configuration and theme behavior

`src/config/brandAssets.ts` is the source-module registry for public URLs. `src/components/BrandMark.tsx` renders the right transparent variant and accepts `surface="theme" | "light" | "dark"` so local surfaces can override the page theme. Theme-aware marks use the existing `data-theme` value and `prefers-color-scheme` fallback. The component preserves image aspect ratio and supplies dimensions and alt text.

| Component / location | Previous display | New asset | Surface selection |
| --- | --- | --- | --- |
| Main header (`Header.tsx`) and legacy header (`1Header.tsx`) | Text-only name | `company-wordmark-dark.png` / `company-wordmark-white.png` | Theme-aware |
| Footer | No logo artwork | Same wordmark variants | Theme-aware |
| User login modal | Text-only name | Same wordmark variants | Theme-aware |
| Admin login bar | Text-only name | Same wordmark variants, with Admin label | Theme-aware |
| Openroot Training navigation | Division text only | `company-icon-white.png` plus Openroot Training text | Dark navigation bar |
| Travel Expense Manager header | Text-only name | `company-wordmark-white.png` | Explicit dark surface |
| MAKAUT tool header | Text-only name | `company-wordmark-white.png` | Explicit dark surface |
| Certificate verification page | Text-only kicker | Theme-aware wordmark variants | Theme-aware |
| Travel expense receipt PDF | No approved icon artwork | `company-icon.png` | White document surface |
| Openroot Training receipt PDF | Text-only division name | `company-wordmark-dark.png`; issuer line retained | White document surface |
| Founder profile | Hardcoded public path | Configured `founder-openroot-systems.avif` path | Existing responsive portrait crop |
| HTML favicon and Apple touch icon | PNG alone | Multi-size `/favicon.ico` plus 512 px `/assets/company-icon.png` | Browser / device icon |
| Web app manifest | Old 1024 px declaration and `maskable` purpose | Existing 512 px PNG and 256 px ICO, `purpose: any` | App icon |
| Open Graph and Twitter image | No image configured | `/assets/company-icon.png` (512×512) | Social preview |

The square icon is not stretched into horizontal wordmark slots. Light surfaces receive the black artwork; dark bars such as the training and MAKAUT headers receive white artwork regardless of the rest of the page theme. The social image is currently the square app icon; a dedicated wide social preview would improve sharing presentation.

## Legacy and separate product assets

- Restored and retained the tracked Flamepost-era artwork files in `public/assets` as unreferenced historical assets. No active corporate component uses them.
- Kept `old-icon.png` and `public/assets-gdrive/logo.png` unchanged; the latter remains the Openroot G Drive support-page logo.
- Kept MAKAUT university logos, certification badges, third-party social icons, `public/assets-gdrive/`, `public/assets-makaut/`, `public/intro/`, and Lottie assets intact.
- No image file was deleted during this asset integration. No npm dependency was added.
- No custom email template or invoice template asset reference was found in the repository search. The external email provider and social profiles remain outside this codebase.

## Verification

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed with 0 errors and 2 Fast Refresh warnings in `ThemeContext.tsx` and `openrootTraining/Bannerpagekit.tsx`.
- `npm test -- --run`: passed, 2 test files and 2 tests. Browserslist data is reported as stale.
- `npm run build`: passed. Vite reports stale Browserslist data and the existing `lottie-web` `eval` notice.
- Production preview returned HTTP 200 with the expected MIME type for both ICO paths, all four transparent/app logo PNGs, the new founder AVIF, and `site.webmanifest`.
- No browser automation dependency is installed. Image contrast and surface mapping were verified from inspected asset pixels and CSS; responsive views were not screenshot-tested in a browser.
