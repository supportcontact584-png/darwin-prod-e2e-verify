import Anthropic from "@anthropic-ai/sdk";

// Intentionally uses retired Anthropic model `claude-instant-1.2`
// (retired 2024-11-06; replacement: `claude-haiku-4-5-20251001`)
export const CLASSIFIER_MODEL = "claude-instant-1.2";

export function buildClassifyRequest(text) {
  return {
    model: CLASSIFIER_MODEL,
    max_tokens: 128,
    messages: [{ role: "user", content: `Classify ticket: ${text}` }],
  };
}

export async function classifyTicket(text, { apiKey = process.env.ANTHROPIC_API_KEY, client } = {}) {
  const sdk = client ?? new Anthropic({ apiKey: apiKey || "test-key" });
  const payload = buildClassifyRequest(text);
  return sdk.messages.create(payload);
}
