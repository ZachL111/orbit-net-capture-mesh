function equal<T>(actual: T, expected: T): void {
  if (actual !== expected) {
    throw new Error(`expected ${expected}, got ${actual}`);
  }
}

import { domainReviewLane, domainReviewScore } from "../src/domainReview";

const item = { signal: 77, slack: 24, drag: 30, confidence: 66 };
equal(domainReviewScore(item), 154);
equal(domainReviewLane(item), "ship");
