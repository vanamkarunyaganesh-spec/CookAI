import axios from "axios";

const MODEL = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";

/**
 * Calls Groq (OpenAI-compatible chat completions) and returns raw text.
 */
export async function askAI(prompt, { maxTokens = 1500, system, jsonMode = false } = {}) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    const err = new Error("GROQ_API_KEY is not set on the server.");
    err.code = "NO_API_KEY";
    throw err;
  }

  const messages = [];
  if (system) messages.push({ role: "system", content: system });
  messages.push({ role: "user", content: prompt });

  const body = {
    model: MODEL,
    max_tokens: maxTokens,
    messages,
  };
  if (jsonMode) body.response_format = { type: "json_object" };

  const { data } = await axios.post("https://api.groq.com/openai/v1/chat/completions", body, {
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${apiKey}`,
    },
    timeout: 30000,
  });

  return data.choices?.[0]?.message?.content?.trim() || "";
}

/**
 * Calls Groq expecting a JSON object/array back, and parses it safely.
 * Uses Groq's native JSON mode, plus a fallback cleanup in case of stray text.
 * NOTE: Groq's JSON mode requires the word "JSON" to appear somewhere in the
 * prompt/system message — the system instruction below guarantees that.
 */
export async function askAIForJSON(prompt, opts = {}) {
  const system =
    (opts.system ? opts.system + "\n\n" : "") +
    "Respond with ONLY valid JSON. No markdown code fences, no preamble, no explanation outside the JSON.";

  const raw = await askAI(prompt, { ...opts, system, jsonMode: true });
  const cleaned = raw.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/```\s*$/i, "").trim();

  try {
    return JSON.parse(cleaned);
  } catch (e) {
    const match = cleaned.match(/(\[[\s\S]*\]|\{[\s\S]*\})/);
    if (match) {
      try {
        return JSON.parse(match[0]);
      } catch (e2) {
        /* fall through */
      }
    }
    const err = new Error("The AI returned content that couldn't be parsed as JSON.");
    err.code = "BAD_JSON";
    err.raw = raw;
    throw err;
  }
}
