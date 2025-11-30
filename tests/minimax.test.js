import { initialState } from "../src/engine/game.js";
import { minimax } from "../src/search/minimax.js";
import { minimaxAB } from "../src/search/alphaBeta.js";

console.log("Running minimax.test.js ...");

const board = initialState(3);

const mm = minimax(board, 3);
const ab = minimaxAB(board, 3);

if (JSON.stringify(mm) !== JSON.stringify(ab)) {
  console.error(" Minimax and AlphaBeta mismatch:", mm, ab);
} else {
  console.log("✔ Minimax and AlphaBeta match on 3x3");
  console.log("   Move:", mm);
}

console.log("minimax.test.js completed.\n");
