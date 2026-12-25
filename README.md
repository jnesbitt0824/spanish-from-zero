# Spanish from zero

A learn-Spanish app for complete beginners. It installs on an iPhone from Safari, opens full screen and works without a connection.

- 24 lessons in four stages, each with an 8-question check
- 24 categories (home, food, travel, health and more) with words, phrases and a conversation
- Flashcards, listening, writing, sentence building, verb drills, stage tests and daily review
- A floating player that reads conversations and word lists aloud
- A splash screen with a word of the day

## Put it on an iPhone

1. Open the app's web address in Safari.
2. Tap **Share**, then **Add to Home Screen**. If you see **Open as Web App**, leave it on.
3. Open **Spanish** from the Home Screen.

Add it before you start learning: the Home Screen app and Safari keep separate progress. Progress stays on that device.

It needs iOS 17.5 or later. Two recorded Spanish voices, Dora and Alex, sound the same on every device, each with a Spain and a Latin America accent. Audio you have played works offline. To save all of it, open More > Settings and choose Download.

The recordings were made with [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M), a speech model released under the Apache 2.0 licence. They are computer-generated voices, not real people.

## Host it on GitHub Pages

There is nothing to build. In the repository, open **Settings > Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`. On GitHub's free plan the repository must be public.

## Run it on a computer

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | Page, splash screen, village and tile drawings |
| `app.js`, `app.css` | The app and its look |
| `gfx.js` | Category pictures and teaching pictures |
| `lessons-1.js` to `lessons-3.js` | Lessons and their checks |
| `topics.js`, `verbs.js` | Category words, phrases, conversations, and verbs |
| `sw.js` | Offline support |
| `manifest.webmanifest`, `icons/` | Home Screen name, icons and launch screens |

After changing any file, change `VERSION` in `sw.js`, or installed copies will keep the old files.

Developed by Omighty AI.
