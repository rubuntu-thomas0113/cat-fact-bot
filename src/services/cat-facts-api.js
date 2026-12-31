const CAT_FACT_URL = "https://catfact.ninja/fact";
const DEFAULT_TIMEOUT_MS = 10_000;

export async function fetchCatFact({
  fetchImpl = globalThis.fetch,
  timeoutMs = DEFAULT_TIMEOUT_MS,
} = {}) {
  if (typeof fetchImpl !== "function") {
    throw new Error("Cat fact API is unavailable: fetch is not supported.");
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    let response;
    try {
      response = await fetchImpl(CAT_FACT_URL, {
        method: "GET",
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });
    } catch (error) {
      if (error?.name === "AbortError") {
        throw new Error("Cat fact API request timed out.");
      }
      throw new Error("Could not reach the cat fact API.");
    }

    if (!response.ok) {
      throw new Error(`Cat fact API returned HTTP ${response.status}.`);
    }

    let payload;
    try {
      payload = await response.json();
    } catch {
      throw new Error("Cat fact API returned invalid JSON.");
    }

    if (
      !payload ||
      typeof payload.fact !== "string" ||
      payload.fact.trim().length === 0
    ) {
      throw new Error("Cat fact API response did not contain a valid fact.");
    }

    return payload.fact.trim();
  } finally {
    clearTimeout(timeout);
  }
}
