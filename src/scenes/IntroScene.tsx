import React from "react";
import { AbsoluteFill, interpolate, Easing } from "remotion";
import { Kuthuvilakku } from "../components/Kuthuvilakku";
import { PalmLeaf } from "../components/PalmLeaf";
import { tamilStack, sansStack } from "../fonts";
import { INK, GOLD } from "../theme";
import { clamp, rand } from "../util";
import { TITLE } from "../lyrics";

/** Intro: palm-leaf title card between two glowing Kuthuvilakku lamps. */
export const IntroScene: React.FC<{ t: number; beat: number }> = ({ t, beat }) => {
  const lampIn = interpolate(t, [0, 1.6], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const reveal = interpolate(t, [0.8, 2.6], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const textIn = interpolate(t, [2.2, 3.4], [0, 1], clamp);
  const subIn = interpolate(t, [3.0, 4.2], [0, 1], clamp);
  const drift = Math.sin(t * 0.6) * 6;

  return (
    <AbsoluteFill>
      {/* Warm temple-wood backdrop */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, #5a2f0e 0%, #2a1406 45%, #120803 80%, #070302 100%)",
        }}
      />
      {/* Kolam-like dotted pattern, very faint */}
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: 0.12 }}>
        {Array.from({ length: 22 }).map((_, i) =>
          Array.from({ length: 12 }).map((__, j) => (
            <circle key={`${i}-${j}`} cx={45 + i * 88 + (j % 2) * 44} cy={45 + j * 88} r={2.4} fill={GOLD} />
          )),
        )}
      </svg>

      {/* Lamps */}
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <Kuthuvilakku t={t} x={250} y={1010} scale={1.25} seed={1} glow={lampIn * (0.9 + beat * 0.15)} />
        <Kuthuvilakku t={t} x={1670} y={1010} scale={1.25} seed={2} glow={lampIn * (0.9 + beat * 0.15)} />
        {/* Rising embers */}
        {Array.from({ length: 40 }).map((_, i) => {
          const speed = 30 + rand(i) * 50;
          const life = 1080 / speed;
          const phase = (t + rand(i + 99) * life) % life;
          const cx = (i % 2 === 0 ? 250 : 1670) + (rand(i + 7) - 0.5) * 300 + Math.sin(phase * 1.3 + i) * 20;
          const cy = 700 - phase * speed;
          return <circle key={i} cx={cx} cy={cy} r={1.5 + rand(i + 3) * 2.5} fill="#FFD166" opacity={lampIn * (1 - phase / life) * 0.8} />;
        })}
      </svg>

      {/* Palm-leaf title */}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", transform: `translateY(${drift - 40}px)` }}>
        <PalmLeaf width={1180} height={330} reveal={reveal}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              opacity: textIn,
            }}
          >
            <div
              style={{
                fontFamily: tamilStack,
                fontWeight: 800,
                fontSize: 108,
                color: INK,
                lineHeight: 1.25,
                textShadow: "0 1px 0 rgba(255,240,200,0.6), 0 -1px 0 rgba(60,30,5,0.4)",
                transform: `scale(${0.92 + textIn * 0.08})`,
              }}
            >
              {TITLE.tamil}
            </div>
            <div style={{ fontFamily: sansStack, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: "#6b3f12", marginTop: 2 }}>
              {TITLE.english.toUpperCase()}
            </div>
          </div>
        </PalmLeaf>

        <div style={{ marginTop: 46, textAlign: "center", opacity: subIn, transform: `translateY(${(1 - subIn) * 20}px)` }}>
          <div style={{ fontFamily: tamilStack, fontWeight: 700, fontSize: 50, color: GOLD, textShadow: "0 0 24px rgba(255,209,102,0.45)" }}>
            {TITLE.poet}
          </div>
          <div
            style={{
              display: "inline-block",
              marginTop: 18,
              padding: "10px 30px",
              borderRadius: 999,
              border: "1.5px solid rgba(255,209,102,0.5)",
              background: "rgba(0,0,0,0.35)",
              fontFamily: sansStack,
              fontWeight: 700,
              fontSize: 28,
              letterSpacing: 3,
              color: "#F0EAD6",
            }}
          >
            {TITLE.tag}
          </div>
        </div>
      </AbsoluteFill>

      {/* Vignette */}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.6) 100%)" }} />
    </AbsoluteFill>
  );
};
