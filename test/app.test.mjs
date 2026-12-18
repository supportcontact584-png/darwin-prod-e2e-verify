import test from "node:test";
import assert from "node:assert/strict";
import { buildClassifyRequest, classifyTicket } from "../src/classify.mjs";
import { handleStripeWebhook } from "../src/billing.mjs";
import { parseDurationMs, runEcho } from "../src/utils.mjs";

test("classifyTicket builds a valid Anthropic messages request and delegates to client", async () => {
  const req = buildClassifyRequest("billing question");
  assert.equal(typeof req.model, "string");
  assert.ok(req.model.startsWith("claude-"));
  assert.equal(req.max_tokens, 128);
  assert.equal(req.messages[0].role, "user");

  const seen = [];
  const fakeClient = {
    messages: {
      async create(payload) {
        seen.push(payload);
        return { id: "msg_test_1", content: [{ type: "text", text: "billing" }] };
      },
    },
  };
  const out = await classifyTicket("invoice issue", { client: fakeClient });
  assert.equal(out.id, "msg_test_1");
  assert.equal(seen.length, 1);
  assert.ok(seen[0].model.startsWith("claude-"));
});

test("handleStripeWebhook handles payout and transfer events", () => {
  const paid = handleStripeWebhook({ type: "payout.paid", data: { object: { id: "po_123" } } });
  assert.deepEqual(paid, { handled: true, action: "mark_paid", payoutId: "po_123" });

  const ignored = handleStripeWebhook({ type: "customer.created" });
  assert.equal(ignored.handled, false);
});

test("parseDurationMs parses human durations via ms", () => {
  assert.equal(parseDurationMs("5m"), 300000);
  assert.equal(parseDurationMs("2s"), 2000);
});

test("runEcho runs child process via cross-spawn", () => {
  assert.equal(runEcho("darwin-ok"), "darwin-ok");
});
