import { depthSearch } from "../src/search/depthSearch.js";
import { result } from "../src/engine/game.js";

console.log("Running search.test.js ...");

// --- Test 1: AI should take immediate win ---
let winPos = [
  ["X", "X", null],
  ["O", null, null],
  [null, null, "O"],
];
let m1 = depthSearch(winPos, 3, 4);

if (JSON.stringify(m1) !== JSON.stringify([0, 2])) {
  console.error(" AI did not take immediate win. Got:", m1);
} else {
  console.log("✔ AI immediate win OK");
}

// --- Test 2: AI should block immediate loss ---
let blockPos = [
  ["O", "O", null],
  ["X", null, null],
  [null, null, "X"],
];
let m2 = depthSearch(blockPos, 3, 4);

if (JSON.stringify(m2) !== JSON.stringify([0, 2])) {
  console.error(" AI did not block opponent. Got:", m2);
} else {
  console.log("✔ AI immediate block OK");
}

// --- Test 3: depthSearch runs without crash ---
const empty = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

try {
  const mv = depthSearch(empty, 3, 4);
  console.log("✔ depthSearch running OK, move:", mv);
} catch (e) {
  console.error(" depthSearch crashed", e);
}

console.log("search.test.js completed.\n");
