import { COLORS } from "../Constants";
import { Card, SectionLabel } from "./shared";

export default function ResolutionCard({ result, resolved, onResolve }) {
  if (!result?.failed) return null;

  // After resolution: show success banner
  if (resolved) {
    return (
      <div className="fade-in">
        <Card accent="green">
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ fontSize: 24 }}>✅</span>
            <div>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: COLORS.greenBright,
                  fontFamily: "'IBM Plex Sans', sans-serif",
                }}
              >
                IFR Resolved — Decision Pipeline Resumed
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: COLORS.textMuted,
                  fontFamily: "monospace",
                }}
              >
                Human reviewer approved continuation for {result.ifrId}
              </div>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  // Before resolution: show action panel
  return (
    <div className="fade-in" style={{ animationDelay: "0.3s" }}>
      <Card>
        <SectionLabel label="Resolution Panel" icon="🛠" />

        <div
          style={{
            fontSize: 13,
            color: COLORS.textMuted,
            fontFamily: "'IBM Plex Sans', sans-serif",
            marginBottom: 18,
            lineHeight: 1.7,
          }}
        >
          An Interpretation Failure Report (IFR) has been filed. A qualified
          human reviewer must assess the audio evidence and resolve this case
          before any institutional decision can proceed.
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          {/* IFR Reference Box */}
          <div
            style={{
              flex: 1,
              background: COLORS.surfaceHigh,
              border: `1px solid ${COLORS.borderHigh}`,
              borderRadius: 6,
              padding: "12px 16px",
            }}
          >
            <div
              style={{
                fontSize: 11,
                color: COLORS.textMuted,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: 4,
              }}
            >
              IFR Reference
            </div>
            <div
              style={{
                fontFamily: "monospace",
                fontSize: 13,
                color: COLORS.text,
              }}
            >
              {result.ifrId}
            </div>
          </div>

          {/* Resolve Button */}
          <button
            onClick={onResolve}
            style={{
              padding: "0 28px",
              borderRadius: 6,
              background: "#16a34a",
              border: "1px solid #15803d",
              color: "#fff",
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.08em",
              fontFamily: "monospace",
              transition: "all 0.2s",
            }}
          >
            ✓ RESOLVE IFR
          </button>
        </div>
      </Card>
    </div>
  );
}