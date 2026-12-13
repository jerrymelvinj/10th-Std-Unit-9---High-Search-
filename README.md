# தேம்பாவணி (Thembavani) — வீரமாமுனிவர் · 10th Std Tamil Memory Poem

A 1920×1080, 30 fps Remotion (React + TypeScript) karaoke lyric video for the Samacheer Kalvi 10th Standard memory poem, synced to `public/10th Std (Unit 9 - High Search).mp3` (76.8 s).

## Quick start

```bash
npm install
```

```bash
npm run dev        # Remotion Studio: scrub, preview, tweak timings live
```

```bash
npm run render     # → out/thembavani.mp4 (1080p30, H.264 + AAC)
```

## Adjusting the sync (`src/lyrics.ts`)

Every timing is in seconds in **`src/lyrics.ts`**. Save the file and Studio hot-reloads.

| Constant | What it controls |
| --- | --- |
| `INTRO_END_SEC` | End of the palm-leaf title card. From here to the first sung line, the forest scene plays as an establishing shot. |
| `MAIN_TIMINGS` | Karaoke lines over the illustrated scenes. `line` is 0-based (0 = line 1). Lines 1–2 → Karunaiyan scene, lines 3–4 → flowering grove. |
| `RECAP_WINDOWS` | When the golden all-four-lines card takes over: the instrumental break ("Fast Recall Drop") and the outro ("Revision Recap"). |
| `RECAP_TIMINGS` | Which line glows on the recap card, and when. |
| `BPM`, `BEAT_OFFSET_SEC` | The beat pulse on glows, waves and the badge. Measured at about 114 BPM. |

The starting timings come from automatic speech alignment of the vocal track: the song sings the four lines twice (about 24.9–41.9 s and 49.9–66.6 s), then repeats the closing phrase. Each line lasts about 4.2 s.

## Structure

```
src/
  lyrics.ts              ← all text + timings (edit me)
  Thembavani.tsx         ← timeline: builds shots from lyrics.ts, crossfades scenes
  scenes/
    IntroScene.tsx       ← ஓலைச்சுவடி title card + two குத்துவிளக்கு lamps
    KarunaiyanScene.tsx  ← கருணையன் under a shade tree, நவமணி garland, golden sound waves
    GroveScene.tsx       ← flower-laden trees (துணர்), mountain springs (சுனை), echoing birds, falling petals
    RecapScene.tsx       ← golden manuscript card with all 4 lines + "Loop & Memorize" badge
  components/            ← LyricCard (glass karaoke card), PalmLeaf, Kuthuvilakku, Forest pieces
  fonts.ts               ← Noto Serif Tamil + Plus Jakarta Sans via @remotion/google-fonts
```

Scene parameters follow the lyrics. The nine gems thread onto the garland while line 1 is sung, the golden waves get stronger in line 2, the trees bloom through line 3, and in line 4 the birds' echoes and falling petals ("the forest weeping") build up.

## Rendering notes

- Fonts are fetched from Google Fonts at render time, so the render needs internet access.
- On a machine where Remotion can't download its own Chrome, pass an installed one: `npx remotion render Thembavani out/thembavani.mp4 --browser-executable=/path/to/chrome`.
