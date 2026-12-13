import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import "./fonts";
import { tamilStack, sansStack } from "./fonts";
import {
  AUDIO_FILE,
  BEAT_OFFSET_SEC,
  BPM,
  AUDIO_DURATION_SEC,
  INTRO_END_SEC,
  MAIN_TIMINGS,
  RECAP_TIMINGS,
  RECAP_WINDOWS,
  TITLE,
  type LineTiming,
  type RecapWindow,
} from "./lyrics";
import { IntroScene } from "./scenes/IntroScene";
import { KarunaiyanScene } from "./scenes/KarunaiyanScene";
import { GroveScene } from "./scenes/GroveScene";
import { RecapScene } from "./scenes/RecapScene";
import { LyricCard } from "./components/LyricCard";
import { GOLD } from "./theme";
import { clamp, windowOpacity } from "./util";

const XFADE = 0.8; // seconds of scene crossfade

type ShotKind = "intro" | "karunaiyan" | "grove" | "recap";
type Shot = { kind: ShotKind; from: number; to: number; timings: LineTiming[]; recap?: RecapWindow };

const sceneFor = (line: number): ShotKind => (line <= 1 ? "karunaiyan" : "grove");

/**
 * Build a gap-free list of shots covering the whole song from lyrics.ts:
 * intro → (Karunaiyan for lines 1–2 | grove for lines 3–4 | recap windows).
 */
const buildShots = (): Shot[] => {
  const raw: Shot[] = [
    ...MAIN_TIMINGS.map((tm) => ({ kind: sceneFor(tm.line), from: tm.start, to: tm.end, timings: [tm] })),
    ...RECAP_WINDOWS.map((w) => ({ kind: "recap" as const, from: w.start, to: w.end, timings: [], recap: w })),
  ].sort((x, y) => x.from - y.from);

  const shots: Shot[] = [{ kind: "intro", from: 0, to: INTRO_END_SEC, timings: [] }];
  for (const r of raw) {
    const last = shots[shots.length - 1];
    if (last.kind === r.kind && last.kind !== "recap") {
      last.to = Math.max(last.to, r.to);
      last.timings.push(...r.timings);
    } else {
      // Establishing shot: the first scene starts right after the intro.
      if (last.kind === "intro") r.from = INTRO_END_SEC;
      // Close any gap: a recap keeps its own end, so the next scene starts there.
      if (last.kind !== "recap") last.to = r.from;
      else r.from = Math.min(r.from, last.to);
      shots.push({ ...r, timings: [...r.timings] });
    }
  }
  shots[shots.length - 1].to = Math.max(shots[shots.length - 1].to, AUDIO_DURATION_SEC + 1);
  return shots;
};

const SHOTS = buildShots();

/** Contiguous runs of karaoke lines (gap < 0.6 s) — the lyric card fades per run. */
const RUNS = MAIN_TIMINGS.reduce<{ start: number; end: number }[]>((acc, tm) => {
  const last = acc[acc.length - 1];
  if (last && tm.start - last.end < 0.6) last.end = tm.end;
  else acc.push({ start: tm.start, end: tm.end });
  return acc;
}, []);

const CARD_LEAD = 1.0; // show the upcoming line this many seconds early

const lineProgress = (t: number, timings: LineTiming[], line: number) => {
  const tm = timings.find((x) => x.line === line);
  if (!tm) return timings.some((x) => x.line > line) ? 1 : 0;
  return interpolate(t, [tm.start, tm.end], [0, 1], clamp);
};

export const Thembavani: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;

  // Beat pulse: sharp attack, exponential decay each beat.
  const period = 60 / BPM;
  const phase = (((t - BEAT_OFFSET_SEC) / period) % 1 + 1) % 1;
  const beat = Math.exp(-phase * 5);

  // Active karaoke line (or the next one, slightly early, so the card can fade in).
  let activeIdx = MAIN_TIMINGS.findIndex((x) => t >= x.start && t < x.end);
  if (activeIdx < 0) activeIdx = MAIN_TIMINGS.findIndex((x) => t >= x.start - CARD_LEAD && t < x.start);
  const active = activeIdx >= 0 ? MAIN_TIMINGS[activeIdx] : null;
  const following = activeIdx >= 0 ? MAIN_TIMINGS[activeIdx + 1] ?? null : null;
  const next = following && following.start - (active?.end ?? 0) < 0.6 ? following : null;
  const run = RUNS.find((r) => t >= r.start - CARD_LEAD && t < r.end + 0.4);
  const cardOpacity = run ? windowOpacity(t, run.start - CARD_LEAD, run.end + 0.4, 0.6, 0.5) : 0;

  const recapActive = RECAP_TIMINGS.find((x) => t >= x.start && t < x.end) ?? null;
  // How much a recap card currently covers the screen (0..1) — overlays fade under it.
  const recapCover = Math.max(0, ...RECAP_WINDOWS.map((w) => windowOpacity(t, w.start - XFADE / 2, w.end + XFADE / 2, XFADE, XFADE)));
  const showChrome = t > INTRO_END_SEC && recapCover < 1;

  return (
    <AbsoluteFill style={{ backgroundColor: "#070302" }}>
      <Audio src={staticFile(AUDIO_FILE)} />

      {SHOTS.map((shot, i) => {
        const fadeIn = i === 0 ? 0.01 : XFADE;
        const from = shot.from - fadeIn / 2;
        const to = shot.to + XFADE / 2;
        if (t < from || t > to) return null;
        const o = windowOpacity(t, from, to, fadeIn, XFADE);
        return (
          <AbsoluteFill key={i} style={{ opacity: o }}>
            {shot.kind === "intro" && <IntroScene t={t} beat={beat} />}
            {shot.kind === "karunaiyan" && (
              <KarunaiyanScene
                t={t}
                beat={beat}
                garland={lineProgress(t, shot.timings, 0)}
                song={lineProgress(t, shot.timings, 1)}
              />
            )}
            {shot.kind === "grove" && (
              <GroveScene
                t={t}
                beat={beat}
                bloom={Math.max(0.15, lineProgress(t, shot.timings, 2))}
                echo={lineProgress(t, shot.timings, 3)}
              />
            )}
            {shot.kind === "recap" && (
              <RecapScene
                t={t - shot.from}
                beat={beat}
                label={shot.recap?.label ?? ""}
                activeLine={recapActive ? recapActive.line : null}
                lineProgress={recapActive ? interpolate(t, [recapActive.start, recapActive.end], [0, 1], clamp) : 0}
              />
            )}
          </AbsoluteFill>
        );
      })}

      {/* Top-left title chip + progress bar */}
      {showChrome && (
        <AbsoluteFill style={{ zIndex: 4, opacity: interpolate(t, [INTRO_END_SEC, INTRO_END_SEC + 0.8], [0, 1], clamp) * (1 - recapCover) }}>
          <div
            style={{
              position: "absolute",
              top: 44,
              left: 56,
              padding: "10px 24px",
              borderRadius: 16,
              background: "rgba(8,12,10,0.55)",
              border: "1px solid rgba(255,209,102,0.3)",
              backdropFilter: "blur(10px)",
              display: "flex",
              alignItems: "baseline",
              gap: 14,
            }}
          >
            <span style={{ fontFamily: tamilStack, fontWeight: 800, fontSize: 34, color: GOLD }}>{TITLE.tamil}</span>
            <span style={{ fontFamily: tamilStack, fontWeight: 500, fontSize: 24, color: "#F0EAD6" }}>{TITLE.poet}</span>
            <span style={{ fontFamily: sansStack, fontWeight: 700, fontSize: 18, color: "rgba(240,234,214,0.7)", letterSpacing: 2 }}>
              · 10TH STD
            </span>
          </div>
        </AbsoluteFill>
      )}

      {/* Karaoke card */}
      {active && cardOpacity * (1 - recapCover) > 0 && (
        <AbsoluteFill style={{ zIndex: 5 }}>
          <LyricCard t={t} active={active} next={next} opacity={cardOpacity * (1 - recapCover)} />
        </AbsoluteFill>
      )}

      {/* Thin global progress bar */}
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          height: 6,
          width: `${(frame / (durationInFrames - 1)) * 100}%`,
          background: `linear-gradient(90deg, #E0A526, ${GOLD})`,
          boxShadow: `0 0 12px ${GOLD}`,
          zIndex: 6,
        }}
      />
    </AbsoluteFill>
  );
};
