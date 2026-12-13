import React from "react";
import { interpolate } from "remotion";
import { fitText } from "@remotion/layout-utils";
import { POEM_LINES, type LineTiming } from "../lyrics";
import { tamilStack, sansStack, TAMIL_FONT } from "../fonts";
import { GOLD } from "../theme";
import { clamp } from "../util";

/**
 * Dark translucent glass karaoke card in the lower-centre safe zone.
 * Active line: bright gold with a left→right sweep; next line: dim; English meaning below.
 */
export const LyricCard: React.FC<{
  t: number;
  active: LineTiming;
  next: LineTiming | null;
  opacity: number;
}> = ({ t, active, next, opacity }) => {
  const line = POEM_LINES[active.line];
  const nextLine = next ? POEM_LINES[next.line] : null;

  // Auto-fit long Tamil lines inside the card.
  const activeSize = Math.min(58, fitText({ text: line.tamil, withinWidth: 1580, fontFamily: TAMIL_FONT, fontWeight: 800 }).fontSize);
  const nextSize = nextLine
    ? Math.min(34, fitText({ text: nextLine.tamil, withinWidth: 1580, fontFamily: TAMIL_FONT, fontWeight: 500 }).fontSize)
    : 34;

  const dur = active.end - active.start;
  // Sweep finishes a little before the line ends so the last word is fully lit.
  const progress = interpolate(t, [active.start, active.start + dur * 0.92], [0, 100], clamp);
  const enter = interpolate(t, [active.start - 0.15, active.start + 0.35], [0, 1], clamp);

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        bottom: 64,
        transform: `translateX(-50%) translateY(${(1 - opacity) * 30}px)`,
        width: 1720,
        padding: "30px 48px 28px",
        borderRadius: 32,
        background: "linear-gradient(180deg, rgba(10,16,12,0.72), rgba(6,10,8,0.82))",
        border: "1.5px solid rgba(255,209,102,0.35)",
        boxShadow: "0 24px 70px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.08)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        opacity,
        textAlign: "center",
      }}
    >
      {/* Line badge */}
      <div
        style={{
          position: "absolute",
          top: -22,
          left: "50%",
          transform: "translateX(-50%)",
          padding: "6px 22px",
          borderRadius: 999,
          background: "linear-gradient(90deg,#E0A526,#FFD166)",
          color: "#2B1A05",
          fontFamily: sansStack,
          fontWeight: 800,
          fontSize: 22,
          letterSpacing: 2,
          boxShadow: "0 6px 20px rgba(0,0,0,0.4)",
        }}
      >
        LINE {active.line + 1} / {POEM_LINES.length}
      </div>

      {/* Active line with karaoke sweep */}
      <div
        style={{
          fontFamily: tamilStack,
          fontWeight: 800,
          fontSize: activeSize,
          lineHeight: 1.5,
          marginTop: 8,
          transform: `scale(${0.96 + enter * 0.04})`,
          opacity: 0.4 + enter * 0.6,
          backgroundImage: `linear-gradient(90deg, ${GOLD} 0%, ${GOLD} ${progress}%, rgba(255,240,205,0.55) ${progress + 2}%, rgba(255,240,205,0.55) 100%)`,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          filter: "drop-shadow(0 0 18px rgba(255,209,102,0.35))",
          whiteSpace: "nowrap",
        }}
      >
        {line.tamil}
      </div>

      {/* Next line (dim) */}
      <div
        style={{
          fontFamily: tamilStack,
          fontWeight: 500,
          fontSize: nextSize,
          lineHeight: 1.5,
          color: "rgba(255,255,255,0.36)",
          minHeight: 51,
          whiteSpace: "nowrap",
        }}
      >
        {nextLine ? nextLine.tamil : " "}
      </div>

      {/* English meaning */}
      <div
        style={{
          marginTop: 10,
          paddingTop: 12,
          borderTop: "1px solid rgba(255,209,102,0.18)",
          fontFamily: sansStack,
          fontWeight: 500,
          fontStyle: "italic",
          fontSize: 28,
          color: "rgba(240,234,214,0.92)",
          letterSpacing: 0.2,
        }}
      >
        {line.meaning}
      </div>
    </div>
  );
};
