import { actions, result, isTerminal, currentPlayer } from "../engine/game.js";
import { evaluate } from "../ai/heuristics.js";
import { orderMoves } from "../ai/ordering.js";

export function depthSearch(board, k, depth) {

  function dfs(state, d, alpha, beta) {
    if (d===0 || isTerminal(state,k))
      return evaluate(state,k);

    let turn = currentPlayer(state);
    let moves = orderMoves(state, actions(state));

    if (turn==="X") {
      let v=-Infinity;
      for (let m of moves) {
        v = Math.max(v, dfs(result(state,m), d-1, alpha, beta));
        alpha = Math.max(alpha,v);
        if (beta<=alpha) break;
      }
      return v;
    } else {
      let v=Infinity;
      for (let m of moves) {
        v = Math.min(v, dfs(result(state,m), d-1, alpha, beta));
        beta = Math.min(beta,v);
        if (beta<=alpha) break;
      }
      return v;
    }
  }

  const turn = currentPlayer(board);
  let bestMove = null;
  let bestVal = turn==="X"? -Infinity : Infinity;

  for (let m of orderMoves(board, actions(board))) {
    let v = dfs(result(board,m), depth-1, -Infinity, Infinity);

    if (
      (turn==="X" && v>bestVal) ||
      (turn==="O" && v<bestVal)
    ){
      bestVal = v;
      bestMove = m;
    }
  }

  return bestMove;
}
