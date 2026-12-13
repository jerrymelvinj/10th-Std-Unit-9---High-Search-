import React from "react";
import { AbsoluteFill } from "remotion";
import { ForestBackdrop, Tree, Sparkles } from "../components/Forest";
import { NAVAMANI, GOLD } from "../theme";
import { rand } from "../util";

/**
 * Lines 1–2: Karunaiyan (கருணையன்) seated beneath a shade tree, wearing the
 * nine-gem garland of virtue, singing as golden waves ripple into the forest.
 * `garland` (0..1) threads the gems on during line 1; `song` (0..1) drives the waves in line 2.
 */
export const KarunaiyanScene: React.FC<{ t: number; beat: number; garland: number; song: number }> = ({
  t,
  beat,
  garland,
  song,
}) => {
  const fx = 640; // figure centre
  const fy = 640; // ground under figure
  const FIG = 1.3; // figure scale
  const mouth = { x: fx, y: fy - 222 * FIG };
  const breathe = Math.sin(t * 1.6) * 2;
  const waveStrength = 0.35 + song * 0.65;

  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs>
          <radialGradient id="ks-aura">
            <stop offset="0" stopColor={GOLD} stopOpacity={0.5} />
            <stop offset="1" stopColor={GOLD} stopOpacity={0} />
          </radialGradient>
          <linearGradient id="ks-robe" x1="0" x2="1">
            <stop offset="0" stopColor="#c46a1c" />
            <stop offset="0.5" stopColor="#F4A259" />
            <stop offset="1" stopColor="#b35d16" />
          </linearGradient>
        </defs>

        <ForestBackdrop t={t} />

        {/* Side trees for depth */}
        <Tree x={1500} y={650} scale={0.75} t={t} seed={41} />
        <Tree x={1820} y={660} scale={0.9} t={t} seed={17} />

        {/* Golden musical waves */}
        {Array.from({ length: 7 }).map((_, i) => {
          const period = 3.2;
          const p = ((t + (i * period) / 7) % period) / period; // 0..1
          const r = 40 + p * 1300;
          return (
            <circle
              key={i}
              cx={mouth.x}
              cy={mouth.y}
              r={r}
              fill="none"
              stroke={GOLD}
              strokeWidth={3 + (1 - p) * 5 + beat * 3}
              strokeDasharray="18 14"
              opacity={(1 - p) * 0.55 * waveStrength}
            />
          );
        })}
        {/* Sine "melody" ribbons flowing right into the forest */}
        {[0, 1, 2].map((k) => {
          const pts = Array.from({ length: 60 }).map((_, i) => {
            const x = mouth.x + 40 + i * 22;
            const amp = 10 + i * 0.9;
            const y = mouth.y - 20 + k * 26 + Math.sin(i * 0.35 - t * 4 + k) * amp;
            return `${x},${y}`;
          });
          return (
            <polyline
              key={k}
              points={pts.join(" ")}
              fill="none"
              stroke={GOLD}
              strokeWidth={3 - k * 0.6}
              strokeLinecap="round"
              opacity={(0.55 - k * 0.12) * waveStrength}
              style={{ filter: "drop-shadow(0 0 6px rgba(255,209,102,0.8))" }}
            />
          );
        })}
        {/* Floating musical notes */}
        {Array.from({ length: 14 }).map((_, i) => {
          const life = 4;
          const p = ((t + rand(i) * life) % life) / life;
          const x = mouth.x + 60 + p * (700 + rand(i + 4) * 500);
          const y = mouth.y - 40 - p * (180 + rand(i + 8) * 160) + Math.sin(p * 9 + i) * 24;
          return (
            <text
              key={i}
              x={x}
              y={y}
              fontSize={34 + rand(i + 2) * 22}
              fill={GOLD}
              opacity={Math.sin(p * Math.PI) * 0.9 * waveStrength}
              style={{ filter: "drop-shadow(0 0 8px rgba(255,209,102,0.9))" }}
            >
              {i % 2 ? "♪" : "♫"}
            </text>
          );
        })}

        {/* Main shade tree over the singer */}
        <Tree x={fx - 120} y={fy + 10} scale={1.25} t={t} seed={3} sway={0.6} />

        {/* Aura */}
        <ellipse cx={fx} cy={fy - 190} rx={230 + beat * 20} ry={210 + beat * 20} fill="url(#ks-aura)" opacity={0.45 + song * 0.35} />

        {/* Karunaiyan seated in meditation (stylised) */}
        <g transform={`translate(${fx} ${fy + breathe}) scale(${FIG})`}>
          {/* Mat */}
          <ellipse cx={0} cy={4} rx={150} ry={20} fill="#7a5a2a" />
          {/* Crossed legs */}
          <path d="M-130 0 C-120 -50 -40 -70 0 -62 C40 -70 120 -50 130 0 Z" fill="url(#ks-robe)" />
          {/* Torso / robe */}
          <path d="M-70 -60 C-80 -120 -66 -170 -40 -190 L40 -190 C66 -170 80 -120 70 -60 Z" fill="url(#ks-robe)" />
          {/* Shawl drape */}
          <path d="M-40 -190 C-10 -150 10 -120 60 -70 L70 -60 L58 -60 C10 -110 -20 -150 -50 -185 Z" fill="#fff4dc" opacity={0.3} />
          {/* Arms: hands resting in lap, one raised to chest */}
          <path d="M-64 -150 C-90 -110 -70 -70 -20 -66" stroke="#8a5a32" strokeWidth={22} fill="none" strokeLinecap="round" />
          <path d="M64 -150 C80 -120 50 -110 30 -128" stroke="#8a5a32" strokeWidth={22} fill="none" strokeLinecap="round" />
          {/* Neck & head */}
          <rect x={-12} y={-212} width={24} height={26} fill="#8a5a32" />
          <circle cx={0} cy={-240} r={40} fill="#9a6a3c" />
          {/* Hair & beard */}
          <path d="M-42 -248 C-40 -290 40 -295 42 -250 C30 -270 -30 -272 -42 -248 Z" fill="#20140c" />
          <path d="M-30 -226 C-24 -196 24 -196 30 -226 C20 -212 -20 -212 -30 -226 Z" fill="#20140c" opacity={0.9} />
          {/* Closed eyes (serene) */}
          <path d="M-20 -244 q8 5 14 0" stroke="#20140c" strokeWidth={3} fill="none" />
          <path d="M6 -244 q8 5 14 0" stroke="#20140c" strokeWidth={3} fill="none" />
          {/* Singing mouth: opens with the beat */}
          <ellipse cx={0} cy={-222} rx={6} ry={2 + (0.5 + 0.5 * Math.sin(t * 8)) * 4 * song + beat * 2} fill="#3a1a10" />
          {/* Halo of virtue */}
          <circle cx={0} cy={-246} r={58} fill="none" stroke={GOLD} strokeWidth={3} opacity={0.5 + beat * 0.3} />

          {/* Navamani garland — nine gems threaded on as line 1 is sung */}
          <path d="M-46 -188 C-50 -96 50 -96 46 -188" stroke="#FFE38A" strokeWidth={2.5} fill="none" opacity={garland} />
          {NAVAMANI.map((c, i) => {
            const u = i / 8;
            // Point on cubic bezier above
            const bx = (1 - u) ** 3 * -46 + 3 * (1 - u) ** 2 * u * -50 + 3 * (1 - u) * u ** 2 * 50 + u ** 3 * 46;
            const by = (1 - u) ** 3 * -188 + 3 * (1 - u) ** 2 * u * -96 + 3 * (1 - u) * u ** 2 * -96 + u ** 3 * -188;
            const appear = Math.max(0, Math.min(1, garland * 9 - i));
            const tw = 0.6 + 0.4 * Math.sin(t * 4 + i);
            return (
              <g key={i} transform={`translate(${bx} ${by}) scale(${appear})`}>
                <circle r={16} fill={c} opacity={0.4 * tw} />
                <polygon points="0,-11 9,0 0,11 -9,0" fill={c} stroke="#fff" strokeWidth={1.4} />
                <circle cx={-2} cy={-3} r={2} fill="#fff" opacity={0.9 * tw} />
              </g>
            );
          })}
        </g>

        {/* Gem labels pop when garland completes */}
        <g opacity={Math.max(0, Math.min(1, (garland - 0.85) * 6))}>
          <text x={fx} y={fy + 48} textAnchor="middle" fontSize={26} fill="#FFE9B0" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight={700} letterSpacing={3}>
            NAVAMANI · NINE GEMS OF VIRTUE
          </text>
        </g>

        <Sparkles t={t} count={36} area={[0, 80, 1920, 560]} />
      </svg>
    </AbsoluteFill>
  );
};
