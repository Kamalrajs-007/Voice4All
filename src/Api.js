import { FLUENT_RESULT, DYSFLUENT_RESULT, generateIFRId } from "./Constants";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

/**
 * Submit audio file for interpretation analysis.
 *
 * In production, this sends a real FormData request to your backend.
 * In demo mode (when no file or mode is "fluent"/"dysfluent"), it returns
 * mock data so you can present without a live server.
 *
 * @param {File|null} file       - The audio File object (from <input type="file">)
 * @param {"fluent"|"dysfluent"|null} mode - Demo mode shortcut
 * @returns {Promise<Object>}    - Parsed result object
 */
export async function submitAudio(file, mode) {
  // ── Demo / mock mode ──────────────────────────────────────────────────────
  if (mode === "fluent") {
    return simulateDelay(FLUENT_RESULT);
  }

  if (mode === "dysfluent") {
    return simulateDelay({
      ...DYSFLUENT_RESULT,
      ifrId: generateIFRId(),
    });
  }

  // ── Real API call ─────────────────────────────────────────────────────────
  if (!file) throw new Error("No file provided and no demo mode selected.");

  const formData = new FormData();
  formData.append("audio", file);

  const response = await fetch(`${API_BASE_URL}/api/analyze`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(
      `API Error ${response.status}: ${errorBody || response.statusText}`
    );
  }

  const data = await response.json();
  return normalizeResponse(data);
}

/**
 * Resolve an existing IFR (Interpretation Failure Report).
 *
 * @param {string} ifrId - The IFR identifier to resolve
 * @returns {Promise<{ success: boolean, ifrId: string }>}
 */
export async function resolveIFR(ifrId) {
  // In production, send a PATCH/POST to your backend
  // return fetch(`${API_BASE_URL}/api/ifr/${ifrId}/resolve`, { method: "PATCH" }).then(r => r.json());

  // Demo: simulate network delay
  return simulateDelay({ success: true, ifrId });
}

// ── Helpers ────────────────────────────────────────────────────────────────

function simulateDelay(data, ms = 0) {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms));
}

/**
 * Normalize backend response shape to the format components expect.
 * Adjust field mappings to match your actual backend API contract.
 */
function normalizeResponse(raw) {
  return {
    transcript: raw.transcript ?? "",
    duration: raw.duration ?? "0:00",
    wordCount: raw.word_count ?? raw.wordCount ?? 0,
    disfluencyRate: raw.disfluency_rate ?? raw.disfluencyRate ?? "0%",
    contentYield: raw.content_yield ?? raw.contentYield ?? "0%",
    interpretationScore: raw.interpretation_score ?? raw.interpretationScore ?? 0,
    failed: raw.failed ?? false,
    failureReason: raw.failure_reason ?? raw.failureReason ?? null,
    failureExplanation: raw.failure_explanation ?? raw.failureExplanation ?? null,
    ifrId: raw.ifr_id ?? raw.ifrId ?? null,
    decision: raw.decision ?? "ALLOWED",
    timeline: raw.timeline ?? [],
  };
}