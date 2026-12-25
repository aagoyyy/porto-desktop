# Porto Desktop

Portfolio of Yoga Imam Sumbadri, video editor, that behaves like a Mac: a menu bar, a dock that swells under the mouse, folders of work, and videos in windows that can be moved, resized, stacked and minimised. `⌘K` searches everything, right-clicking the desktop opens a menu, and dark mode follows the system. On a phone it turns into a home screen. It is a homage and is not affiliated with Apple. Built with React, Vite and Framer Motion.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes the site to `dist/`, with a real HTML file for every page.

## Edit the content

| What | Where |
| --- | --- |
| The four folders and their videos | `src/data/work.js` |
| Story, experience, tools, process, before and after, contact, wallpapers, jokes in the Trash | `src/data/profile.js` |
| Videos and images | `public/` |
| Which windows are open at the start | `arrange` in `src/lib/windows.js` |
| Page titles and descriptions | `src/lib/meta.js` |
| Colours | `src/styles/global.css` |
| Link preview image (1200 x 630) | `public/og-image.png` |

## Before sharing it

- Everything in `public/sample/`, the wallpapers included, is free stock footage from coverr.co, not my work. Replace it in both data files, then delete the folder.
- Search engines are told to stay away while a `/sample/` video or the sample photo is in use. That lifts by itself once they are replaced.
- Set `SITE_URL` to the site's address when building (Vercel does this by itself). It is used for link previews and the sitemap.
