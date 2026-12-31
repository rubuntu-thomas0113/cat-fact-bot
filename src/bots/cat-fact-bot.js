import { fetchCatFact } from "../services/cat-facts-api.js";
import { formatCatFactMessage, sendSlackMessage } from "../services/slack.js";

export async function runCatFactBot({
  webhookUrl = process.env.SLACK_WEBHOOK_URL,
  fetchImpl = globalThis.fetch,
} = {}) {
  if (!webhookUrl) {
    throw new Error("Missing SLACK_WEBHOOK_URL configuration.");
  }

  const fact = await fetchCatFact({ fetchImpl });
  const text = formatCatFactMessage(fact);
  await sendSlackMessage({ webhookUrl, text, fetchImpl });
  return fact;
}
