export function formatCatFactMessage(fact) {
  return `🐱 Daily Cat Fact\n\nDid you know?\n\n${fact}\n\n🤖 Delivered by Personal Automation Bot.`;
}

export async function sendSlackMessage({
  webhookUrl,
  text,
  fetchImpl = globalThis.fetch,
  timeoutMs = 10_000,
}) {
  if (!webhookUrl) {
    throw new Error("Missing SLACK_WEBHOOK_URL configuration.");
  }
  if (!text || text.trim().length === 0) {
    throw new Error("Cannot send an empty Slack message.");
  }
  if (typeof fetchImpl !== "function") {
    throw new Error("Slack delivery is unavailable: fetch is not supported.");
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    let response;
    try {
      response = await fetchImpl(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
        signal: controller.signal,
      });
    } catch (error) {
      if (error?.name === "AbortError") {
        throw new Error("Slack webhook request timed out.");
      }
      throw new Error("Could not reach the Slack webhook.");
    }

    if (!response.ok) {
      throw new Error(`Slack webhook returned HTTP ${response.status}.`);
    }
  } finally {
    clearTimeout(timeout);
  }
}
