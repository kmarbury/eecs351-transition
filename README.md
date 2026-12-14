# Song Transition System website (EECS 351)

Live site: Settings -> Pages on GitHub (deploy from branch `main`, folder `/root`).

## Flat layout
All files sit in one folder (the repo root). `app.js` has `FLAT = true` for this. Upload images and MP3s to the root too, and in your page files write `src="figures/name.png"` or `src="name.png"` (both work).

## Who edits what (so nobody clashes)
| Person | Edit only these files in `pages/` |
|---|---|
| Key owner | `analysis-key.html`, `updates-key.html` |
| Tempo owner | `analysis-tempo.html`, `updates-tempo.html` |
| Spectrum owner | `analysis-spectrum.html`, `updates-spectrum.html` |
| Energy / structure owner | `analysis-energy.html`, `updates-energy.html` |
| Shared (agree before editing) | `home.html`, `analysis-intro.html`, `analysis-output.html`, `updates.html`, `updates-scoring.html`, `updates-transition.html`, `dsp.html`, `results.html`, `conclusions.html`, `team.html` |

Never edit `index.html`, `app.js` or `style.css` unless the team agrees. Put images in `figures/` and audio in `audio/`.

## How to edit (browser only)
1. Open the file in `pages/` on GitHub, click the pencil icon.
2. Change the text between the tags, then click **Commit changes**. The site updates in about a minute.

## Copy-paste patterns
Heading: `<h2>Heading text</h2>`   Smaller heading: `<h3>Text</h3>`
Paragraph: `<p>Your text here.</p>`
Bold: `<b>word</b>`   Bullet list: `<ul><li>One</li><li>Two</li></ul>`
Link: `<a href="#dataset">Dataset page</a>`

Figure (upload the PNG to `figures/` first):
```
<figure class="fig"><img src="figures/your_plot.png" alt="short description"><figcaption>What the plot shows.</figcaption></figure>
```
Audio (upload the MP3 to `audio/` first):
```
<div class="demo"><b>Song A → Song B</b><br><audio controls preload="none" src="audio/your_file.mp3"></audio></div>
```
Yellow to-do box (delete it when your section is done): `<div class="todo"><b>Teammate section</b><ul><li>Note</li></ul></div>`

## Rules that prevent breakage
- Every `<tag>` needs its closing `</tag>`.
- Write `&amp;` for &, and `&lt;` for <.
- Use file names with no spaces, for example `tempo_tempogram.png`.

## Placeholders still to fill
- `figures/`: tempo_stft_spectrogram.png, tempo_flux_beats.png, tempo_tempogram.png, spectrum_band_energy.png, spectrum_handoff_ramp.png
- `audio/`: transition_recommended.mp3, transition_plain.mp3, best_part_to_nobody_gets_me.mp3, break_it_off_to_getaway_car.mp3, sao_paulo_to_we_found_love.mp3
After uploading a figure, replace its gray `Figure slot` block in the page file with the Figure pattern above.

## Preview on your computer
Run `python3 -m http.server` in this folder and open http://localhost:8000. (Opening index.html directly will not load the pages.)
