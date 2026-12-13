import React from "react";
import { rand } from "../util";

/** Layered woodland backdrop: dusk sky, misty hills, god-rays. Rendered inside an <svg>. */
export const ForestBackdrop: React.FC<{ t: number; warm?: number }> = ({ t, warm = 0 }) => {
  const drift = t * 6;
  const k = warm ? "w" : "c";
  return (
    <g>
      <defs>
        <linearGradient id={`fb-sky-${k}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={warm ? "#1d3b3a" : "#123129"} />
          <stop offset="0.45" stopColor={warm ? "#7d6a3a" : "#3f6b4e"} />
          <stop offset="0.75" stopColor={warm ? "#e3b664" : "#b9c98a"} />
          <stop offset="1" stopColor="#f3d79a" />
        </linearGradient>
        <linearGradient id={`fb-ray-${k}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF2C4" stopOpacity="0.35" />
          <stop offset="1" stopColor="#FFF2C4" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`fb-ground-${k}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f4d2f" />
          <stop offset="1" stopColor="#081a10" />
        </linearGradient>
      </defs>
      <rect width={1920} height={1080} fill={`url(#fb-sky-${k})`} />
      {/* Sun glow */}
      <circle cx={1420} cy={330} r={140} fill="#FFE7A3" opacity={0.55} />
      <circle cx={1420} cy={330} r={320} fill="#FFE7A3" opacity={0.12} />

      {/* Far hills */}
      <path
        d="M0 520 C200 400 380 430 560 470 C760 380 980 360 1180 440 C1380 380 1600 360 1920 450 L1920 1080 L0 1080 Z"
        fill="#5f8a6a"
        opacity={0.55}
      />
      <path
        d="M0 590 C240 500 420 540 640 560 C860 480 1080 500 1300 560 C1520 500 1720 500 1920 540 L1920 1080 L0 1080 Z"
        fill="#3b6b4a"
        opacity={0.8}
      />

      {/* Distant tree line */}
      {Array.from({ length: 34 }).map((_, i) => {
        const x = i * 60 - 20;
        const h = 60 + rand(i) * 70;
        return <ellipse key={i} cx={x} cy={600 - h * 0.3} rx={42} ry={h} fill="#2a5a3a" opacity={0.85} />;
      })}

      {/* God rays */}
      {[0, 1, 2, 3].map((i) => (
        <polygon
          key={i}
          points={`${1300 + i * 70},0 ${1360 + i * 70},0 ${900 + i * 160 + Math.sin(t * 0.4 + i) * 30},1080 ${760 + i * 160 + Math.sin(t * 0.4 + i) * 30},1080`}
          fill={`url(#fb-ray-${k})`}
          opacity={0.25 + 0.1 * Math.sin(t * 0.7 + i * 2)}
        />
      ))}

      {/* Ground */}
      <path d="M0 640 C400 610 800 625 1200 615 C1500 610 1750 620 1920 630 L1920 1080 L0 1080 Z" fill={`url(#fb-ground-${k})`} />

      {/* Mist bands */}
      {[0, 1].map((i) => (
        <ellipse
          key={i}
          cx={((drift * (i + 1)) % 2400) - 240}
          cy={600 + i * 30}
          rx={700}
          ry={40}
          fill="#e9f3e2"
          opacity={0.12}
        />
      ))}
    </g>
  );
};

/** A broad shading tree with layered canopy and optional flower clusters (துணர்). */
export const Tree: React.FC<{
  x: number;
  y: number; // ground
  scale?: number;
  t: number;
  seed?: number;
  flowers?: string[]; // flower colours; empty = plain shade tree
  bloom?: number; // 0..1 flower reveal
  sway?: number;
}> = ({ x, y, scale = 1, t, seed = 0, flowers = [], bloom = 1, sway = 1 }) => {
  const s = Math.sin(t * 0.9 + seed) * 2 * sway;
  const blobs = Array.from({ length: 11 }).map((_, i) => {
    const a = (i / 11) * Math.PI;
    return {
      cx: Math.cos(a) * 210 * (0.8 + rand(seed + i) * 0.3),
      cy: -330 - Math.sin(a) * 150 * (0.8 + rand(seed + i + 50) * 0.4),
      r: 95 + rand(seed + i + 20) * 60,
    };
  });
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Trunk + branches */}
      <path
        d="M-34 0 C-30 -120 -22 -200 -40 -300 L-12 -300 C-4 -220 6 -200 0 -300 L28 -300 C18 -200 26 -120 34 0 Z"
        fill="#4a2e17"
      />
      <path d="M-30 -260 C-90 -300 -140 -320 -170 -360" stroke="#4a2e17" strokeWidth={16} fill="none" strokeLinecap="round" />
      <path d="M20 -250 C90 -290 140 -320 180 -360" stroke="#4a2e17" strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d="M-8 -290 C-4 -340 0 -380 -6 -430" stroke="#4a2e17" strokeWidth={12} fill="none" strokeLinecap="round" />
      {/* Canopy */}
      <g transform={`rotate(${s} 0 -300)`}>
        {blobs.map((b, i) => (
          <circle key={`d${i}`} cx={b.cx} cy={b.cy + 14} r={b.r} fill="#14402a" />
        ))}
        {blobs.map((b, i) => (
          <circle key={`m${i}`} cx={b.cx - 8} cy={b.cy} r={b.r * 0.9} fill="#22603b" />
        ))}
        {blobs.map((b, i) => (
          <circle key={`h${i}`} cx={b.cx - 22} cy={b.cy - 18} r={b.r * 0.55} fill="#3a8a52" opacity={0.75} />
        ))}
        {/* Flower clusters */}
        {flowers.length > 0 &&
          Array.from({ length: 46 }).map((_, i) => {
            const b = blobs[i % blobs.length];
            const ang = rand(seed + i * 3) * Math.PI * 2;
            const rr = rand(seed + i * 5) * b.r * 0.85;
            const cx = b.cx + Math.cos(ang) * rr;
            const cy = b.cy + Math.sin(ang) * rr;
            const appear = Math.max(0, Math.min(1, bloom * 1.6 - rand(seed + i * 11) * 0.6));
            const pulse = 1 + 0.08 * Math.sin(t * 2 + i);
            const col = flowers[i % flowers.length];
            return (
              <g key={`f${i}`} transform={`translate(${cx} ${cy}) scale(${appear * pulse})`}>
                {[0, 1, 2, 3, 4].map((k) => (
                  <circle key={k} cx={Math.cos((k / 5) * Math.PI * 2) * 9} cy={Math.sin((k / 5) * Math.PI * 2) * 9} r={8} fill={col} />
                ))}
                <circle r={5} fill="#FFE38A" />
              </g>
            );
          })}
      </g>
    </g>
  );
};

/** Floating firefly / pollen sparkles. */
export const Sparkles: React.FC<{ t: number; count?: number; color?: string; area?: [number, number, number, number] }> = ({
  t,
  count = 40,
  color = "#FFE38A",
  area = [0, 0, 1920, 700],
}) => (
  <g>
    {Array.from({ length: count }).map((_, i) => {
      const [x0, y0, w, h] = area;
      const x = x0 + rand(i) * w + Math.sin(t * 0.7 + i) * 30;
      const y = y0 + rand(i + 300) * h + Math.cos(t * 0.5 + i * 1.3) * 20;
      const o = 0.3 + 0.7 * Math.max(0, Math.sin(t * 2 + i * 2.1));
      return <circle key={i} cx={x} cy={y} r={2 + rand(i + 9) * 2.5} fill={color} opacity={o} />;
    })}
  </g>
);
