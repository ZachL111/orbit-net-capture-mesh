import * as assert from "node:assert/strict";
import { domainReviewLane, domainReviewScore } from "../src/domainReview";

const item = { signal: 77, slack: 24, drag: 30, confidence: 66 };
assert.equal(domainReviewScore(item), 154);
assert.equal(domainReviewLane(item), "ship");
