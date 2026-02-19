export const COLORS = {
  bg: "#0b0e14",
  surface: "#111620",
  surfaceHigh: "#161c2a",
  border: "#1e2a3d",
  borderHigh: "#2a3a54",
  text: "#d4dce8",
  textMuted: "#5a6a82",
  textDim: "#3a4a5e",
  accent: "#2563eb",
  accentGlow: "rgba(37,99,235,0.18)",
  red: "#dc2626",
  redGlow: "rgba(220,38,38,0.15)",
  redBright: "#ef4444",
  green: "#16a34a",
  greenGlow: "rgba(22,163,74,0.15)",
  greenBright: "#22c55e",
  amber: "#d97706",
  amberGlow: "rgba(217,119,6,0.12)",
};

export const FLUENT_RESULT = {
  transcript:
    "I have five years of experience in machine learning, specifically working with large language models and production inference pipelines. My most recent project involved optimizing transformer architectures for low-latency deployment.",
  duration: "0:42",
  wordCount: 38,
  disfluencyRate: "3.2%",
  contentYield: "91.4%",
  interpretationScore: 94,
  failed: false,
  decision: "ALLOWED",
  timeline: [
    "Audio Submitted",
    "ASR Completed",
    "Disfluency Analysis",
    "Content Yield Assessment",
    "Interpretation Reliability: HIGH",
    "Decision: ALLOWED",
  ],
};

export const DYSFLUENT_RESULT = {
  transcript:
    "I uh... I have um, five years, well not exactly five but like uh four and a half years of uh... experience in, in machine learning and um... yeah, working with, uh, large language models I guess.",
  duration: "0:48",
  wordCount: 41,
  disfluencyRate: "29.3%",
  contentYield: "43.1%",
  interpretationScore: 31,
  failed: true,
  failureReason: "Excessive Disfluency & Low Content Yield",
  failureExplanation:
    "Speech contains a disfluency rate of 29.3%, exceeding the institutional threshold of 8.0%. Content yield falls below minimum interpretable reliability standards. The AI system cannot produce a reliable interpretation sufficient to support an institutional decision.",
  decision: "BLOCKED",
  timeline: [
    "Audio Submitted",
    "ASR Completed",
    "Disfluency Analysis",
    "Interpretation Risk Detected",
    "Content Yield: INSUFFICIENT",
    "Institutional Pause Triggered",
    "IFR Logged → Human Review Required",
  ],
};

export function generateIFRId() {
  return (
    "IFR-" +
    Date.now().toString(36).toUpperCase() +
    "-" +
    Math.floor(Math.random() * 9000 + 1000)
  );
}