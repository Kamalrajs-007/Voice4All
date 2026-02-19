import { useState, useRef } from "react";
import { COLORS } from "../Constants";
import { Card, SectionLabel } from "./shared";

export default function UploadCard({ onSubmit, processing }) {
  const [file, setFile] = useState(null);
  const [mode, setMode] = useState(null); // "fluent" | "dysfluent"
  const fileRef = useRef();

  const handleModeSelect = (selectedMode) => {
    setMode(selectedMode);
    setFile({ name: selectedMode === "fluent" ? "fluent_interview.wav" : "dysfluent_interview.wav" });
  };

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setFile(e.target.files[0]);
      setMode(null);
    }
  };

  return (
    <Card>
      <SectionLabel label="Audio Input" icon="🎤" />

      {/* Demo Sample Buttons */}
      <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
        <button
          onClick={() => handleModeSelect("fluent")}
          style={{
            flex: 1,
            padding: "10px 0",
            borderRadius: 6,
            border: `1px solid ${mode === "fluent" ? COLORS.green : COLORS.border}`,
            background: mode === "fluent" ? COLORS.greenGlow : COLORS.surfaceHigh,
            color: mode === "fluent" ? COLORS.greenBright : COLORS.textMuted,
            cursor: "pointer",
            fontSize: 13,
            fontFamily: "monospace",
            fontWeight: 600,
            letterSpacing: "0.06em",
            transition: "all 0.2s",
          }}
        >
          ✓ FLUENT SAMPLE
        </button>
        <button
          onClick={() => handleModeSelect("dysfluent")}
          style={{
            flex: 1,
            padding: "10px 0",
            borderRadius: 6,
            border: `1px solid ${mode === "dysfluent" ? COLORS.red : COLORS.border}`,
            background: mode === "dysfluent" ? COLORS.redGlow : COLORS.surfaceHigh,
            color: mode === "dysfluent" ? COLORS.redBright : COLORS.textMuted,
            cursor: "pointer",
            fontSize: 13,
            fontFamily: "monospace",
            fontWeight: 600,
            letterSpacing: "0.06em",
            transition: "all 0.2s",
          }}
        >
          ⚠ DYSFLUENT SAMPLE
        </button>
      </div>

      {/* File Upload Drop Zone */}
      <div
        onClick={() => fileRef.current.click()}
        style={{
          flex: 1,
          border: `1px dashed ${COLORS.borderHigh}`,
          borderRadius: 6,
          padding: "14px 18px",
          cursor: "pointer",
          background: COLORS.surfaceHigh,
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 20,
        }}
      >
        <span style={{ fontSize: 18 }}>📁</span>
        <span
          style={{
            fontSize: 13,
            fontFamily: "monospace",
            color: file ? COLORS.text : COLORS.textMuted,
          }}
        >
          {file ? file.name : "Or upload your own .wav / .mp3 file"}
        </span>
        <input
          ref={fileRef}
          type="file"
          accept="audio/*"
          style={{ display: "none" }}
          onChange={handleFileChange}
        />
      </div>

      {/* Submit */}
      <button
        disabled={!file || processing}
        onClick={() => onSubmit(mode)}
        style={{
          width: "100%",
          padding: "13px 0",
          borderRadius: 6,
          background: !file || processing ? COLORS.surfaceHigh : COLORS.accent,
          border: `1px solid ${!file || processing ? COLORS.border : COLORS.accent}`,
          color: !file || processing ? COLORS.textMuted : "#fff",
          cursor: !file || processing ? "not-allowed" : "pointer",
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: "0.1em",
          fontFamily: "monospace",
          transition: "all 0.2s",
        }}
      >
        {processing ? "ANALYZING..." : "SUBMIT FOR INTERPRETATION ANALYSIS"}
      </button>
    </Card>
  );
}