
## Dian Jin – Academic Homepage

This repository is based on a fork of [RayeRen/acad-homepage.github.io](https://github.com/RayeRen/acad-homepage.github.io) and hosts the source code of my personal academic homepage, built with Jekyll and deployed via GitHub Pages at `https://claslove.github.io`.

## Local Development

Prerequisites:
- Ruby, RubyGems, a C compiler (GCC/Clang), and Make.

To run the site locally:
1. Install dependencies:
   ```bash
   bundle install
   ```
2. Start the development server:
   ```bash
   bash run_server.sh
   ```
3. Open `http://127.0.0.1:4000` in your browser. The site will reload automatically when you edit files.

Key content/configuration files:
- `_config.yml` – site-wide settings (title, author info, analytics, etc.).
- `_papers/` – one paper per file, shared by the homepage and the individual publication pages.
- `_data/home.yml` – data for the landing page (about, news, education, awards, life).
- `_layouts/landing.html` – custom landing page layout and styles.
- `_pages/about.md` – about page in the default Minimal Mistakes layout.

## Credits

This homepage is customized from the **AcadHomepage** template by Raye Ren (`RayeRen/acad-homepage.github.io`) and builds on the Minimal Mistakes Jekyll theme and related open‑source projects (see `LICENSE`). 

## Music library

The player streams external audio from the `tracks` list on each album under
`life.projects` in `_data/home.yml`. Each track has a `title` and an HTTPS `url`.
The current NetEase playlists are:

- **City (Demo)**: City (`1933813230`), Night (`1976826137`).
- **Tiny Loops**: Sea (`2145873858`), Sunny Days (`2013714029`).

Keep the stable `https://music.163.com/song/media/outer/url?id=…` URLs in the
configuration, not the temporary CDN addresses they redirect to. Playback depends
on NetEase making each track available to the listener.

An explicit `tracks` list takes precedence over local audio in that album's folder,
so existing files do not create duplicate tracks. Albums without a `tracks` list
still discover audio in `music/<album-folder>/` during each Jekyll build.
Publish/rebuild the site for playlist changes or new files to appear.

- `music/city/`: City and Night — **City (Demo)**.
- `music/tiny-loops/`: Sea and Sunny Days — **Tiny Loops**.
- Supported audio: `.mp3`, `.m4a`, `.ogg`, `.wav`, `.flac` (browser codec support varies).
- Track titles come from filenames; hyphens and underscores become spaces.
  Prefix filenames with `01-`, `02-`, etc. to set the order; the prefix is hidden.
- New album folders automatically get a card. Add `cover.jpg`, `cover.png`, or
  `cover.webp` inside the folder for its artwork. Without a cover, the City image
  is used as a placeholder. Optional labels and existing cover paths live under
  `life.projects` in `_data/home.yml`, matched by `folder`.

Click an album to open the player and play. The expanded player's × minimizes it
without interrupting audio; the mini player's × stops playback and closes it.
Click the mini cover or track name to reopen. Its controls sit beside the artwork.
The desktop player expands horizontally; on mobile it expands from a bottom card
and keeps play/pause, next track and close controls available when minimized.
Select a track from the album list to play it. Escape or the backdrop minimizes
the expanded player. Reduced-motion preferences disable cover flights and interface
animations. Track lists scroll vertically only; long names truncate within rows.
