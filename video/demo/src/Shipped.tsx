import React from "react";
import { AbsoluteFill } from "remotion";
import { C, mono, sans, serif } from "./theme";
import { Dark, Grain, Shield, TapeOut, XLayer } from "./ui";

/** "Shipped to GitHub" flier (1080x1350): a terminal window with the push and the four features ticked off. */
const LINES: Array<{ icon: string; title: string; col: string }> = [
  { icon: "🏆", title: "Reply leaderboard", col: "#ffcf3a" },
  { icon: "👥", title: "Team inboxes", col: "#7fa8ff" },
  { icon: "🔔", title: "Live alerts", col: C.green },
  { icon: "🤖", title: "AI agent inbox", col: "#ff7ad9" },
];

const Dot: React.FC<{ c: string }> = ({ c }) => <span style={{ width: 20, height: 20, borderRadius: 99, background: c, display: "inline-block" }} />;

export const ShippedFlier: React.FC = () => (
  <Dark glow={1.15}>
    <div style={{ position: "absolute", left: 80, top: 78, right: 80, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <Shield size={62} />
        <span style={{ fontFamily: sans, fontWeight: 800, fontSize: 50, letterSpacing: "-0.05em", color: C.ink }}>Voxro</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: mono, fontWeight: 700, fontSize: 22, color: C.green, letterSpacing: "0.1em", border: `2px solid ${C.green}55`, background: "rgba(51,255,0,0.07)", borderRadius: 999, padding: "10px 20px" }}>
        <span style={{ width: 12, height: 12, borderRadius: 99, background: C.green, boxShadow: `0 0 12px ${C.green}` }} />OPEN SOURCE
      </div>
    </div>

    <div style={{ position: "absolute", left: 76, top: 200, fontFamily: sans, fontWeight: 800, fontSize: 124, letterSpacing: "-0.06em", lineHeight: 0.95, color: C.ink }}>Shipped.</div>
    <div style={{ position: "absolute", left: 80, top: 330, fontFamily: serif, fontStyle: "italic", fontSize: 78, color: C.green, lineHeight: 1 }}>Live on Voxro in days.</div>

    {/* terminal */}
    <div style={{ position: "absolute", left: 80, right: 80, top: 470, borderRadius: 30, overflow: "hidden", border: "2px solid rgba(255,255,255,0.12)", background: "rgba(5,7,12,0.82)", boxShadow: `0 40px 120px rgba(0,0,0,0.55), 0 0 80px ${C.green}12` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "22px 28px", borderBottom: "2px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.03)" }}>
        <Dot c="#ff5f57" /><Dot c="#febc2e" /><Dot c="#28c840" />
        <span style={{ marginLeft: 18, fontFamily: mono, fontWeight: 500, fontSize: 22, color: C.dim }}>github.com/mrnetwork0001/Voxro</span>
      </div>
      <div style={{ padding: "32px 40px 38px", display: "flex", flexDirection: "column", gap: 22 }}>
        <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 32, color: C.ink }}>
          <span style={{ color: C.green }}>$</span> git push origin main
        </div>
        {LINES.map((l) => (
          <div key={l.title} style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <span style={{ fontFamily: mono, fontWeight: 700, fontSize: 32, color: C.green, width: 32 }}>✓</span>
            <span style={{ width: 62, height: 62, borderRadius: 18, background: `${l.col}22`, border: `2px solid ${l.col}66`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34 }}>{l.icon}</span>
            <span style={{ fontFamily: sans, fontWeight: 800, fontSize: 44, letterSpacing: "-0.035em", color: C.ink }}>{l.title}</span>
          </div>
        ))}
        <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 28, color: C.dim, marginTop: 6, display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ color: C.green }}>→</span> next: deploy to voxro.shieldsuite.xyz
          <span style={{ width: 16, height: 32, background: C.green, display: "inline-block" }} />
        </div>
      </div>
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
