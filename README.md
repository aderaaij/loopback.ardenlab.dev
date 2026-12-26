# loopback.ardenlab.dev

The website for [Loopback – Running Coach](https://github.com/aderaaij/loopback-training-app):
landing page, [documentation](https://loopback.ardenlab.dev/docs/),
[privacy policy](https://loopback.ardenlab.dev/privacy/) and
[support](https://loopback.ardenlab.dev/support/).

An [Astro](https://astro.build) site that builds to static HTML in `dist/`. No UI
framework: the pages are Astro components and Markdown, and the animation is a small
script using [Motion](https://motion.dev).

- `src/pages/index.astro` is the landing page; `privacy.md` and `support.md` are
  Markdown rendered through `src/layouts/Doc.astro`.
- `src/layouts/Base.astro` holds the shared head, header and footer.
- `src/components/Phone.astro` draws an iPhone round an app screenshot.
- `src/scripts/motion.ts` does the entrance and scroll animation and plays the background
  footage. It is skipped under `prefers-reduced-motion`, and the pages are complete
  without it.
- `src/scripts/film.ts` plays the film in "How it works" on the landing page. Without it
  the frame keeps its still and "Watch the film" opens the film's file.
- `src/worker.ts` is the only code that runs on Cloudflare. It answers requests for
  `/video/*` so that a browser can ask for part of a film; see "The film" below.
- `src/assets/` holds images Astro resizes at build time: the app screenshots and the
  still frames shown before a clip plays.
- `public/` holds files served as they are (fonts, logo, icons, video).
- `src/pages/connect.md` is where the QR code in a Loopback Server's dashboard points.
  With the app installed, iOS opens that link in the app and this page is never loaded:
  `public/.well-known/apple-app-site-association` is what tells iOS so, and it has to
  name the app's team and bundle id and the `/connect` path. `public/_headers` gives
  that file the JSON content type it has no extension to ask for. The page itself is
  for a phone without the app. It must not read the part of the link after the `#`:
  that part holds a server address and a one-time code, and stays in the browser.

## Documentation

The pages under `/docs/` are Markdown files in `src/pages/docs/`, rendered through
`src/layouts/Docs.astro` and styled by `src/styles/docs.css`. They cover the whole
product (server, app and assistant), which is why they live here and not in one of the
other repositories.

- `src/docs/nav.ts` is the table of contents. The sidebar, the previous and next links
  and the "Step 2 of 6" line all come from it. To add a page, write the Markdown file
  and add a line there; a page that is not listed still builds, but nothing links to it.
- Frontmatter: `layout`, `title` (the heading), `description` (shown under the heading
  and used by search engines) and `path` (the page's address, with both slashes).
- The setup steps each end with a "Check it worked" box. Three kinds of box exist:
  `<div class="check">`, `<div class="note">` and `<div class="warn">`. Leave a blank
  line after the opening tag and before the closing one, or the Markdown inside is not
  rendered.
- Screenshots of the dashboard are in `src/assets/docs/`, taken from a throwaway server
  opened under the name `loopback.example.com`, so no real address is in them.
- The pages describe the server as its README and code do. When the server changes how
  it is installed, reached or connected, the page here changes with it. Check a command
  or the name of a button against a running server before writing it down.

## Develop

```sh
npm install
npm run dev       # Astro dev server with live reload
npm run preview   # build, then serve dist/ through wrangler as Cloudflare would
```

## Deploy

Pushing to `main` deploys automatically through GitHub Actions
(`.github/workflows/deploy.yml`). The workflow needs two repository secrets:
`CLOUDFLARE_API_TOKEN` (a token from the "Edit Cloudflare Workers" template) and
`CLOUDFLARE_ACCOUNT_ID`.

To deploy by hand:

```sh
npm run deploy
```

Either way it deploys to Cloudflare Workers static assets with `loopback.ardenlab.dev`
as a custom domain (see `wrangler.jsonc`). Every address is served as a static asset
except `/video/*`, which goes through `src/worker.ts`.

## Screenshots and footage

The screenshots in `src/assets/screens/` are copies of the plain simulator captures in
the app repository (`AppStore/raw/`, 1320 × 2868); its `AppStore/README.md` explains how
to retake them. The device frame, Dynamic Island and buttons are CSS, so a new capture
only needs to replace the file.

`public/og.png` (1200 × 630) is the picture a chat app or social site shows beside a link
to any page here. It is a copy of `AppStore/social/og.png` in the app repository, which
`AppStore/render-social.sh` draws from the same captures, so copy it over again after a
retake. `src/layouts/Base.astro` names it in every page's head.

The clips in `public/video/` are stock footage from [Mixkit](https://mixkit.co), used
under the [Mixkit Stock Video Free License](https://mixkit.co/license/#videoFree). Mixkit
also lists clips under a Restricted License that allows personal use only, so check the
licence named on a clip's page before adding one.

| File | Where | Source |
| --- | --- | --- |
| `dusk.mp4` | Behind the hero | [Silhouette of a runner in the city](https://mixkit.co/free-stock-video/silhouette-of-a-runner-in-the-city-608/) |
| `track.mp4` | The "On the run" band | [Runner on a track in slow motion](https://mixkit.co/free-stock-video/runner-on-a-track-in-slow-motion-609/) |

Each is cut to eight seconds at 1280 pixels wide with no audio, and its last second is
cross-faded into its first so the loop has no visible cut:

```sh
ffmpeg -ss START -t 9 -i source.mp4 -filter_complex "[0:v]fps=24,scale=1280:-2,split=3[a][b][c];\
[a]trim=1:8,setpts=PTS-STARTPTS[main];[b]trim=8:9,setpts=PTS-STARTPTS[tail];\
[c]trim=0:1,setpts=PTS-STARTPTS[head];[tail][head]xfade=transition=fade:duration=1:offset=0[x];\
[main][x]concat=n=2:v=1[v]" -map "[v]" -an -c:v libx264 -preset veryslow -crf 33 \
  -pix_fmt yuv420p -movflags +faststart public/video/NAME.mp4
```

A clip's poster in `src/assets/posters/` is a frame taken from the finished file. Clips
play only while on screen, and not at all under `prefers-reduced-motion` or with data
saving on, where the poster shows instead.

### The film

The film in "How it works" is Loopback's own, not stock footage: an animation of the loop
with a made-up athlete and made-up runs, and music synthesised for it, so nothing in it
needs a licence. It is rendered from the films project, which is kept outside this
repository.

| File | Where | What |
| --- | --- | --- |
| `loop.mp4` | The frame in "How it works" | A 12-second lap that repeats, 1920 × 1080, no audio |
| `loop-square.mp4` | The same frame at 640 pixels and narrower | Its square cut, 1080 × 1080, whose words stay readable on a phone |
| `film.mp4` | The same frame, after "Watch the film" | The film, 70 seconds, 1920 × 1080, with its music |
| `self-hosted.mp4` | On no page: the server's README links to the file | The film for people who host their own services, 52 seconds, 1920 × 1080, with its music |

Each is the film's master at 30 frames a second with the film grain taken out, which is
most of what makes it small:

```sh
# A loop: no audio, and one keyframe for the whole lap.
ffmpeg -i MASTER.mp4 -vf fps=30,hqdn3d=3:2:6:4 -an -c:v libx264 -preset veryslow -crf 28 \
  -g 360 -keyint_min 360 -sc_threshold 0 -pix_fmt yuv420p -movflags +faststart public/video/loop.mp4
# A film: the same picture settings, a keyframe every five seconds, and the music.
ffmpeg -i MASTER.mp4 -i MUSIC.wav -map 0:v -map 1:a -vf fps=30,hqdn3d=3:2:6:4 -c:v libx264 \
  -preset veryslow -crf 28 -g 150 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart public/video/film.mp4
```

The loop starts one second in (the `#t=1` on its address in `src/pages/index.astro`), on
the frame where the coach writes the plan. The stills in `src/assets/posters/` (`loop.jpg`
and `loop-square.jpg`) are that same frame of the finished files, so the picture does not
jump when the loop starts over its still. Take them again after a new encode:

```sh
ffmpeg -i public/video/loop.mp4 -vf "select=eq(n\,30)" -frames:v 1 -q:v 2 src/assets/posters/loop.jpg
```

Cloudflare serves a Worker's static assets whole, whatever part of a file a browser asks
for. With that, nobody can jump about in the film: Chrome starts it again from the
beginning, and Safari asks for a part before it plays a video and has been known to refuse
a server that sends the whole file (the loop did play in the iOS simulator's Safari). So
`wrangler.jsonc` sends `/video/*` through `src/worker.ts`, which hands out the part asked
for. `npm run preview` serves the site as Cloudflare does, the Worker included; `npm run
dev` answers for parts of a file by itself, so a film that jumps there says nothing about
the deployed site. To check the deployed site, ask for two bytes and expect a 206:

```sh
curl -s -o /dev/null -w "%{http_code}\n" -H "Range: bytes=0-1" https://loopback.ardenlab.dev/video/film.mp4
```

The loop plays only while it is on screen and has a button to pause it. Under
`prefers-reduced-motion`, with data saving on, or on a phone that refuses to start a video
by itself, the still shows and the loop waits for "Play the loop". The film is not loaded
until someone asks for it.

## Notes

- `sitemap-index.xml` is written at build time by `@astrojs/sitemap` and lists every
  page except `/connect/`; `public/robots.txt` points crawlers at it. Cloudflare puts
  its own rules above that file when it serves it.
- The landing page's head carries schema.org data (`structuredData` in
  `src/pages/index.astro`) that tells search engines what Loopback is. It repeats the iOS
  version, the price, the licence and the links the page gives in words, so change both
  together. It has no rating or review, and should not get one that is not real.

- The privacy policy has to stay consistent with the app's `PrivacyInfo.xcprivacy` and
  its App Privacy answers in App Store Connect. Update the effective date when the
  app's data handling changes.
- Fonts in `public/fonts/` are Space Grotesk, Hanken Grotesk and JetBrains Mono, each
  under the SIL Open Font License 1.1.
- The name Loopback and the logo are not covered by the app's MIT licence.
- `public/badges/download-on-the-app-store.svg` is Apple's badge, unchanged, from Apple's
  [App Store marketing tools](https://developer.apple.com/app-store/marketing/guidelines/).
  Apple's guidelines on that page say how it may be used: one badge per page, at least
  40 px high, a quarter of its height kept clear around it, and no restyling or motion.
