import test from "node:test";
import assert from "node:assert/strict";

import { formatCatFactMessage, sendSlackMessage } from "../src/services/slack.js";

test("formats a readable Slack message", () => {
  const text = formatCatFactMessage("Cats purr.");
  assert.match(text, /Daily Cat Fact/);
  assert.match(text, /Cats purr\./);
});

test("sends JSON to Slack and accepts a successful response", async () => {
  let request;
  await sendSlackMessage({
    webhookUrl: "https://hooks.slack.test/example",
    text: "Daily fact",
    fetchImpl: async (url, options) => {
      request = { url, options };
      return { ok: true, status: 200 };
    },
  });

  assert.equal(request.options.method, "POST");
  assert.equal(request.options.headers["Content-Type"], "application/json");
  assert.deepEqual(JSON.parse(request.options.body), { text: "Daily fact" });
});

test("throws for an unsuccessful Slack status", async () => {
  await assert.rejects(
    sendSlackMessage({
      webhookUrl: "https://hooks.slack.test/example",
      text: "Daily fact",
      fetchImpl: async () => ({ ok: false, status: 500 }),
    }),
    /HTTP 500/,
  );
});

test("throws when Slack webhook configuration is missing", async () => {
  await assert.rejects(
    sendSlackMessage({
      webhookUrl: undefined,
      text: "Daily fact",
      fetchImpl: async () => ({ ok: true, status: 200 }),
    }),
    /Missing SLACK_WEBHOOK_URL/,
  );
});
