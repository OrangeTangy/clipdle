# Clipdle

[Play Clipdle](https://orangetangy.github.io/clipdle/)

Guess a clip in three tries. Type its title or describe the scene. Daily features Twitch clips and resets at local midnight. Guess the streamer or moment. For Instagram Reels you can name the creator or describe the cover. Endless shuffles each category. Progress stays in the current browser.

Movies and TV shows accept the title alone. The first clue shows a cropped detail, the second gives a wider view, and the final clue shows a full still. Hints are optional.

## Timestamp rounds

Choose Movies or Anime, then Choose timestamp. The game uses a separate collection of full-length classics, with source links and durations in videos.js. Enter hours, minutes and seconds. Preset frames are saved locally. Other times use a paused WebM stream from Wikimedia Commons and require a browser with VP9 playback. A chosen timestamp may land on a transition, opening titles or credits. Use Change time to try another. Choices provides four possible answers.

## Checks

Run `node tests/answers.cjs` from the repository root to check titles, common typos, alternate answers and image paths.

## Run locally

Run `python -m http.server 8000` in this directory and visit http://localhost:8000/. GitHub Pages serves the root of main without a build step.

## Add clips

Append to the array in videos.js to keep existing save IDs stable. Each entry needs a source ID, category, title, hint and list of accepted descriptions. For movies and TV, set `name` to the accepted movie or series title and `focus` to the first crop’s horizontal position from 0 to 100. Optionally set `zoom` to override the initial magnification. For movies, tv, youtube and shorts, include three JPEG stills named by zero-based index and frame number, such as 45-0.jpg, 45-1.jpg and 45-2.jpg. For reels use a single 45.webp cover. The game progressively zooms out.

## Sources

The reveal links to the original source. Some clips may later be removed or require a platform login. Clip labels describe the moment and may differ from the post caption.

- YouTube video and Short previews from YouTube.
- Instagram covers and links from [FastSocial](https://fastsocial.co/most-viewed-instagram-reels) and [Scrptly](https://scrptly.io/learn). The source field records the creator page for each new Reel.
- Twitch clip links via [Clipradar](https://clipradar.tv/popular/all-time?language=en), with stills from Twitch’s preview CDN.
- [Wikimedia Commons](https://commons.wikimedia.org/) hosts the full films and the WebM transcodes used for timestamp rounds. Each timed record includes the film page and the stream URL.

Media belongs to its respective owners. Jersey 10 and Space Grotesk are bundled with their font licenses.
