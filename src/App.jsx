import { useState } from "react";
import { COLORS } from "./Constants";
import { submitAudio, resolveIFR } from "./api";

import UploadCard from "./components/UploadCard";
import TranscriptCard from "./components/TranscriptCard";
import AnalysisCard from "./components/AnalysisCard";
import DecisionCard from "./components/DecisionCard";
import ResolutionCard from "./components/ResolutionCard";
import { Badge, Card, SectionLabel, Spinner, Timeline } from "./components/shared";
import Logo from "./assets/Logo_Voice4All.png";

export default function App() {
  const [stage, setStage] = useState("idle"); // "idle" | "processing" | "result"
  const [result, setResult] = useState(null);
  const [resolved, setResolved] = useState(false);
  const [showTimeline, setShowTimeline] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (mode) => {
    setStage("processing");
    setResolved(false);
    setShowTimeline(false);
    setError(null);

    try {
      const data = await submitAudio(null, mode);
      setResult(data);
      setStage("result");
      setTimeout(() => setShowTimeline(true), 600);
    } catch (err) {
      setError(err.message);
      setStage("idle");
    }
  };

  const handleResolve = async () => {
    if (!result?.ifrId) return;
    await resolveIFR(result.ifrId);
    setResolved(true);
  };

  const isBlocked = result?.decision === "BLOCKED" && !resolved;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: COLORS.bg,
        color: COLORS.text,
        fontFamily: "'IBM Plex Mono', 'Courier New', monospace",
        paddingBottom: 60,
      }}
    >
      {/* ── Global Styles ─────────────────────────────────────────────────── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html, body, #root { width: 100%; min-height: 100vh; background: ${COLORS.bg}; }
        body { background: ${COLORS.bg}; overflow-x: hidden; }
        .fade-in { animation: fadeIn 0.5s ease forwards; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        .pulse-red { animation: pulseRed 2s ease-in-out infinite; }
        @keyframes pulseRed { 0%,100% { box-shadow: 0 0 20px rgba(220,38,38,0.3); } 50% { box-shadow: 0 0 40px rgba(220,38,38,0.6); } }
        .pulse-green { animation: pulseGreen 2s ease-in-out infinite; }
        @keyframes pulseGreen { 0%,100% { box-shadow: 0 0 20px rgba(22,163,74,0.3); } 50% { box-shadow: 0 0 40px rgba(22,163,74,0.6); } }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: ${COLORS.bg}; }
        ::-webkit-scrollbar-thumb { background: ${COLORS.border}; border-radius: 3px; }
      `}</style>

      {/* ── Header ────────────────────────────────────────────────────────── */}
      <div
        style={{
          borderBottom: `1px solid ${COLORS.border}`,
          background: `linear-gradient(180deg, ${COLORS.surfaceHigh} 0%, ${COLORS.bg} 100%)`,
          padding: "20px 0",
          marginBottom: 32,
        }}
      >
        <div
          style={{
            width: "100%",
            padding: "0 40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 4 }}>
              <div
                style={{
                  width: 32,
                  height: 32,
                  background: COLORS.accent,
                  borderRadius: 6,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 16,
                }}
              >
                <img src={Logo} style={{width:30, height:30}}/>
              </div>
              <h1
                style={{
                  fontSize: 20,
                  fontWeight: 700,
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  letterSpacing: "0.04em",
                  color: "#fff",
                }}
              >
                Interpretation Guard
              </h1>
            </div>
            <div
              style={{
                fontSize: 12,
                color: COLORS.textMuted,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                paddingLeft: 46,
              }}
            >
              AI Decisions Must Pause When Interpretation Fails
            </div>
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <Badge label="v1.0.0" color="blue" />
            <Badge label="Institutional" color="amber" />
          </div>
        </div>
      </div>

      {/* ── Main Layout ───────────────────────────────────────────────────── */}
      <div
        style={{
          width: "100%",
          padding: "0 40px",
          display: "grid",
          gridTemplateColumns: "1fr 380px",
          gap: 24,
          boxSizing: "border-box",
        }}
      >
        {/* Left Column */}
        <div>
          {/* Section 1: Upload */}
          <UploadCard
            onSubmit={handleSubmit}
            processing={stage === "processing"}
          />

          {/* Error */}
          {error && (
            <div
              style={{
                background: COLORS.redGlow,
                border: `1px solid ${COLORS.red}`,
                borderRadius: 8,
                padding: "14px 18px",
                color: COLORS.redBright,
                fontSize: 13,
                fontFamily: "monospace",
                marginBottom: 20,
              }}
            >
              ⚠ {error}
            </div>
          )}

          {/* Processing Spinner */}
          {stage === "processing" && (
            <Card>
              <Spinner />
            </Card>
          )}

          {/* Results */}
          {stage === "result" && result && (
            <>
              {/* Section 2: Transcript */}
              <TranscriptCard result={result} />

              {/* Section 3: Interpretation Analysis */}
              <AnalysisCard result={result} resolved={resolved} />

              {/* Section 4: Decision */}
              <DecisionCard decision={result.decision} resolved={resolved} />

              {/* Section 5: Resolution */}
              <ResolutionCard
                result={result}
                resolved={resolved}
                onResolve={handleResolve}
              />
            </>
          )}
        </div>

        {/* Right Column: Score + Timeline + Info */}
        <div>
          {/* Reliability Score Meter */}
          {stage === "result" && result && (
            <div className="fade-in" style={{ marginBottom: 20 }}>
              <Card>
                <SectionLabel label="Reliability Score" icon="📊" />
                <div style={{ textAlign: "center", padding: "8px 0 16px" }}>
                  <div
                    style={{
                      fontSize: 56,
                      fontWeight: 700,
                      fontFamily: "monospace",
                      color:
                        result.interpretationScore < 50
                          ? COLORS.redBright
                          : COLORS.greenBright,
                      lineHeight: 1,
                    }}
                  >
                    {result.interpretationScore}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: COLORS.textMuted,
                      letterSpacing: "0.08em",
                      marginTop: 6,
                    }}
                  >
                    / 100
                  </div>
                  {/* Score Bar */}
                  <div
                    style={{
                      height: 6,
                      background: COLORS.surfaceHigh,
                      borderRadius: 3,
                      marginTop: 16,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        borderRadius: 3,
                        width: `${result.interpretationScore}%`,
                        background:
                          result.interpretationScore < 50
                            ? `linear-gradient(90deg, ${COLORS.red}, ${COLORS.redBright})`
                            : `linear-gradient(90deg, ${COLORS.green}, ${COLORS.greenBright})`,
                        transition: "width 1s ease",
                      }}
                    />
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: COLORS.textMuted,
                      marginTop: 10,
                      letterSpacing: "0.08em",
                    }}
                  >
                    Threshold: 60 —{" "}
                    {result.interpretationScore < 60
                      ? "BELOW THRESHOLD"
                      : "ABOVE THRESHOLD"}
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* Decision Timeline */}
          {showTimeline && result && (
            <div className="fade-in">
              <Card>
                <SectionLabel label="Decision Timeline" icon="📋" />
                <Timeline steps={result.timeline} isBlocked={isBlocked} />
              </Card>
            </div>
          )}

          {/* System Info */}
          <Card style={{ marginTop: 0 }}>
            <SectionLabel label="System Info" icon="ℹ" />
            {[
              { label: "Disfluency Threshold", val: "8.0%" },
              { label: "Content Yield Minimum", val: "60.0%" },
              { label: "Reliability Score Cutoff", val: "60 / 100" },
              { label: "Framework", val: "IFR v2.1" },
            ].map(({ label, val }) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "8px 0",
                  borderBottom: `1px solid ${COLORS.border}`,
                  fontSize: 12,
                }}
              >
                <span style={{ color: COLORS.textMuted }}>{label}</span>
                <span style={{ fontFamily: "monospace", color: COLORS.text }}>
                  {val}
                </span>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}