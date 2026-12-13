import React from "react";
import { AbsoluteFill } from "remotion";
import { ForestBackdrop, Tree, Sparkles } from "../components/Forest";
import { GOLD } from "../theme";
import { rand } from "../util";

const Bird: React.FC<{ x: number; y: number; s: number; flap: number; color?: string }> = ({ x, y, s, flap, color = "#1b1b1b" }) => {
  const w = Math.sin(flap) * 14;
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d={`M-26 ${-w} Q-12 ${-4 - w * 0.4} 0 4 Q12 ${-4 - w * 0.4} 26 ${-w} Q12 ${6 - w * 0.2} 0 10 Q-12 ${6 - w * 0.2} -26 ${-w} Z`}
      fill={color}
    />
  );
};

/** A perched songbird (kuyil-like) that opens its beak and sends echo arcs. */
const PerchedBird: React.FC<{ x: number; y: number; t: number; i: number; echo: number; beat: number }> = ({ x, y, t, i, echo, beat }) => {
  const sing = 0.5 + 0.5 * Math.sin(t * 6 + i * 1.7);
  const dir = i % 2 ? -1 : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${dir} 1)`}>
      {/* echo arcs */}
      {[0, 1, 2].map((k) => {
        const p = ((t * 0.8 + k / 3 + i * 0.13) % 1);
        return (
          <path
            key={k}
            d={`M${30 + p * 60} ${-30 - p * 40} q${20 + p * 30} ${30 + p * 20} 0 ${60 + p * 80}`}
            stroke={GOLD}
            strokeWidth={3}
            fill="none"
            opacity={(1 - p) * echo * (0.7 + beat * 0.3)}
          />
        );
      })}
      <ellipse cx={0} cy={0} rx={26} ry={18} fill="#2b3a55" />
      <circle cx={20} cy={-14} r={13} fill="#2b3a55" />
      <circle cx={24} cy={-17} r={2.8} fill="#ffdf7e" />
      <path d={`M32 -16 L46 ${-14 - sing * 4} L32 -10 Z`} fill="#F4A259" />
      <path d={`M32 -10 L44 ${-6 + sing * 4} L32 -8 Z`} fill="#d9822b" />
      <path d="M-24 0 L-50 8 L-24 10 Z" fill="#1e2a40" />
      <path d="M-8 -4 Q-4 14 14 6" stroke="#4d6b9a" strokeWidth={5} fill="none" />
    </g>
  );
};

/** Mountain spring (சுனை): cascade into a pool with expanding ripples. */
const Spring: React.FC<{ x: number; top: number; pool: number; t: number; w?: number; sparkle: number }> = ({ x, top, pool, t, w = 46, sparkle }) => (
  <g>
    <path d={`M${x - w / 2} ${top} L${x + w / 2} ${top} L${x + w / 2 + 14} ${pool} L${x - w / 2 - 14} ${pool} Z`} fill="#9fd8e8" opacity={0.75} />
    {Array.from({ length: 7 }).map((_, i) => {
      const off = ((t * 220 + i * 40) % (pool - top));
      return (
        <line
          key={i}
          x1={x - w / 2 + 6 + i * (w / 7)}
          x2={x - w / 2 + 6 + i * (w / 7)}
          y1={top + off}
          y2={Math.min(pool, top + off + 46)}
          stroke="#ffffff"
          strokeWidth={3}
          opacity={0.6}
        />
      );
    })}
    <ellipse cx={x} cy={pool + 18} rx={190} ry={34} fill="#5fb3c9" />
    <ellipse cx={x} cy={pool + 14} rx={170} ry={26} fill="#88d1e0" />
    {[0, 1, 2].map((k) => {
      const p = ((t * 0.7 + k / 3) % 1);
      return <ellipse key={k} cx={x} cy={pool + 16} rx={30 + p * 150} ry={6 + p * 24} fill="none" stroke="#e8fbff" strokeWidth={2} opacity={1 - p} />;
    })}
    {/* Glints */}
    {Array.from({ length: 8 }).map((_, i) => {
      const gx = x + (rand(i + x) - 0.5) * 300;
      const gy = pool + 10 + (rand(i + x + 1) - 0.5) * 30;
      const o = Math.max(0, Math.sin(t * 5 + i * 2)) * sparkle;
      return (
        <g key={i} transform={`translate(${gx} ${gy})`} opacity={o}>
          <path d="M0 -10 L2 -2 L10 0 L2 2 L0 10 L-2 2 L-10 0 L-2 -2 Z" fill="#fff" />
        </g>
      );
    })}
  </g>
);

/**
 * Lines 3–4: flower-laden trees, sparkling mountain springs, and birds echoing the melody.
 * `bloom` (0..1) grows through line 3; `echo` (0..1) rises through line 4 (forest "weeps" petals).
 */
export const GroveScene: React.FC<{ t: number; beat: number; bloom: number; echo: number }> = ({ t, beat, bloom, echo }) => {
  const flowers1 = ["#ff6fa3", "#ff9ec4", "#ffd1e3"];
  const flowers2 = ["#ffb703", "#ffd166", "#fb8500"];
  const flowers3 = ["#e63946", "#ff8fa3", "#ffccd5"];
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080}>
        <ForestBackdrop t={t} warm={1} />

        {/* Rocky mountain face for the springs */}
        <path d="M1180 640 L1260 300 L1340 260 L1420 320 L1520 240 L1640 330 L1720 640 Z" fill="#5c5446" />
        <path d="M1260 300 L1340 260 L1420 320 L1380 640 L1300 640 Z" fill="#6e6656" />
        <path d="M1520 240 L1640 330 L1720 640 L1600 640 Z" fill="#4a4438" />
        <Spring x={1440} top={330} pool={600} t={t} sparkle={0.5 + bloom * 0.5} />
        <path d="M110 640 L170 470 L310 450 L370 640 Z" fill="#5c5446" opacity={0.9} />
        <Spring x={240} top={470} pool={612} t={t + 0.4} w={30} sparkle={0.5 + bloom * 0.5} />

        {/* Flower-laden trees */}
        <Tree x={560} y={650} scale={0.95} t={t} seed={11} flowers={flowers1} bloom={bloom} />
        <Tree x={960} y={660} scale={1.1} t={t} seed={23} flowers={flowers2} bloom={Math.max(0, bloom - 0.1)} />
        <Tree x={1820} y={660} scale={0.85} t={t} seed={5} flowers={flowers3} bloom={Math.max(0, bloom - 0.2)} />
        <Tree x={110} y={670} scale={0.7} t={t} seed={31} flowers={flowers3} bloom={Math.max(0, bloom - 0.05)} />

        {/* Perched birds singing in unison */}
        {[
          [420, 330],
          [700, 300],
          [880, 260],
          [1080, 290],
          [1760, 330],
        ].map(([x, y], i) => (
          <PerchedBird key={i} x={x} y={y} t={t} i={i} echo={0.35 + echo * 0.65} beat={beat} />
        ))}

        {/* Flying flock in V formation */}
        {Array.from({ length: 9 }).map((_, i) => {
          const row = Math.ceil(i / 2);
          const side = i === 0 ? 0 : i % 2 ? -1 : 1;
          const baseX = ((t * 120) % 2600) - 400;
          return (
            <Bird
              key={i}
              x={baseX - row * 46}
              y={170 + side * row * 30 + Math.sin(t * 1.5) * 10}
              s={0.9}
              flap={t * 9 + i}
              color="#2a2a2a"
            />
          );
        })}

        {/* Falling petals — the forest weeping with the song */}
        {Array.from({ length: 60 }).map((_, i) => {
          const fall = 60 + rand(i) * 80;
          const life = 900 / fall;
          const p = (t + rand(i + 77) * life) % life;
          const x = rand(i + 3) * 1920 + Math.sin(p * 2 + i) * 40;
          const y = 120 + p * fall;
          const col = [flowers1, flowers2, flowers3][i % 3][i % 3];
          return (
            <ellipse
              key={i}
              cx={x}
              cy={y}
              rx={7}
              ry={4}
              fill={col}
              transform={`rotate(${p * 90 + i * 20} ${x} ${y})`}
              opacity={(0.2 + echo * 0.8) * bloom}
            />
          );
        })}

        <Sparkles t={t} count={30} color="#fff4c2" area={[0, 60, 1920, 580]} />
      </svg>
    </AbsoluteFill>
  );
};
