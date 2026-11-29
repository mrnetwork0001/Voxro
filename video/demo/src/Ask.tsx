import React from "react";
import { AbsoluteFill } from "remotion";
import { C, mono, sans, serif } from "./theme";
import { Dark, Grain, Shield, TapeOut, XLayer } from "./ui";

/** "Pay to DM us" challenge flier (1080x1350): minimal text, one hero ticket card. */
const Pill: React.FC<{ ok: boolean; a: string; b: string }> = ({ ok, a, b }) => {
  const col = ok ? C.green : "#ffb020";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "20px 26px", borderRadius: 20, border: `2px solid ${col}55`, background: `${col}12` }}>
      <div style={{ width: 46, height: 46, borderRadius: 99, background: col, color: C.greenInk, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: sans, fontWeight: 800, fontSize: 28 }}>{ok ? "✓" : "↺"}</div>
      <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: C.ink, letterSpacing: "-0.02em" }}>
        {a} <span style={{ color: C.dim, fontWeight: 500 }}>→</span> <span style={{ color: col }}>{b}</span>
      </div>
    </div>
  );
};

export const AskFlier: React.FC = () => (
  <Dark glow={1.2}>
    <div style={{ position: "absolute", left: 80, top: 80, display: "flex", alignItems: "center", gap: 18 }}>
      <Shield size={64} />
      <span style={{ fontFamily: sans, fontWeight: 800, fontSize: 52, letterSpacing: "-0.05em", color: C.ink }}>Voxro</span>
    </div>

    <div style={{ position: "absolute", left: 76, top: 230, fontFamily: sans, fontWeight: 800, fontSize: 150, letterSpacing: "-0.06em", lineHeight: 0.92, color: C.ink }}>
      Pay to<br />DM us.
    </div>
    <div style={{ position: "absolute", left: 80, top: 530, fontFamily: serif, fontStyle: "italic", fontSize: 92, color: C.green, lineHeight: 1 }}>
      Reply or refund.
    </div>

    {/* hero ticket */}
    <div style={{ position: "absolute", left: 80, right: 80, top: 700, borderRadius: 32, padding: "38px 44px", background: "linear-gradient(160deg, rgba(51,255,0,0.10), rgba(255,255,255,0.03))", border: `2px solid ${C.green}66`, boxShadow: `0 30px 100px rgba(0,0,0,0.5), 0 0 80px ${C.green}22` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: mono, fontSize: 26, color: C.dim }}>
        <span>to <span style={{ color: C.ink, fontWeight: 700 }}>@voxro</span></span>
        <span style={{ display: "flex", alignItems: "center", gap: 10, color: C.green }}><span style={{ width: 12, height: 12, borderRadius: 99, background: C.green, boxShadow: `0 0 12px ${C.green}` }} />locked in escrow</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 30 }}>
        <Pill ok a="We reply" b="we get paid" />
        <Pill ok={false} a="48h silence" b="you get refunded" />
      </div>
    </div>

    <div style={{ position: "absolute", left: 80, bottom: 150, fontFamily: mono, fontWeight: 700, fontSize: 38, color: C.ink }}>
      voxro.shieldsuite.xyz <span style={{ color: C.dim, fontWeight: 500, fontSize: 28 }}>· 5.2.212 in TapeTape</span>
    </div>
    <div style={{ position: "absolute", left: 80, bottom: 72, display: "flex", alignItems: "center", gap: 24, fontFamily: sans, fontWeight: 600, fontSize: 28, color: C.ink, letterSpacing: "-0.03em" }}>
      <span style={{ display: "flex", alignItems: "center", gap: 12 }}><XLayer h={28} />X Layer</span>
      <span style={{ width: 2, height: 30, background: "rgba(255,255,255,0.2)" }} />
      <span style={{ display: "flex", alignItems: "center", gap: 10 }}><TapeOut h={40} />TapeOut</span>
    </div>
    <AbsoluteFill><Grain o={0.05} /></AbsoluteFill>
  </Dark>
);
