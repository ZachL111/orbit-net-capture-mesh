function equal<T>(actual: T, expected: T): void {
  if (actual !== expected) {
    throw new Error(`expected ${expected}, got ${actual}`);
  }
}

import { classify, score, Signal } from "../src/policy";

type FixtureCase = Signal & { name: string; score: number; decision: "accept" | "review" };

const cases: FixtureCase[] = [
  {
    "name": "case_1",
    "demand": 57,
    "capacity": 98,
    "latency": 20,
    "risk": 14,
    "weight": 10,
    "score": 102,
    "decision": "review"
  },
  {
    "name": "case_2",
    "demand": 75,
    "capacity": 70,
    "latency": 10,
    "risk": 7,
    "weight": 10,
    "score": 185,
    "decision": "accept"
  },
  {
    "name": "case_3",
    "demand": 79,
    "capacity": 95,
    "latency": 9,
    "risk": 21,
    "weight": 13,
    "score": 164,
    "decision": "accept"
  }
];

for (const item of cases) {
  equal(score(item), item.score);
  equal(classify(item), item.decision);
}
