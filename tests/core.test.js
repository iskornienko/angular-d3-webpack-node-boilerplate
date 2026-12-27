import assert from "node:assert/strict";
import { analyze } from "../src/core.js";
import sample from "../examples/input.json" with { type: "json" };
assert.throws(() => analyze(null));
assert.deepEqual(analyze(sample), analyze(structuredClone(sample)));
assert.equal(analyze([4, 4]).points[0][1], 120);
assert.throws(() => analyze([1, NaN]));
