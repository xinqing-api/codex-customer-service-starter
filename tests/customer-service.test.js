import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { classify } from "../src/engine.js";

const knowledge = JSON.parse(await readFile(new URL("../knowledge-base/sample-faq.json", import.meta.url)));

test("answers from the knowledge base", () => {
  const result = classify("多久能发货？", knowledge);
  assert.equal(result.type, "answer");
  assert.equal(result.source, "物流政策 / 发货时效");
});

test("hands high-risk requests to a human", () => {
  const result = classify("我要退款并投诉", knowledge);
  assert.equal(result.type, "handoff");
});

test("does not invent an unknown answer", () => {
  const result = classify("月球能配送吗？", knowledge);
  assert.equal(result.type, "clarify");
  assert.match(result.source, /未找到/);
});
