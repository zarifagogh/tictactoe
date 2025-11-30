import { actions, result, isTerminal, utility, currentPlayer } from "../engine/game.js";

export function minimaxAB(board, k) {

  function ab(state, alpha, beta) {
    if (isTerminal(state, k))
      return utility(state, k);

    let turn = currentPlayer(state);

    if (turn === "X") {
      let v = -Infinity;
      for (let a of actions(state)) {
        v = Math.max(v, ab(result(state, a), alpha, beta));
        alpha = Math.max(alpha, v);
        if (beta <= alpha) break;
      }
      return v;
    } 
    else {
      let v = Infinity;
      for (let a of actions(state)) {
        v = Math.min(v, ab(result(state, a), alpha, beta));
        beta = Math.min(beta, v);
        if (beta <= alpha) break;
      }
      return v;
    }
  }

  const turn = currentPlayer(board);
  let bestMove = null;
  let bestVal = turn === "X" ? -Infinity : Infinity;

  for (let m of actions(board)) {
    let v = ab(result(board, m), -Infinity, Infinity);

    if (
      (turn === "X" && v > bestVal) ||
      (turn === "O" && v < bestVal)
    ) {
      bestVal = v;
      bestMove = m;
    }
  }

  return bestMove;
}
