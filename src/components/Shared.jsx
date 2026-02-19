import { COLORS } from "../Constants";

export function Badge({ label, color }) {
  const colorMap = {
    red: { bg: COLORS.redGlow, border: COLORS.red, text: COLORS.redBright },
    green: { bg: COLORS.greenGlow, border: COLORS.green, text: COLORS.greenBright },
    amber: { bg: COLORS.amberGlow, border: COLORS.amber, text: "#fbbf24" },
    blue: { bg: COLORS.accentGlow, border: COLORS.accent, text: "#60a5fa" },
  };
  const c = colorMap[color] || colorMap.blue;
  return (
    <span
      style={{
        background: c.bg,
        border: `1px solid ${c.border}`,
        color: c.text,
        padding: "2px 10px",
        borderRadius: 4,
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        fontFamily: "monospace",
      }}
    >
      {label}
    </span>
  );
}

export function Card({ children, style = {}, accent }) {
  const borderColor =
    accent === "red"
      ? COLORS.red
      : accent === "green"
      ? COLORS.green
      : COLORS.border;
  return (
    <div
      style={{
        background: COLORS.surface,
        border: `1px solid ${borderColor}`,
        borderRadius: 8,
        padding: "24px 28px",
        marginBottom: 20,
        boxShadow:
          accent === "red"
            ? `0 0 24px ${COLORS.redGlow}`
            : accent === "green"
            ? `0 0 24px ${COLORS.greenGlow}`
            : "none",
        transition: "all 0.4s ease",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function SectionLabel({ label, icon }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
      <span
        style={{
          fontSize: 13,
          color: COLORS.textMuted,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          fontWeight: 600,
          fontFamily: "monospace",
        }}
      >
        {icon && <span style={{ marginRight: 6 }}>{icon}</span>}
        {label}
      </span>
      <div style={{ flex: 1, height: 1, background: COLORS.border, marginLeft: 8 }} />
    </div>
  );
}

export function MetricBox({ label, value, color }) {
  return (
    <div
      style={{
        background: COLORS.surfaceHigh,
        border: `1px solid ${COLORS.borderHigh}`,
        borderRadius: 6,
        padding: "12px 16px",
        textAlign: "center",
        flex: 1,
      }}
    >
      <div
        style={{
          fontSize: 22,
          fontWeight: 700,
          fontFamily: "monospace",
          color: color || COLORS.text,
          marginBottom: 4,
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontSize: 11,
          color: COLORS.textMuted,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        {label}
      </div>
    </div>
  );
}

export function Spinner() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        padding: "40px 0",
      }}
    >
      <div
        style={{
          width: 40,
          height: 40,
          border: `3px solid ${COLORS.border}`,
          borderTop: `3px solid ${COLORS.accent}`,
          borderRadius: "50%",
          animation: "spin 0.8s linear infinite",
        }}
      />
      <div
        style={{
          color: COLORS.textMuted,
          fontSize: 13,
          letterSpacing: "0.1em",
          fontFamily: "monospace",
        }}
      >
        PROCESSING AUDIO STREAM...
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export function Timeline({ steps, isBlocked }) {
  const lastColor = isBlocked ? COLORS.redBright : COLORS.greenBright;
  return (
    <div style={{ paddingLeft: 4 }}>
      {steps.map((step, i) => {
        const isLast = i === steps.length - 1;
        return (
          <div
            key={i}
            style={{
              display: "flex",
              gap: 14,
              marginBottom: isLast ? 0 : 8,
              alignItems: "flex-start",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                paddingTop: 3,
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  flexShrink: 0,
                  background: isLast ? lastColor : COLORS.accent,
                  boxShadow: isLast
                    ? `0 0 8px ${isBlocked ? COLORS.red : COLORS.green}`
                    : "none",
                }}
              />
              {!isLast && (
                <div
                  style={{
                    width: 1,
                    height: 18,
                    background: COLORS.borderHigh,
                    marginTop: 3,
                  }}
                />
              )}
            </div>
            <div
              style={{
                fontSize: 13,
                fontFamily: "monospace",
                color: isLast
                  ? isBlocked
                    ? COLORS.redBright
                    : COLORS.greenBright
                  : COLORS.text,
                paddingBottom: 2,
              }}
            >
              {step}
            </div>
          </div>
        );
      })}
    </div>
  );
}