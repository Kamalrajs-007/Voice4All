import { COLORS } from "../Constants";
import { Card, SectionLabel, MetricBox } from "./shared";

export default function TranscriptCard({ result }) {
  if (!result) return null;

  const disfluencyColor =
    parseFloat(result.disfluencyRate) > 8 ? COLORS.redBright : COLORS.greenBright;
  const contentYieldColor =
    parseFloat(result.contentYield) < 50 ? COLORS.redBright : COLORS.greenBright;

  return (
    <div
      className="fade-in"
      style={{ animationDelay: "0s" }}
    >
      <Card>
        <SectionLabel label="AI Transcript" icon="🧠" />

        {/* Transcript Text */}
        <div
          style={{
            background: COLORS.surfaceHigh,
            border: `1px solid ${COLORS.borderHigh}`,
            borderRadius: 6,
            padding: "16px 18px",
            marginBottom: 16,
            fontSize: 14,
            lineHeight: 1.7,
            color: COLORS.text,
            fontFamily: "'IBM Plex Sans', sans-serif",
          }}
        >
          "{result.transcript}"
        </div>

        {/* Metrics Row */}
        <div style={{ display: "flex", gap: 12 }}>
          <MetricBox label="Duration" value={result.duration} />
          <MetricBox label="Word Count" value={result.wordCount} />
          <MetricBox
            label="Content Yield"
            value={result.contentYield}
            color={contentYieldColor}
          />
          <MetricBox
            label="Disfluency Rate"
            value={result.disfluencyRate}
            color={disfluencyColor}
          />
        </div>
      </Card>
    </div>
  );
}