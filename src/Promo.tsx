import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

export type PromoProps = {
  name: string;
  emoji: string;
  accent: string;
  hook: string;
  tagline: string;
  daily?: boolean;
};

const GRID = ["#5ac85a", "#c9b458", "#3a3d47", "#5ac85a", "#3a3d47"];

export const Promo: React.FC<PromoProps> = ({ name, emoji, accent, hook, tagline, daily }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const emojiIn = spring({ frame, fps, config: { damping: 12 } });
  const float = Math.sin(frame / 14) * 12;
  const nameIn = spring({ frame: frame - 8, fps, config: { damping: 14 } });
  const hookOp = interpolate(frame, [24, 42], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const gridStart = 52;
  const tagOp = interpolate(frame, [92, 110], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ctaIn = spring({ frame: frame - 120, fps, config: { damping: 13 } });
  const ctaPulse = 1 + Math.sin(frame / 8) * 0.03;
  const bgSpin = frame * 0.15;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0d14", fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif", overflow: "hidden" }}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 34%, ${accent}40, transparent 62%)` }} />
      <AbsoluteFill style={{ opacity: 0.14, background: `conic-gradient(from ${bgSpin}deg at 50% 34%, ${accent}, transparent, ${accent})` }} />

      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: 90, textAlign: "center" }}>
        <div style={{ transform: `scale(${emojiIn}) translateY(${float}px)`, fontSize: 210, filter: `drop-shadow(0 0 46px ${accent})` }}>{emoji}</div>
        <div style={{ opacity: nameIn, transform: `translateY(${(1 - nameIn) * 40}px)`, fontSize: 128, fontWeight: 900, color: "#fff", marginTop: 18, letterSpacing: -2 }}>{name}</div>
        {daily && (
          <div style={{ marginTop: 22, padding: "8px 30px", borderRadius: 999, background: `${accent}33`, color: accent, fontWeight: 800, fontSize: 38, letterSpacing: 6 }}>DAILY</div>
        )}
        <div style={{ opacity: hookOp, fontSize: 60, color: "#c9d1e4", marginTop: 42, maxWidth: 860, lineHeight: 1.25, fontWeight: 600 }}>{hook}</div>

        <div style={{ display: "flex", gap: 18, marginTop: 54 }}>
          {GRID.map((c, i) => {
            const s = spring({ frame: frame - gridStart - i * 6, fps, config: { damping: 11 } });
            return <div key={i} style={{ width: 96, height: 96, borderRadius: 18, background: c, transform: `scale(${s})` }} />;
          })}
        </div>

        <div style={{ opacity: tagOp, fontSize: 46, color: "#8b93a7", marginTop: 44, fontWeight: 600 }}>{tagline}</div>
      </AbsoluteFill>

      <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-end", paddingBottom: 170 }}>
        <div style={{ transform: `scale(${Math.max(0, ctaIn) * ctaPulse})`, opacity: Math.max(0, ctaIn), textAlign: "center" }}>
          <div style={{ fontSize: 54, fontWeight: 900, color: "#0b0d14", background: accent, padding: "28px 64px", borderRadius: 999, boxShadow: `0 0 60px ${accent}99`, display: "inline-block" }}>Play free ▶</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
