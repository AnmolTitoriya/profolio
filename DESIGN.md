# Portfolio design

The portfolio uses the look of ipAudiophile (ipaudiophile.in), my own product, so the site itself shows the work.
The idea: the page is a hi-fi player. The hero is the front panel, and every section is a track.

## The world

- **Hero:** an electric-blue panel (`#2350CC`) with a faint grid and corner brackets.
  The name is a wordmark: "Anmol" in heavy Inter Tight, "Titoriya" in red Pacifico with a navy shadow.
  The "Now playing" screen on the right shows real screenshots of ipaudiophile.in.
  The spectrum bars at the bottom are decoration only (`aria-hidden`).
- **Sections:** a HUD theme. Dark by default (near-black `#070A10`); light (`#EFF2F6`) follows the device or the toggle, saved in localStorage.
  There is a 6.4rem grid in the background, 1px lines, and `.4rem` corners.
  Each section title starts with `//`.
- **Signal colour:** `--hud` (`#4FD1FF` dark, `#0868A6` light). It is used only for lines, dots, dates, focus rings and the progress line, never for body text.
  Red is used only in the wordmarks.
- **Contact:** a navy closing panel, in both themes.

## Type

- **Inter Tight** for all text.
- **Geist Mono**, uppercase and spaced, only for labels, buttons, chips, dates and numbers.
- **Pacifico** only in the name, the ipAudiophile wordmark and the closing "touch."
- All three fonts are self-hosted in `src/assets/fonts` (SIL OFL).
- `1rem = 10px`. Body text is 1.7rem, and paragraphs are at most 65ch wide.

## Components

- **`.brackets`:** corner brackets drawn as eight 1px backgrounds. With `.lock`, they move in and light up on hover or focus.
- **`.panel`:** a surface with a hairline border.
- **`.chip`:** mono tags.
- **`.jcard`:** the About spec sheet as a cassette J-card (the paper insert of a tape case): cream card stock in both themes, a spine with the name, a red-amber-blue stripe band, and Side A (work) and Side B (education) with numbered track lines. It is type and rules only, not a drawing of a cassette.
- **`.btn`:** buttons in four styles: `--fill` (blue `#2D5BD8`), `--ghost`, `--white`, `--outline-white`.
- **`NowPlaying`:** a fixed bar that appears once the hero has scrolled away.
  It shows the current section as a track (n/6), has previous and next buttons, a scroll-progress line, the tracklist and the theme toggle.
- **`TrackList`:** a popover listing every section. It closes on Escape, on an outside click, or when you pick a section.

## Motion

- The only entrance animation is in the hero: the letters rise, the script name wipes in, then the deck appears.
  The deck cycles between screenshots every 6 seconds.
- Nothing else animates on scroll, and all content is visible by default.
- With `prefers-reduced-motion`, everything is still: the deck stops cycling and the spectrum bars hold fixed heights.

## Rules

- Images are real screenshots or store art of the featured projects only (ipaudiophile.in, QRinator, ipAudioPlayer). They have EXIF provenance in `src/assets/work`. No CSS-drawn pictures.
- Icons are hand-drawn SVG strokes in `Icons.jsx`, all with the same 1.6px stroke. No emoji.
- Keep the CV text in `src/data.js` word for word. Add new facts only when they are true.
