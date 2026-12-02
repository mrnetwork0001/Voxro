import React from "react";
import { AbsoluteFill } from "remotion";
import { C, mono, sans, serif } from "./theme";
import { Dark, Grain, Shield, TapeOut, XLayer } from "./ui";

/** "Week one on mainnet" recap flier (1080x1350): shipped vs next, short labels only. */
const SHIPPED = ["Live on mainnet", "Agents pay via x402", "Circuit-priced inbox", "Fully on DeWEB", "Inside TapeTape", "Open source · MIT"];
const NEXT = ["Alerts in TapeTape", "TapeTape Plaza", "Team inboxes", "Reply leaderboard"];

const Card: React.FC<{ title: string; items: string[]; done: boolean }> = ({ title, items, done }) => {
  const col = done ? C.green : "#7fa8ff";
  return (
    <div style={{ borderRadius: 30, padding: "32px 38px 36px", border: `2px solid ${col}${done ? "66" : "44"}`, background: done ? "linear-gradient(160deg, rgba(51,255,0,0.09), rgba(255,255,255,0.02))" : "rgba(127,168,255,0.05)", boxShadow: done ? `0 0 70px ${C.green}1c` : undefined }}>
      <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 24, letterSpacing: "0.16em", color: col, marginBottom: 24 }}>{title}</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", rowGap: 22, columnGap: 24 }}>
        {items.map((t) => (
          <div key={t} style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ flex: "none", width: 36, height: 36, borderRadius: 99, display: "flex", alignItems: "center", justifyContent: "center", background: done ? C.green : "transparent", border: done ? undefined : `2px solid ${col}`, color: done ? C.greenInk : col, fontFamily: sans, fontWeight: 800, fontSize: 20 }}>{done ? "✓" : "→"}</div>
            <div style={{ fontFamily: sans, fontWeight: 650, fontSize: 31, color: done ? C.ink : "#c3cad6", letterSpacing: "-0.02em", whiteSpace: "nowrap" }}>{t}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const RecapFlier: React.FC = () => (
  <Dark glow={1.15}>
    <div style={{ position: "absolute", left: 80, top: 78, right: 80, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <Shield size={62} />
        <span style={{ fontFamily: sans, fontWeight: 800, fontSize: 50, letterSpacing: "-0.05em", color: C.ink }}>Voxro</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: mono, fontWeight: 700, fontSize: 22, color: C.green, letterSpacing: "0.1em" }}>
        <span style={{ width: 12, height: 12, borderRadius: 99, background: C.green, boxShadow: `0 0 12px ${C.green}` }} />X LAYER MAINNET
      </div>
    </div>

    <div style={{ position: "absolute", left: 76, top: 200, fontFamily: sans, fontWeight: 800, fontSize: 132, letterSpacing: "-0.06em", lineHeight: 0.95, color: C.ink }}>Week one.</div>
    <div style={{ position: "absolute", left: 80, top: 335, fontFamily: serif, fontStyle: "italic", fontSize: 84, color: C.green, lineHeight: 1 }}>Shipped, and what's next.</div>

    <div style={{ position: "absolute", left: 80, right: 80, top: 480 }}><Card title="SHIPPED" items={SHIPPED} done /></div>
    <div style={{ position: "absolute", left: 80, right: 80, top: 800 }}><Card title="NEXT" items={NEXT} done={false} /></div>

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
