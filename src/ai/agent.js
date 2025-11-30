import { minimax } from "../search/minimax.js";
import { minimaxAB } from "../search/alphaBeta.js";
import { depthSearch } from "../search/depthSearch.js";

export function chooseMove(board, k) {
  const m = board.length;

  if (m === 3)
    return minimaxAB(board, k);

  return depthSearch(board, k, 4);
}
