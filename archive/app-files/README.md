# Parked app files

These served the iOS apps (Poppy, Nine Draw, Midnight Solitaire, Rested).
The apps are hidden from the site for now, so these files live here,
outside `public/`, where they are not built or served.

To bring them back, move each one into `public/` at the same path and set
`showApps: true` in `src/data/site.ts`.

- `poppy/index.html` -> `public/poppy/index.html` (the /poppy share link)
- `.well-known/apple-app-site-association` -> `public/.well-known/` (universal links)
- `app-ads.txt` -> `public/app-ads.txt` (AdMob)
