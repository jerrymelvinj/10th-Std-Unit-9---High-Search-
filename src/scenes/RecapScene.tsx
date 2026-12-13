import React from "react";
import { AbsoluteFill, interpolate, Easing } from "remotion";
import { Kuthuvilakku } from "../components/Kuthuvilakku";
import { POEM_LINES, TITLE } from "../lyrics";
import { tamilStack, sansStack, TAMIL_FONT } from "../fonts";
import { fitText } from "@remotion/layout-utils";
import { GOLD, INK } from "../theme";
import { clamp, rand } from "../util";

/**
 * Fast-recall drop & outro: warm golden manuscript card with all four lines,
 * a "Loop & Memorize" badge, and the currently-sung line (if any) highlighted.
 */
export const RecapScene: React.FC<{
  t: number; // seconds since recap start
  beat: number;
  activeLine: number | null;
  lineProgress: number; // 0..1 inside the active line
  label: string;
}> = ({ t, beat, activeLine, lineProgress, label }) => {
  const cardIn = interpolate(t, [0, 0.9], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  const spin = t * 120;
  // One uniform size so all four lines align like a manuscript.
  const lineSize = Math.min(
    46,
    ...POEM_LINES.map((l) => fitText({ text: l.tamil, withinWidth: 1380, fontFamily: TAMIL_FONT, fontWeight: 800 }).fontSize),
  );

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at 50% 40%, #6b3a10 0%, #2c1606 55%, #0e0603 100%)",
        }}
      />
      {/* Radiating rays on the drop */}
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform={`translate(960 520) rotate(${t * 6})`}>
          {Array.from({ length: 24 }).map((_, i) => (
            <polygon
              key={i}
              points="0,0 -40,-1200 40,-1200"
              transform={`rotate(${i * 15})`}
              fill={GOLD}
              opacity={0.035 + beat * 0.03}
            />
          ))}
        </g>
        <Kuthuvilakku t={t} x={95} y={1060} scale={0.85} seed={5} glow={0.9 + beat * 0.2} />
        <Kuthuvilakku t={t} x={1825} y={1060} scale={0.85} seed={6} glow={0.9 + beat * 0.2} />
        {Array.from({ length: 30 }).map((_, i) => {
          const life = 6;
          const p = ((t + rand(i) * life) % life) / life;
          return (
            <circle
              key={i}
              cx={rand(i + 5) * 1920}
              cy={1080 - p * 1200}
              r={1.5 + rand(i + 2) * 2.5}
              fill={GOLD}
              opacity={Math.sin(p * Math.PI) * 0.7}
            />
          );
        })}
      </svg>

      {/* Manuscript card */}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            position: "relative",
            width: 1620,
            padding: "64px 80px 54px",
            borderRadius: 36,
            background: "linear-gradient(165deg, #FBE7B5 0%, #F1CF86 45%, #E2B463 100%)",
            boxShadow: `0 40px 120px rgba(0,0,0,0.6), 0 0 ${60 + beat * 40}px rgba(255,209,102,${0.35 + beat * 0.2}), inset 0 2px 0 rgba(255,255,255,0.6), inset 0 -8px 24px rgba(140,80,20,0.35)`,
            border: "3px solid #B98B45",
            transform: `scale(${0.85 + cardIn * 0.15}) translateY(${(1 - cardIn) * 60 - 20}px)`,
            opacity: cardIn,
          }}
        >
          {/* Inner border like a manuscript frame */}
          <div style={{ position: "absolute", inset: 16, borderRadius: 26, border: "2px dashed rgba(120,70,20,0.45)", pointerEvents: "none" }} />

          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 26 }}>
            <div>
              <div style={{ fontFamily: tamilStack, fontWeight: 800, fontSize: 56, color: INK, lineHeight: 1.3 }}>
                {TITLE.tamil} <span style={{ fontSize: 34, fontWeight: 700, color: "#7a4a16" }}>— {TITLE.poet}</span>
              </div>
              <div style={{ fontFamily: sansStack, fontWeight: 700, fontSize: 22, letterSpacing: 4, color: "#7a4a16" }}>
                {label} · 10TH STD TAMIL MEMORY POEM
              </div>
            </div>

            {/* Loop & Memorize badge */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "14px 26px 14px 18px",
                borderRadius: 999,
                background: "linear-gradient(90deg,#2a1606,#4a2a0c)",
                border: `2px solid ${GOLD}`,
                boxShadow: `0 0 ${18 + beat * 22}px rgba(255,209,102,0.6)`,
                transform: `scale(${1 + beat * 0.05})`,
              }}
            >
              <svg width={42} height={42} viewBox="-21 -21 42 42" style={{ transform: `rotate(${spin}deg)` }}>
                <path d="M-13 -4 A14 14 0 0 1 12 -8" stroke={GOLD} strokeWidth={4} fill="none" strokeLinecap="round" />
                <polygon points="12,-15 17,-5 6,-5" fill={GOLD} />
                <path d="M13 4 A14 14 0 0 1 -12 8" stroke={GOLD} strokeWidth={4} fill="none" strokeLinecap="round" />
                <polygon points="-12,15 -17,5 -6,5" fill={GOLD} />
              </svg>
              <span style={{ fontFamily: sansStack, fontWeight: 800, fontSize: 28, color: GOLD, letterSpacing: 1.5 }}>
                Loop &amp; Memorize
              </span>
            </div>
          </div>

          {/* The four lines */}
          {POEM_LINES.map((l, i) => {
            const appear = interpolate(t, [0.4 + i * 0.25, 0.9 + i * 0.25], [0, 1], clamp);
            const isActive = activeLine === i;
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 26,
                  padding: "10px 22px",
                  margin: "6px -22px",
                  borderRadius: 18,
                  background: isActive ? "rgba(59,36,16,0.92)" : "transparent",
                  boxShadow: isActive ? "0 10px 30px rgba(59,36,16,0.35)" : "none",
                  opacity: appear,
                  transform: `translateX(${(1 - appear) * -40}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: sansStack,
                    fontWeight: 800,
                    fontSize: 30,
                    color: isActive ? GOLD : "#8a5a20",
                    width: 36,
                    flexShrink: 0,
                  }}
                >
                  {i + 1}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: tamilStack,
                      fontWeight: 800,
                      fontSize: lineSize,
                      lineHeight: 1.45,
                      whiteSpace: "nowrap",
                      ...(isActive
                        ? {
                            backgroundImage: `linear-gradient(90deg, ${GOLD} ${lineProgress * 100}%, #FFF1CF ${lineProgress * 100 + 2}%)`,
                            WebkitBackgroundClip: "text",
                            backgroundClip: "text",
                            color: "transparent",
                          }
                        : { color: INK }),
                    }}
                  >
                    {l.tamil}
                  </div>
                  <div
                    style={{
                      fontFamily: sansStack,
                      fontStyle: "italic",
                      fontWeight: 500,
                      fontSize: 22,
                      color: isActive ? "rgba(255,241,207,0.85)" : "#6b4416",
                    }}
                  >
                    {l.meaning}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
