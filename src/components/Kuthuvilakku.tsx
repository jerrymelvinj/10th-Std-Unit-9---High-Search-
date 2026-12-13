import React from "react";
import { flicker } from "../util";

/**
 * Brass Kuthuvilakku (குத்துவிளக்கு) — traditional Tamil oil lamp with
 * five wicks and a peacock-crest finial. Flames flicker deterministically.
 */
export const Kuthuvilakku: React.FC<{
  t: number;
  x: number;
  y: number; // bottom of the base
  scale?: number;
  seed?: number;
  glow?: number; // 0..1 overall intensity
}> = ({ t, x, y, scale = 1, seed = 0, glow = 1 }) => {
  const id = `kv${seed}`;
  const wicks = [-58, -30, 0, 30, 58];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <defs>
        <linearGradient id={`${id}-brass`} x1="0" x2="1">
          <stop offset="0" stopColor="#7A4E12" />
          <stop offset="0.35" stopColor="#F2C14E" />
          <stop offset="0.55" stopColor="#FFE59A" />
          <stop offset="0.8" stopColor="#C88A1E" />
          <stop offset="1" stopColor="#6B420E" />
        </linearGradient>
        <radialGradient id={`${id}-halo`}>
          <stop offset="0" stopColor="#FFD166" stopOpacity={0.55 * glow} />
          <stop offset="0.4" stopColor="#F4A259" stopOpacity={0.22 * glow} />
          <stop offset="1" stopColor="#F4A259" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${id}-flame`} cy="0.7">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.3" stopColor="#FFF3B0" />
          <stop offset="0.7" stopColor="#FFB703" />
          <stop offset="1" stopColor="#FB5607" stopOpacity="0.2" />
        </radialGradient>
      </defs>

      {/* Halo */}
      <ellipse cx={0} cy={-330} rx={260 * flicker(t, seed)} ry={240 * flicker(t, seed + 1)} fill={`url(#${id}-halo)`} />

      {/* Base: stacked tiers */}
      <ellipse cx={0} cy={-6} rx={110} ry={16} fill="#3a250a" opacity={0.5} />
      <path d="M-100 0 Q-96 -30 -60 -40 L60 -40 Q96 -30 100 0 Z" fill={`url(#${id}-brass)`} />
      <rect x={-70} y={-52} width={140} height={14} rx={6} fill={`url(#${id}-brass)`} />
      <path d="M-46 -52 Q-30 -90 -16 -100 L16 -100 Q30 -90 46 -52 Z" fill={`url(#${id}-brass)`} />

      {/* Stem with knops */}
      <rect x={-9} y={-270} width={18} height={172} fill={`url(#${id}-brass)`} />
      {[-130, -180, -230].map((k) => (
        <ellipse key={k} cx={0} cy={k} rx={22} ry={9} fill={`url(#${id}-brass)`} />
      ))}

      {/* Oil bowl with five spouts */}
      <path d="M-90 -290 Q0 -245 90 -290 Q70 -262 0 -258 Q-70 -262 -90 -290 Z" fill={`url(#${id}-brass)`} />
      <ellipse cx={0} cy={-290} rx={90} ry={14} fill="#8a5a14" />
      <ellipse cx={0} cy={-291} rx={80} ry={10} fill="#5b3a0b" />

      {/* Finial: stylised peacock crest */}
      <rect x={-5} y={-380} width={10} height={90} fill={`url(#${id}-brass)`} />
      <path d="M0 -440 Q22 -420 14 -392 Q6 -380 0 -380 Q-6 -380 -14 -392 Q-22 -420 0 -440 Z" fill={`url(#${id}-brass)`} />
      <circle cx={0} cy={-408} r={6} fill="#0F52BA" opacity={0.85} />

      {/* Flames */}
      {wicks.map((wx, i) => {
        const f = flicker(t, seed * 5 + i);
        const sway = Math.sin(t * 3.2 + i * 1.7 + seed) * 3;
        return (
          <g key={i} transform={`translate(${wx} ${-292 + Math.abs(wx) * 0.05})`}>
            <ellipse cx={0} cy={-14} rx={10 * f} ry={18 * f} fill="#FFB703" opacity={0.18 * glow} />
            <path
              d={`M0 0 Q-9 -12 ${sway * 0.4} -${34 * f} Q9 -12 0 0 Z`}
              fill={`url(#${id}-flame)`}
              opacity={glow}
            />
          </g>
        );
      })}
    </g>
  );
};
