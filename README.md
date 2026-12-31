# Damar Village

The 3D portfolio of Damar, an instructional designer in Yogyakarta. You walk through a Javanese village where each place is a chapter of the work, and step inside eight rooms with something to do in each.

- `index.html` opens the village.
- `short.html` is the one-page version. The jobs are the floors of one building. A lift takes you down from the newest job to the studies while the day turns to evening, and every piece of work hangs in the night sky as a paper lantern you can open. Browsers without WebGL get the same page with still pictures.
- `viewer.html` shows the slide decks, videos, lessons and the Articulate course.
- `karya/` holds the slides, videos and their previews. `media/early-career/` holds the Articulate course.
- `projects/k12/` holds the ten lessons you can play.

## Put it online

1. Copy everything in this folder to the top of your repository. Keep the hidden file `.nojekyll`.
2. Commit and push. Use GitHub Desktop or Git, because the upload page on github.com only takes 100 files at a time.
3. On GitHub, open Settings, then Pages. Choose "Deploy from a branch", then `main` and `/ (root)`.

There is nothing to build. All links are relative, so it works at `name.github.io` and at `name.github.io/any-repository/`.
If your address isn't `wahyudamarj.github.io/portfolio/`, change the `og:image` line near the top of `index.html` and `short.html`. It is the picture shown when someone shares the link.

## Try it on your computer

Run `python3 -m http.server` in this folder, then open http://localhost:8000. Opening the file directly doesn't work, because browsers block 3D modules there.

## Credits

three.js (MIT). Body shape from Blender's human base meshes (CC0). Walking from the CMU motion capture library. Letters in Bricolage Grotesque and Big Shoulders (OFL).
