import { actions, result, isTerminal, utility, currentPlayer } from "../engine/game.js";

export function minimax(board, k) {
  const player = currentPlayer(board);

  function value(state) {
    if (isTerminal(state, k))
      return utility(state, k);

    let turn = currentPlayer(state);
    let vals = [];

    for (let a of actions(state)) {
      vals.push(value(result(state, a)));
    }

    return turn === "X"
      ? Math.max(...vals)
      : Math.min(...vals);
  }

  let bestMove = null;
  let bestVal = player === "X" ? -Infinity : Infinity;

  for (let move of actions(board)) {
    let v = value(result(board, move));

    if (
      (player === "X" && v > bestVal) ||
      (player === "O" && v < bestVal)
    ) {
      bestVal = v;
      bestMove = move;
    }
  }

  return bestMove;
}
