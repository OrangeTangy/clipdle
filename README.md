# Clipdle

[Play Clipdle](https://orangetangy.github.io/clipdle/)

Guess a clip in three tries. Type its title or describe the scene. Daily resets at local midnight. Endless shuffles each category. Progress stays in the current browser.

Movies and TV shows accept the title alone. The first clue shows a cropped detail, the second gives a wider view, and the final clue shows a full still. Hints are optional.

## Checks

Run `node tests/answers.cjs` from the repository root to check titles, common typos, alternate answers and image paths.

## Run locally

Run `python -m http.server 8000` in this directory and visit http://localhost:8000/. GitHub Pages serves the root of main without a build step.

## Add clips

Append to the array in videos.js to keep existing save IDs stable. Each entry needs a source ID, category, title, hint and list of accepted descriptions. For movies and TV, set `name` to the accepted movie or series title and `focus` to the first crop’s horizontal position from 0 to 100. Optionally set `zoom` to override the initial magnification. For movies, tv, youtube and shorts, include three JPEG stills named by zero-based index and frame number, such as 45-0.jpg, 45-1.jpg and 45-2.jpg. For reels use a single 45.webp cover. The game progressively zooms out.

## Sources

The reveal links to the individual YouTube video, Short or Instagram Reel. Video stills come from YouTube previews. Instagram covers and post IDs were sourced from [FastSocial](https://fastsocial.co/most-viewed-instagram-reels). The media belongs to its respective owners. Jersey 10 and Space Grotesk are bundled with their font licenses.
