import React from "react";

/**
 * Ola-chuvadi (ஓலைச்சுவடி) palm-leaf manuscript strip, drawn as an
 * absolutely-positioned HTML block so Tamil text shapes correctly.
 */
export const PalmLeaf: React.FC<{
  width: number;
  height: number;
  reveal?: number; // 0..1 horizontal unroll
  children?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ width, height, reveal = 1, children, style }) => {
  const fibres = Array.from({ length: Math.floor(height / 9) });
  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        clipPath: `inset(0 ${(1 - reveal) * 50}% 0 ${(1 - reveal) * 50}% round ${height / 2}px)`,
        ...style,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: `${height / 2}px / ${height / 2.4}px`,
          background:
            "linear-gradient(180deg, #F6DFA6 0%, #E9C98B 30%, #DDB777 60%, #C99A55 100%)",
          boxShadow:
            "0 30px 80px rgba(0,0,0,0.55), inset 0 2px 0 rgba(255,255,255,0.45), inset 0 -6px 14px rgba(120,70,20,0.35)",
          overflow: "hidden",
        }}
      >
        {/* Fibre lines */}
        {fibres.map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: i * 9 + 4,
              height: 1,
              background: `rgba(120,78,30,${0.08 + ((i * 37) % 7) / 60})`,
            }}
          />
        ))}
        {/* Aged edges */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(110,60,15,0.35) 100%)",
          }}
        />
        {/* Binding holes + cord */}
        {[0.075, 0.925].map((p) => (
          <div
            key={p}
            style={{
              position: "absolute",
              left: `${p * 100}%`,
              top: "50%",
              width: 22,
              height: 22,
              marginLeft: -11,
              marginTop: -11,
              borderRadius: 11,
              background: "radial-gradient(#2a1705 40%, #6b4416 100%)",
              boxShadow: "0 0 0 3px rgba(120,70,20,0.4)",
            }}
          />
        ))}
      </div>
      <div style={{ position: "absolute", inset: 0 }}>{children}</div>
    </div>
  );
};
