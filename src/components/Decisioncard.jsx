import { COLORS } from "../Constants";

export default function DecisionCard({ decision, resolved }) {
  if (!decision) return null;

  const effectiveDecision = resolved ? "ALLOWED" : decision;
  const isBlocked = effectiveDecision === "BLOCKED";

  return (
    <div className="fade-in" style={{ animationDelay: "0.2s" }}>
      <div
        className={isBlocked ? "pulse-red" : "pulse-green"}
        style={{
          background: isBlocked ? COLORS.redGlow : COLORS.greenGlow,
          border: `2px solid ${isBlocked ? COLORS.red : COLORS.green}`,
          borderRadius: 8,
          padding: "28px 32px",
          marginBottom: 20,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transition: "all 0.5s ease",
        }}
      >
        {/* Left: Label + Status */}
        <div>
          <div
            style={{
              fontSize: 11,
              color: COLORS.textMuted,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              marginBottom: 6,
              fontFamily: "monospace",
            }}
          >
            Decision Pipeline Enforcement
          </div>
          <div
            style={{
              fontSize: 36,
              fontWeight: 700,
              letterSpacing: "0.06em",
              color: isBlocked ? COLORS.redBright : COLORS.greenBright,
              fontFamily: "monospace",
            }}
          >
            {isBlocked ? "⛔ BLOCKED" : "✅ ALLOWED"}
          </div>
          <div
            style={{
              fontSize: 13,
              color: COLORS.textMuted,
              marginTop: 6,
              fontFamily: "'IBM Plex Sans', sans-serif",
            }}
          >
            {isBlocked
              ? "Institutional Pause Triggered — Human Review Required"
              : resolved
              ? "IFR Resolved — Decision Pipeline Resumed"
              : "Interpretation reliability sufficient for institutional use"}
          </div>
        </div>

        {/* Right: Icon Circle */}
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            background: isBlocked
              ? "rgba(220,38,38,0.2)"
              : "rgba(22,163,74,0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 36,
          }}
        >
          {isBlocked ? "🚫" : "✅"}
        </div>
      </div>
    </div>
  );
}