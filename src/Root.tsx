import "./index.css";
import React from "react";
import { Composition } from "remotion";
import { Promo, PromoProps } from "./Promo";

const APPS: (PromoProps & { id: string })[] = [
  { id: "VibeCheck", name: "Vibe Check", emoji: "✨", accent: "#e879f9", daily: false, hook: "Which aesthetic, era or archetype are you?", tagline: "Free. No app. No sign-up." },
  { id: "GlowUp", name: "Glow-Up Studio", emoji: "🪞", accent: "#fb7185", daily: false, hook: "A kind glow-up read of your selfie — on your device.", tagline: "Nothing is uploaded. Ever." },
  { id: "Cosmic", name: "Cosmic", emoji: "🌙", accent: "#a78bfa", daily: true, hook: "Your chart, your daily stars, your matches.", tagline: "New reading every day." },
  { id: "Pulse", name: "Pulse", emoji: "⚡", accent: "#facc15", daily: false, hook: "One tap. Perfect timing. Infinite combo.", tagline: "How far can you go?" },
  { id: "GreatCircle", name: "Great Circle", emoji: "✈️", accent: "#38bdf8", daily: true, hook: "Guess the mystery airport in 6 tries.", tagline: "New airport every day. Share your grid." },
  { id: "TickerTape", name: "Ticker Tape", emoji: "📈", accent: "#34d399", daily: true, hook: "Guess the company from its chart.", tagline: "New company every day." },
  { id: "Skyline", name: "Skyline", emoji: "🌆", accent: "#fb923c", daily: true, hook: "Guess the city from its skyline.", tagline: "New city every day. Share your grid." },
  { id: "FireLab", name: "FIRE Lab", emoji: "🔥", accent: "#2dd4bf", daily: false, hook: "When can you actually retire?", tagline: "Compound it out — in any currency." },
];

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {APPS.map((a) => (
        <Composition
          key={a.id}
          id={a.id}
          component={Promo}
          durationInFrames={300}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ name: a.name, emoji: a.emoji, accent: a.accent, hook: a.hook, tagline: a.tagline, daily: a.daily }}
        />
      ))}
    </>
  );
};
