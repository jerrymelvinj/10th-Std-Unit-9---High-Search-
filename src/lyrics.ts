/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  தேம்பாவணி (Thembavani) — வீரமாமுனிவர்  ·  10th Std Tamil Memory Poem
 *
 *  ALL TIMING LIVES HERE. Run `npm run dev`, scrub the timeline in Remotion
 *  Studio, and nudge the `start` / `end` seconds below until the gold
 *  highlight matches the singer. Save the file — the Studio hot-reloads.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const FPS = 30;
export const AUDIO_FILE = "10th Std (Unit 9 - High Search).mp3";
export const AUDIO_DURATION_SEC = 76.8;

/** Tempo used for the subtle beat-pulse on glows, badges and waves (measured ≈114 BPM). */
export const BPM = 114.3;
/** Time (s) of a downbeat, used to phase-align the pulse. */
export const BEAT_OFFSET_SEC = 0.14;

export const TITLE = {
  tamil: "தேம்பாவணி",
  english: "Thembavani",
  poet: "வீரமாமுனிவர்",
  tag: "10th Std Tamil Memory Poem",
};

export type PoemLine = { tamil: string; meaning: string };

/** The four memory-poem lines, exactly as in the textbook, with a 1-line English meaning. */
export const POEM_LINES: PoemLine[] = [
  {
    tamil: "நவமணி வடக்கையில் போல் நல்லறப் படலைப் பூட்டும்",
    meaning: "Adorned with virtuous deeds like a garland of nine precious gems,",
  },
  {
    tamil: "தவமணி மார்பன் சொன்ன தன்னிசைக்கு இசைகள் பாடத்",
    meaning: "as the ascetic-hearted Karunaiyan sang his heartfelt melody in harmony,",
  },
  {
    tamil: "துவமணி மரங்கள் தோறும் துணர்அணிச் சுனைகள் தோறும்",
    meaning: "across every flower-laden tree and every blossom-decked mountain spring,",
  },
  {
    tamil: "உவமணி கானம்கொல் என்று ஒலித்து அழுவ போன்றே.",
    meaning: "the entire forest resounded as though weeping along with his song.",
  },
];

/** One sung occurrence of a poem line. `line` is the 0-based index into POEM_LINES (0 = line 1). */
export type LineTiming = { line: number; start: number; end: number };

/** A window (seconds) during which the golden "Fast Recall" manuscript card is shown. */
export type RecapWindow = { start: number; end: number; label: string };

/**
 * Palm-leaf title card runs from 0 until this time. From here until the first
 * sung line, the Karunaiyan forest scene plays as an establishing shot.
 */
export const INTRO_END_SEC = 12.4;

/**
 * Karaoke timings for the illustrated scenes (auto-aligned to the vocal, then hand-tuned).
 * Lines 1–2 play over the Karunaiyan scene, lines 3–4 over the flowering grove.
 */
export const MAIN_TIMINGS: LineTiming[] = [
  // ── First sung pass ──
  { line: 0, start: 24.9, end: 29.18 },
  { line: 1, start: 29.18, end: 33.32 },
  { line: 2, start: 33.32, end: 37.58 },
  { line: 3, start: 37.58, end: 41.9 },
  // ── Second sung pass ──
  { line: 0, start: 49.92, end: 54.16 },
  { line: 1, start: 54.16, end: 58.32 },
  { line: 2, start: 58.32, end: 62.54 },
  { line: 3, start: 62.54, end: 66.6 },
];

/**
 * When the golden all-four-lines card takes over the screen:
 *  1) the instrumental break between the two passes → "Fast Recall" drop
 *  2) the closing tag → outro revision recap (runs to the end of the song)
 */
export const RECAP_WINDOWS: RecapWindow[] = [
  { start: 42.1, end: 49.5, label: "FAST RECALL DROP" },
  { start: 66.7, end: AUDIO_DURATION_SEC, label: "REVISION RECAP" },
];

/**
 * Lines highlighted on the recap card. During the instrumental break the card
 * cycles through all four lines as a quick read-along recall drill; in the outro
 * it follows the sung tag "ஒலித்து அழுவ போன்றே".
 */
export const RECAP_TIMINGS: LineTiming[] = [
  { line: 0, start: 43.0, end: 44.6 },
  { line: 1, start: 44.6, end: 46.2 },
  { line: 2, start: 46.2, end: 47.8 },
  { line: 3, start: 47.8, end: 49.4 },
  { line: 3, start: 67.6, end: 70.9 },
];
