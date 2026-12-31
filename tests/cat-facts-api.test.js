import test from "node:test";
import assert from "node:assert/strict";

import { fetchCatFact } from "../src/services/cat-facts-api.js";

test("returns a fact from a successful public API response", async () => {
  const fact = await fetchCatFact({
    timeoutMs: 100,
    fetchImpl: async () => ({
      ok: true,
      status: 200,
      json: async () => ({ fact: "Cats purr.", length: 10 }),
    }),
  });

  assert.equal(fact, "Cats purr.");
});

test("throws for an unsuccessful HTTP status", async () => {
  await assert.rejects(
    fetchCatFact({
      fetchImpl: async () => ({ ok: false, status: 503, json: async () => ({}) }),
    }),
    /HTTP 503/,
  );
});

test("throws for invalid JSON", async () => {
  await assert.rejects(
    fetchCatFact({
      fetchImpl: async () => ({
        ok: true,
        status: 200,
        json: async () => {
          throw new SyntaxError("Unexpected token");
        },
      }),
    }),
    /invalid JSON/,
  );
});

test("throws when the fact property is missing or empty", async () => {
  await assert.rejects(
    fetchCatFact({
      fetchImpl: async () => ({
        ok: true,
        status: 200,
        json: async () => ({ fact: "   " }),
      }),
    }),
    /did not contain a valid fact/,
  );
});
