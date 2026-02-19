import { COLORS } from "../Constants";
import { Card, SectionLabel, Badge } from "./shared";

const FAILURE_FLAGS = [
  {
    key: "contentYield",
    label: "Low Content Yield",
    check: (r) => parseFloat(r.contentYield) < 50,
  },
  {
    key: "disfluency",
    label: "Excessive Disfluency",
    check: (r) => parseFloat(r.disfluencyRate) > 8,
  },
  {
    key: "reliability",
    label: "Insufficient Reliability",
    check: (r) => r.interpretationScore < 50,
  },
];

export default function AnalysisCard({ result, resolved }) {
  if (!result) return null;

  return (
    <div className="fade-in" style={{ animationDelay: "0.1s" }}>
      <Card accent={result.failed ? "red" : undefined}>
        <SectionLabel label="Interpretation Reliability Assessment" icon="⚠" />

        {result.failed ? (
          <>
            {/* Header Row */}
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                marginBottom: 14,
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: 15,
                    fontWeight: 700,
                    color: COLORS.redBright,
                    fontFamily: "'IBM Plex Sans', sans-serif",
                    marginBottom: 4,
                  }}
                >
                  {result.failureReason}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: COLORS.textMuted,
                    fontFamily: "monospace",
                  }}
                >
                  IFR ID:{" "}
                  <span style={{ color: COLORS.text }}>{result.ifrId}</span>
                </div>
              </div>
              <Badge label={resolved ? "RESOLVED" : "UNRESOLVED"} color={resolved ? "green" : "red"} />
            </div>

            {/* Explanation Box */}
            <div
              style={{
                background: COLORS.redGlow,
                border: `1px solid rgba(220,38,38,0.3)`,
                borderRadius: 6,
                padding: "14px 16px",
                fontSize: 13,
                color: COLORS.text,
                lineHeight: 1.7,
                fontFamily: "'IBM Plex Sans', sans-serif",
                marginBottom: 14,
              }}
            >
              {result.failureExplanation}
            </div>

            {/* Failure Flags */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 10,
              }}
            >
              {FAILURE_FLAGS.map(({ key, label, check }) => {
                const triggered = check(result);
                return (
                  <div
                    key={key}
                    style={{
                      background: triggered ? COLORS.redGlow : COLORS.greenGlow,
                      border: `1px solid ${triggered ? COLORS.red : COLORS.green}`,
                      borderRadius: 5,
                      padding: "10px 12px",
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <span
                      style={{
                        color: triggered ? COLORS.redBright : COLORS.greenBright,
                        fontSize: 14,
                      }}
                    >
                      {triggered ? "✗" : "✓"}
                    </span>
                    <span
                      style={{
                        fontSize: 11,
                        fontFamily: "'IBM Plex Sans', sans-serif",
                        color: COLORS.text,
                      }}
                    >
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          /* Pass State */
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "12px 16px",
              background: COLORS.greenGlow,
              border: `1px solid ${COLORS.green}`,
              borderRadius: 6,
            }}
          >
            <span style={{ fontSize: 20 }}>✓</span>
            <div>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: COLORS.greenBright,
                  fontFamily: "'IBM Plex Sans', sans-serif",
                }}
              >
                Interpretation Reliability: HIGH
              </div>
              <div style={{ fontSize: 12, color: COLORS.textMuted }}>
                Score: {result.interpretationScore}/100 — No institutional
                pause required
              </div>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}