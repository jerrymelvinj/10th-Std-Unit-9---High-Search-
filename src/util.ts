import { interpolate } from "remotion";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 0→1 fade in over `inDur`, 1→0 fade out over `outDur`, inside [from, to] (seconds). */
export const windowOpacity = (t: number, from: number, to: number, inDur = 0.6, outDur = 0.6) =>
  Math.min(
    interpolate(t, [from, from + inDur], [0, 1], clamp),
    interpolate(t, [to - outDur, to], [1, 0], clamp),
  );

/** Deterministic pseudo-random in [0,1) from an integer seed. */
export const rand = (seed: number) => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

/** Smooth flicker value around 1 for flames / glows. */
export const flicker = (t: number, seed = 0) =>
  1 + 0.06 * Math.sin(t * 13 + seed) + 0.04 * Math.sin(t * 29 + seed * 2.3) + 0.03 * Math.sin(t * 7.1 + seed * 0.7);
