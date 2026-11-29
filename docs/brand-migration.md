# Openroot Systems brand migration

## Identity and route map

| Previous identity | Current identity | Canonical route |
| --- | --- | --- |
| Flamepost website | Openroot Systems | `https://openrootsystems.in` |
| Flamepost Classes | Openroot Training | `/openroot-training` (dashboard), `/softwares/openroot-training` (public listing) |
| Software Solutions | Openroot Services | `/openroot-services` |
| Flamepost business page | About Openroot Systems | `/about-openroot-systems` |

Legacy `/flamepost-classes/*`, `/flamepost-systems`, `/software-solutions`, and previous Openroot alias routes redirect to their current routes. Existing course IDs, payment receipt keys, user/session keys, and Firebase authentication settings remain stable for compatibility.

## Logo and visual asset checklist

The supplied Openroot Systems assets are inventoried in [brand-assets-audit.md](brand-assets-audit.md). Corporate components use the transparent black wordmark on light surfaces and transparent white wordmark on dark surfaces. The corresponding symbol variants are used where a compact corporate mark fits; the square icon is reserved for app, favicon, touch, and social identity contexts. The favicon files contain multiple ICO resolutions. The manifest references existing icon files and does not mark the white-backed rounded-square art as maskable.

Legacy Flamepost artwork is retained as an unreferenced archive in `public/assets`; the independent G Drive and MAKAUT product assets remain separate. `founder-openroot-systems.avif` is now the configured portrait path. It currently has the same bytes and image content as `founder-flamepost.avif`, so no new crop or portrait change is visible yet.

Remaining asset work:

- Prepare a dedicated wide Open Graph/social preview image. Current metadata uses the official square app icon.
- Replace the founder portrait file with the intended updated portrait if the current duplicate bytes were accidental.
- Create separate Openroot Training or Openroot Services artwork only if those divisions need identities beyond the corporate symbol and their names.

The independent Openroot G Drive Automation System assets remain unchanged. Nior AI assets and integrations remain unchanged.

## External configuration checklist

- Configure DNS and domain verification for `openrootsystems.in` and `www.openrootsystems.in`; provision TLS for both. Keep legacy domains connected only as long as needed for redirects.
- In Firebase Hosting, attach the new custom domain(s) to the existing project/site. `.firebaserc` still targets `openroot-hypersite`; no project or Hosting site was created or renamed.
- Add `openrootsystems.in` to Firebase Authentication authorized domains. Review Google/Facebook/GitHub OAuth redirect and authorized-domain settings against the existing Firebase callbacks.
- Update production backend CORS deployment variables or service settings if they are managed outside this repository, then redeploy the existing backend when approved. Code now allows the new apex and `www` origins plus localhost.
- Review Razorpay/webhook callback settings, email templates, deep links, social profile website links, analytics, Search Console, and third-party app registrations for the old domain.
- Submit the new sitemap in Search Console and monitor canonical indexing after the domain is live.

No external DNS, OAuth, Firebase Console, payment dashboard, analytics, or social-profile settings were changed by this repository migration.
