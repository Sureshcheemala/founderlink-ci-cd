import test from "node:test";
import assert from "node:assert/strict";
import { requireList } from "../src/services/responseValidation.js";

test("accepts JSON arrays, including an empty list", () => {
  for (const data of [[], [{ id: 1 }]]) {
    const response = { data };
    assert.equal(requireList(response), response);
  }
});

test("rejects HTML, null and paginated objects for list endpoints", () => {
  for (const response of [null, { data: null }, { data: "<html></html>" }, { data: { content: [] } }]) {
    assert.throws(() => requireList(response), /Expected a JSON array/);
  }
});
