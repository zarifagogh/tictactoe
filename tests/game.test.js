import { initialState, actions, result, utility } from "../src/engine/game.js";
import { winner } from "../src/engine/winCheck.js";

console.log("Running game.test.js ...");

// --- Test 1: initial board ---
const board3 = initialState(3);
if (board3.length !== 3) console.error(" initialState(3) wrong size");
else console.log("✔ initialState correct size");

// --- Test 2: actions on empty board ---
const moves = actions(board3);
if (moves.length !== 9) console.error(" actions() should return 9 empty cells");
else console.log("✔ actions on empty board OK");

// --- Test 3: winner horizontal ---
const b1 = [
  ["X", "X", "X"],
  [null, null, null],
  [null, null, null],
];
if (winner(b1, 3) !== "X") console.error(" winner horizontal fail");
else console.log("✔ winner horizontal OK");

// --- Test 4: result() places correctly ---
const b2 = initialState(3);
const b3 = result(b2, [1, 1]);
if (b3[1][1] !== "X") console.error(" result() incorrect placement");
else console.log("✔ result placement OK");

// --- Test 5: utility ---
const winBoard = [
  ["X", "X", "X"],
  [null, null, null],
  [null, null, null],
];
if (utility(winBoard, 3) !== 1) console.error(" utility should be 1 for X win");
else console.log("✔ utility OK");

console.log("game.test.js completed.\n");
