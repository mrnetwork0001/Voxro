import React from "react";
import { AbsoluteFill } from "remotion";
import { C, mono, sans, serif } from "./theme";
import { Dark, Grain, Shield, TapeOut, XLayer } from "./ui";

/** "Building in public" flier (1080x1350): the four features shipping next, one tile each. */
const FEATURES: Array<{ icon: string; title: string; line: string; col: string }> = [
  { icon: "🏆", title: "Reply leaderboard", line: "Ranked by onchain reply record", col: "#ffcf3a" },
  { icon: "👥", title: "Team inboxes", line: "Up to 16 people, one inbox", col: "#7fa8ff" },
  { icon: "🔔", title: "Live alerts", line: "Every page, inside TapeTape", col: C.green },
  { icon: "🤖", title: "@askvoxro", line: "An AI agent with a paid inbox", col: "#ff7ad9" },
];

const Tile: React.FC<(typeof FEATURES)[number]> = ({ icon, title, line, col }) => (
  <div style={{ borderRadius: 28, padding: "30px 30px 32px", border: `2px solid ${col}55`, background: `linear-gradient(160deg, ${col}16, rgba(255,255,255,0.02))`, boxShadow: `0 0 60px ${col}14`, display: "flex", flexDirection: "column", gap: 16 }}>
    <div style={{ width: 72, height: 72, borderRadius: 20, background: `${col}22`, border: `2px solid ${col}66`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40 }}>{icon}</div>
    <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 40, letterSpacing: "-0.035em", color: C.ink, lineHeight: 1.05 }}>{title}</div>
    <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 26, color: "#aab3c3", lineHeight: 1.3, letterSpacing: "-0.01em" }}>{line}</div>
  </div>
);

export const NextFlier: React.FC = () => (
  <Dark glow={1.15}>
    <div style={{ position: "absolute", left: 80, top: 78, right: 80, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <Shield size={62} />
        <span style={{ fontFamily: sans, fontWeight: 800, fontSize: 50, letterSpacing: "-0.05em", color: C.ink }}>Voxro</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: mono, fontWeight: 700, fontSize: 22, color: C.green, letterSpacing: "0.1em", border: `2px solid ${C.green}55`, background: "rgba(51,255,0,0.07)", borderRadius: 999, padding: "10px 20px" }}>
        <span style={{ width: 12, height: 12, borderRadius: 99, background: C.green, boxShadow: `0 0 12px ${C.green}` }} />BUILDING IN PUBLIC
      </div>
    </div>

    <div style={{ position: "absolute", left: 76, top: 205, fontFamily: sans, fontWeight: 800, fontSize: 136, letterSpacing: "-0.06em", lineHeight: 0.95, color: C.ink }}>Coming next.</div>
    <div style={{ position: "absolute", left: 80, top: 345, fontFamily: serif, fontStyle: "italic", fontSize: 80, color: C.green, lineHeight: 1 }}>Built. Live in days.</div>

    <div style={{ position: "absolute", left: 80, right: 80, top: 480, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
      {FEATURES.map((f) => <Tile key={f.title} {...f} />)}
    </div>

    <div style={{ position: "absolute", left: 80, bottom: 140, fontFamily: sans, fontWeight: 700, fontSize: 36, color: C.ink, letterSpacing: "-0.02em" }}>
      Pay to reach. <span style={{ color: C.green }}>No reply = full refund.</span>
    </div>
    <div style={{ position: "absolute", left: 80, right: 80, bottom: 66, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 22, fontFamily: sans, fontWeight: 600, fontSize: 27, color: C.ink, letterSpacing: "-0.03em" }}>
        <span style={{ display: "flex", alignItems: "center", gap: 12 }}><XLayer h={27} />X Layer</span>
        <span style={{ width: 2, height: 28, background: "rgba(255,255,255,0.2)" }} />
        <span style={{ display: "flex", alignItems: "center", gap: 10 }}><TapeOut h={38} />TapeOut</span>
      </div>
      <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 27, color: C.dim }}>voxro.shieldsuite.xyz</div>
    </div>
    <AbsoluteFill><Grain o={0.05} /></AbsoluteFill>
  </Dark>
);
