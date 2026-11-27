# Abinash Swain Portfolio

An interactive portfolio experience inspired by macOS, iOS, and iPadOS, featuring AI/ML projects, skills, experience, certifications, media, camera capture, and screen recording.

Repository: https://github.com/abinash123hg/abinash--portfolio

## SEO setup

- Descriptive page title, meta description, author, robots, and theme-color metadata are configured in `index.html`.
- Canonical URL: https://abinash-macos-portfolio.netlify.app/
- Open Graph and Twitter Card metadata use the existing `public/assets/images/og-preview.jpg` preview image.
- Schema.org JSON-LD describes the portfolio website and its owner.
- `public/robots.txt` allows public crawling and points crawlers to the sitemap.
- `public/sitemap.xml` currently lists the homepage. The portfolio is a single-page app; add URLs here only if distinct, crawlable public pages are introduced.
- After deployment, verify the site in Google Search Console and submit `https://abinash-macos-portfolio.netlify.app/sitemap.xml`. Indexing and search appearance are controlled by Google and are not guaranteed.

## Validation

```bash
npm run lint
npm run build
```

## iOS 18 Simulator

The iPhone view (`macos_repo/src/iphone`) runs as a 393×852 viewport with a 55px device radius, Dynamic Island and home indicator. On phones it fills the screen; on desktop it renders inside a centred titanium frame.

```bash
npm run dev          # http://localhost:5173
npm run lint         # tsc --noEmit, covers src + macos_repo
npm run build
```

The on-screen keyboard only appears on pointer-precise devices (`pointer: fine`), so real phones keep their native keyboard. In development, `window.__ios.getState()` / `window.__ios.setState({...})` expose the OS store for debugging.

### Gesture cheat sheet

| Surface | Gesture / action | Result |
| --- | --- | --- |
| Lock screen | Swipe up | Unlock (passcode sheet if enabled) |
| Lock screen | Swipe down | Notification Center |
| Lock screen | Long-press wallpaper | Lock screen customiser |
| Anywhere | Swipe down from left 58% / right 42% of the status bar | Notification Center / Control Center |
| Control Center | Drag a slider, tap a tile, swipe up | Adjust, toggle, close |
| Home screen | Swipe left / right | Page through Home + App Library |
| Home screen | Long-press an icon or empty area | Jiggle mode, context menu, Customize |
| Home screen | Long-press an icon → Edit | Rename, tint, delete, move |
| Icon | Tap | App opens out of that icon's exact rect and radius |
| App | Swipe up from the home indicator | Collapse to Home |
| App | Tap the home indicator | Collapse to Home |
| App | Swipe up and hold (home indicator) | App Switcher |
| App | Drag from the left edge | Pop the current screen, or rubber-band on a root screen |
| App Switcher | Swipe sideways | Move between cards |
| App Switcher | Swipe a card up | Force-quit that app |
| App Switcher | Tap a card / backdrop | Resume app / return Home |
| Dynamic Island | Tap | Open the matching app (music, clock, phone, projects…) |
| Dynamic Island | Long-press | Expand to the 232×86 detail card |
| Calendar | Swipe left / right on the month grid | Previous / next month |
| Calendar | Tap **Calendars** or **+** | Sheet slides up; left-edge swipe or the backdrop dismisses it |
| Music | Tap the mini player | Slide up the full Now Playing screen |
| Music | Swipe down on Now Playing (or chevron) | Collapse to the mini player and library tabs |
| Photos | Swipe left / right in the viewer | Next / previous photo |
| Photos | Left-edge swipe in the viewer | Close back to the grid |
| Camera | Tap the preview | Tap-to-focus reticle |
| Keyboard | Tap a field | On-screen QWERTY (desktop), shift double-tap = caps |
| Keyboard | Chevron | Dismiss the keyboard |

### Assets used

- **Icons:** Lucide (`lucide-react`) glyphs drawn inside original CSS squircle gradients; no Apple artwork, fonts or icon files are bundled.
- **Wallpapers:** original CSS gradient meshes (`macos_repo/src/iphone/data/wallpapers.ts`).
- **App artwork:** Clock faces, Maps roads/pins, Wallet cards, Weather bars and switcher snapshots are inline SVG/CSS in the app files.
- **Data:** portfolio copy, music tracks, messages, weather and map places are illustrative demo data; Wallet shows no real payment data.
- **Media:** project images and videos live in `public/` as AVIF/WebM.
