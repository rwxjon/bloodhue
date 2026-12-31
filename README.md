<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/logo-dark.svg">
    <img src="docs/logo-light.svg" width="260" alt="Bloodhue">
  </picture>
</h1>

[Español](README.es.md)

Learn color theory with a color wheel and your own photos. Bloodhue is a test project to try out WebAssembly with [Blood](https://github.com/anomalyco/blood) and [blood-web](https://github.com/anomalyco/blood-web).

**[Open Bloodhue](https://rwxjon.github.io/bloodhue/)**. There is nothing to install, and your photos never leave the browser.

![The wheel screen: sliders for the active color, a color wheel with five linked points, the explanation of the harmony, and the palette along the bottom](docs/wheel.png)

## What it does

There are six screens. Wheel, Photo, Grading and Legibility work on the same palette, which always stays at the bottom: what you change in one shows up in all of them. Learn and Practice have their own colors.

<img src="docs/icons/wheel.svg" width="20" align="top" alt=""> **Color wheel.** Five-color palettes with eleven rules: analogous, monochromatic, shades, complementary, split complementary, double split, triad, square, tetrad, compound and custom. Drag any color and the others move with it. Each rule explains why it works and how to use it in a photo.

<img src="docs/icons/sliders.svg" width="20" align="top" alt=""> **Sliders and codes.** HSL, HSB and RGB controls. Copy as HEX, RGB, HSL, HSB or OKLCH.

<img src="docs/icons/photo.svg" width="20" align="top" alt=""> **Colors from a photo.** Picks five colors by mood and marks the point each one comes from. Move the points and the palette follows. It opens JPG, HEIC (iPhone), PNG, WebP, GIF, BMP and TIFF, and the preview inside RAW files. It also tells you which harmony the photo follows and builds a gradient from its shadows to its highlights. Without a photo at hand there are five samples, one for each harmony the app can recognize; they travel inside the page and work offline.

<img src="docs/icons/grading.svg" width="20" align="top" alt=""> **Color grading.** Tints the shadows, midtones and highlights of a photo from a single wheel, and explains what each change does. It starts from a harmony or from the style of another photo: choose one you like, or one of the five samples, and its light and color go to yours, to adjust from there. A divider compares before and after, and the look downloads as a `.cube` LUT for Photoshop, Premiere, DaVinci Resolve or Affinity Photo, and as an `.xmp` profile for Lightroom and Camera Raw.

<img src="docs/icons/legibility.svg" width="20" align="top" alt=""> **Legibility.** WCAG contrast between two colors, with an automatic fix, and a color blindness simulation that warns about colors that look alike.

<img src="docs/icons/in-use.svg" width="20" align="top" alt=""> **In use.** The palette on a real living room and on a printed poster, with their light and their shadows. A small room at the end of the palette is always painted with it, and opens them. Pick a color and tap whatever you want to paint, or let another color lead, and see which one takes the most room or whether the title can be read.

<img src="docs/icons/learn.svg" width="20" align="top" alt=""> **Learn.** What each of the ten harmonies is for, and six basics: light, contrast, saturation, temperature, proportion and culture. Each page has three real pictures, among photos, posters, paintings and textiles, and the app reads their colors in front of you: tap one to see it alone, move a divider to see what changes, and take the harmony to the wheel.

<img src="docs/icons/practice.svg" width="20" align="top" alt=""> **Practice.** Short challenges to train your eye: match a color, find its complement, or name the harmony of a palette. Each answer shows how close it was, why, and where everything sits on the wheel. The daily challenge has five rounds, the same for everyone, and its result can be sent without giving the colors away. Streaks and results stay in your browser.

<img src="docs/icons/undo.svg" width="20" align="top" alt=""> **Undo and redo.** Two arrows go through every change to the palette, to Grading, to In use and to the saved palettes, with Ctrl+Z and Ctrl+Y on Windows and Linux, and Cmd+Z and Cmd+Shift+Z on a Mac. Dragging a control counts as one change.

<img src="docs/icons/export.svg" width="20" align="top" alt=""> **Save, share and export.** Saved palettes stay in your browser. Share one as a link or as an image with your photo and its colors, or export it as CSS, ASE (Adobe), GPL (GIMP, Krita, Inkscape) and SVG.

<img src="docs/icons/install.svg" width="20" align="top" alt=""> **Installable.** Your browser can install the website as an app, on a phone or a computer, and it opens without a connection. New versions arrive on their own.

<img src="docs/icons/language.svg" width="20" align="top" alt=""> **English and Spanish.** It starts in your browser's language and remembers your choice.

## Which wheel it uses

Harmonies change with the wheel, so there are two and the app always says which one is active:

| Wheel | Opposite red | Used for |
|---|---|---|
| Light (RGB), default | Cyan | Screens, cameras and editing |
| Paint (RYB) | Green | The traditional pigment wheel |

The RYB wheel is a piecewise approximation (`PAINT_KNOTS` in `core/wheel.blood`), because there is no official conversion. Saturation and lightness are those of HSL, which is easy to grasp but not perceptual: at the same value, a yellow looks lighter than a blue.

## How it reads a photo

1. It scales the photo down to 960 px on its long side, averaging in linear light, converts it to sRGB if it comes in another color space, and straightens it using its EXIF data.
2. It groups the pixels in Oklab, which is closer to how the eye sees, and merges colors that are nearly the same.
3. It spreads the color around the wheel, by area and vividness, and looks for the simplest harmony that explains it better than chance. "No clear harmony" and "almost no color" are valid answers.

The colors shown are always real pixels of that 960 px copy. The "Colorful" mood is tuned to resemble the one in Adobe Color. Color blindness is simulated with the matrices by Machado, Oliveira and Fernandes (2009) in linear light, and is an approximation.

### Color spaces, HEIC and RAW

An iPhone photo is in Display P3, and read as sRGB it would look duller than it is. JPG and HEIC photos are converted from the ICC profile they carry, or from Adobe RGB when the camera only says so in its EXIF data (`core/space.blood`). What does not fit in sRGB is cut to its edge.

Blood has no decoder for HEIC, and among browsers only Safari opens it. A small WebAssembly program written in Rust (`heic/`), about 95 KB compressed, does it the same way in all of them. The page never waits for it: it asks for it only when someone opens a HEIC photo, and the website keeps a copy in the background to work offline; the single file carries it at the very end. blood-web cannot call another WebAssembly program, so `site/assets/heic.js` takes the photo to the decoder and hands the pixels back to the app.

RAW files are not developed. The app opens the largest JPG preview that the camera left inside, and says so under the photo, because the colors are those of the camera and not those of your own development (`core/raw.blood`).

## How it grades a photo

1. It splits the photo by tone into shadows, midtones and highlights that blend into each other and always add up to 100%.
2. It multiplies each zone by a tinted light, in linear RGB, and then restores the luminance, so tinting does not lighten or darken. Near the limits of sRGB the tint fades out, so black and white never move and no channel is clipped.
3. It writes the result to a 33-point 3D table. The preview draws that same table, so the exported file looks like what is on screen.

The LUT takes sRGB values, with their gamma, and returns sRGB. It is not meant for LOG footage or RAW files that have not been developed. The tests read the exported file with an independent reader, and it matches the preview to within one level out of 255. Programs with tetrahedral interpolation, such as DaVinci Resolve, can differ by a few levels.

Lightroom and Camera Raw do not open `.cube` files, so for them the app writes a color profile (`core/profile.blood`). It holds the same look in a table of 32 points per side, the most a profile takes, and cuts to sRGB the colors outside it. The tests decode the file and compare it with the exact formula. It has not been tested in Lightroom itself yet.

### Copying the style of a photo

The style of a photo becomes a grade: three tints, their light and the saturation, the same things the wheel and the sliders change (`core/style.blood`).

1. In each zone it looks for the hue that rules, by area and vividness, in Oklab. It is never an average, because the average of a blue sky and an orange sun is a purple that is not in the photo.
2. It compares both photos and adds only what yours lacks. A sunset does not get twice as orange, and copying a photo to itself changes nothing.
3. It compares how light equal parts of both photos are (the darkest tenth of one with the darkest tenth of the other, and so on) and carries part of the difference.
4. It brings the saturation closer, within limits. If the other photo is in black and white, yours becomes so, with its tone if it has one.

The usual methods, which match averages or whole histograms, were tried first on real photos. They wash skin and whites with a single hue. A grade can't do that, but it has its own limits: it depends on how light a color is and not on where it is or what it belongs to. It does not turn a blue sky orange or day into night, and between photos with little in common the likeness is one of mood. A photo with a single vivid color gives it to everything.

## How it paints a real place

A place is a photo where everything that can be painted has been left white, so all it has is its light, and a mask for each part that says how much of each pixel belongs to it (`core/scene.blood`).

1. It multiplies the light of each pixel by the color of its part, in linear RGB. Shadows, folds and reflections stay where they were, and the edges between two parts mix both colors as light does.
2. Highlights approach white little by little instead of being cut. In average light, a part shows the exact code of its color. The very light ones stay a little short of it, to leave room for the highlights.
3. The colors are dealt following the order of the palette. In the room, the lamp takes the color that looks least like the wall. On the poster, the title takes the one that reads best on the background. It is a starting point: any part can take any color.

It is an approximation. Objects do not tint each other, as a red wall would do with a white sofa next to it, and every material shines as it did in the photo.

The website asks for each place, between 140 and 240 KB, when someone opens it, and keeps a copy in the background to work offline. The single file carries both. How the files are made is in [`site/assets/scenes/CREDITS.md`](site/assets/scenes/CREDITS.md).

## How it undoes

There is a single line of steps for the whole app (`ui/history.blood`). The app compares the work before and after each message, so a new control can be undone without saying so. The work is the palette, the points on the photo, the grade and the way each place is painted. Deleting a saved palette is also a step.

- A step starts when the pointer goes down, so a whole drag is one. With the keyboard, the changes in a row are one step until a pause of a second or a jump to another control. A drag that ends where it started leaves none.
- Undoing goes to the screen where the change can be seen.
- The screen, the language, the ground and the tabs are not steps. The open photo is not either: undoing brings back the palette and leaves the photo. The answers in Practice count for a score, so they are never undone.
- In the box for the code of a color, the shortcuts are those of the browser and undo what is being typed.
- It keeps 100 steps, and the small copies of up to 8 style photos. They live in memory, like the palette, and closing or reloading the page forgets them.

## Known limits

- RAW files open only if they carry a preview of at least 320 px. The search does not depend on the brand, but it has been tried with only one real preview, from a Canon R6. For the other brands, the tests use the headers of real files with a preview added.
- HDR photos in PQ or HLG, which some Canon and Sony cameras save as HEIC, are rejected with a message. iPhone HDR photos open in their normal version. AVIF is not supported.
- There is no CMYK: without the printer's profile, the values would be misleading.
- It does not apply the color profile of PNG, WebP and TIFF photos: they are read as if they were sRGB.
- Very large JPGs are decoded at a reduced size to save memory, and that first reduction is not done in linear light.

## What Learn is based on

The pictures are free of copyright, and the app reads them as it reads your photos. The names and the shares under each one are measured, not written by hand:

- **Harmonies.** A test opens the 30 pictures and checks that each one follows its harmony: at least 75% of its color is within 30 degrees of the angles, and none of them is empty. The page says which wheel it uses, light (RGB) or paint (RYB), because the same picture can follow a harmony on one and not on the other. They are shown as things that color does in a picture, not as rules that make it good.
- **Light.** The gray side keeps the luminance of each color, computed in linear RGB (`core/develop.blood`).
- **Contrast.** The object is the same on both grounds. How much it seems to change differs from person to person, and the text says so.
- **Temperature.** The light is changed from one color of a heated body to another, with the approximation by Kim and others, in linear RGB (`core/kelvin.blood`).
- **Proportion.** 60/30/10 is a rule of thumb used by decorators and designers. We found no studies behind it, so it is shown as a starting point.
- **Culture.** Each use names its place and its time, as told by the museum that keeps the garment.

## How it scores practice

The difference between your color and the right one is measured with CIEDE2000 (ΔE), the formula used to calibrate monitors (`core/difference.blood`, checked against the published reference pairs). A ΔE of 1 or less is worth 100 points, and each extra unit takes 2.5 away. From 80 points on, an answer adds to the streak.

Every challenge says which wheel it uses, because the right answer depends on it. Colors are always named, and if you are color blind you can have the difference measured as you would see it, with the same simulation as in Legibility.

## How the daily challenge works

There is no server that gives it out. The five questions are computed from the date on the player's own calendar (`core/daily.blood`), so a date has the same challenge all over the world, it starts at each player's midnight, and it works offline. Someone who knows how can look at tomorrow's, as in any game without a server.

What a date asks must never change once it has arrived: people compare their results, and a new version can come in the middle of a challenge. A test freezes the questions of the first three years. To change them, keep the current function for the dates before one still to come.

Every question can be told apart with normal vision and with the three types of color blindness that the app simulates. The browser keeps the points of each date, and the streak is counted from them, so a day with the clock wrong does not break it. The message to send has a moon for each round, fuller with more points, the streak and a link that opens the challenge (`#daily`).

## How sharing works

There is no server, so a link carries the palette in the part of the address after `#`, which browsers don't send to the site. It holds the five color codes and, after them, the harmony, the wheel and the base color, so the palette can still be played with. If that second part is missing or doesn't match, the five codes win. Opening a link never touches saved palettes. The format is described in `core/share.blood`.

The photo is not in the link. It only goes in the image, a PNG made in the browser, where it keeps the pixels of the 960 px copy.

Some browsers alter images slightly to avoid tracking, such as Brave, or Firefox in private windows. There, the colors of a saved image can be a step off.

## Code

| Folder | Contents |
|---|---|
| `core/` | Color theory and photo reading. Pure functions, no interface |
| `ui/` | State, view and texts. Every phrase, in both languages, is in `ui/text.blood`, `ui/look_text.blood`, `ui/in_use_text.blood`, `ui/learn_text.blood`, `ui/plates_text.blood`, `ui/practice_text.blood`, `ui/daily_text.blood`, `ui/history_text.blood` and `ui/share_text.blood`. What the screens and windows share (titles, window heads, the button that leads to hidden controls) is in `ui/parts.blood` |
| `wasm/` | WebAssembly entry point |
| `site/` | Generator of the single page, styles, icon, font, sample photos, places to paint, pictures of Learn, and `share.js` and `heic.js`, the little that blood-web can't do yet for sharing and for HEIC photos |
| `heic/` | HEIC decoder, in Rust. Its result is in the repository (`site/assets/vendor/heic.wasm`), so Rust is only needed to change it: `heic/build.sh` |

New code comments are in English. Older ones are in Spanish.

## Build and test

You need Blood **0.0.28** (the version pinned in `workspace.blood`), clang 16 or later, and `wasm-ld`.

```sh
blood check
blood lint
blood test --engine native
./build.sh        # on Windows: .\build.ps1
```

The result is `dist/Bloodhue.html`, a single file that opens with a double click, with no server or connection. `dist/web/` has the website as it is published: the page, one more for each language (`/es/` and `/en/`, which search engines need to list both) and the files in `site/public/`. `build.ps1` has not been tested on a real Windows machine yet.

Every change on `main` is checked, tested and published to GitHub Pages by [`pages.yml`](.github/workflows/pages.yml).

## Third-party material

The text of these licenses is also inside the built page.

- [Jost](https://github.com/indestructible-type/Jost) typeface, OFL 1.1 license (`site/assets/jost-OFL.txt`).
- Sample photos by Sagar Ladani, Brandon Zhang, Raúl Castro Acuña, Milan Ivanović, Umesh Balayar, shirishpoudel07, Samuel Brooke and annezazu, from the WordPress Photo Directory, CC0 ([links](site/assets/photos/CREDITS.md)).
- Pictures of the Learn screen, free of copyright, from the Library of Congress, the Art Institute of Chicago, The Metropolitan Museum of Art and the Cleveland Museum of Art ([author and record of each one](site/assets/learn/CREDITS.md)).
- Places to see the palette in use, from pictures by Sergej Majboroda and Greg Zaal (Poly Haven) and Estelle Henrion (WordPress Photo Directory), CC0 ([links](site/assets/scenes/CREDITS.md)). The poster is set in Archivo, OFL 1.1 license.
- Blood and blood-web, MIT license (`site/assets/vendor/blood-web-LICENSE.txt`). The built page contains parts of their libraries, and with them the code listed in `blood-THIRD-PARTY-NOTICES.md`.
- [heic-rs](https://crates.io/crates/heic-rs), MIT license, and the Rust standard library, inside `heic.wasm` (`site/assets/vendor/heic-LICENSES.txt`). HEIC uses HEVC, a patented standard, and these licenses do not cover its patents.
- `blood-canvas2d.min.js` and `blood-gpu.min.js` are the only pieces of blood-web copied by hand, because its `web.runtime` package does not include them. When updating blood-web, copy them from the same commit.

## License

[MIT](LICENSE) © 2026 [rwxjon](https://github.com/rwxjon).
