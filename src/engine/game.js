import readline from "node:readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function askQuestion(query) {
  return new Promise(resolve => rl.question(query, answer => resolve(answer)));
}

export function initialState(m = 3) {
  return Array.from({ length: m }, () => Array(m).fill(null));
}

export function currentPlayer(board) {
  let x = 0, o = 0;
  for (let row of board)
    for (let cell of row)
      if (cell === "X") x++;
      else if (cell === "O") o++;
  return x === o ? "X" : "O";
}

export function actions(board) {
  let moves = [];
  for (let i = 0; i < board.length; i++)
    for (let j = 0; j < board.length; j++)
      if (!board[i][j]) moves.push([i, j]);
  return moves;
}

export function result(board, move) {
  const [r, c] = move;
  let newBoard = board.map(row => row.slice());
  newBoard[r][c] = currentPlayer(board);
  return newBoard;
}

export function winner(board) {
  const size = board.length;
  for (let i = 0; i < size; i++) {
    if (board[i][0] && board[i].every(cell => cell === board[i][0])) return board[i][0];
    if (board.map(row => row[i]).every(cell => cell && cell === board[0][i])) return board[0][i];
  }
  if (board[0][0] && board.every((row, idx) => row[idx] === board[0][0])) return board[0][0];
  if (board[0][size-1] && board.every((row, idx) => row[size-1-idx] === board[0][size-1])) return board[0][size-1];
  return null;
}

export function isTerminal(board) {
  return winner(board) !== null || actions(board).length === 0;
}

export function utility(board) {
  const win = winner(board);
  if (win === "X") return 1;
  if (win === "O") return -1;
  return 0;
}

// --- Konsola taxta çap ---
function printBoard(board) {
  console.clear();
  for (let row of board) {
    console.log(row.map(cell => cell || " ").join(" | "));
  }
}
async function userMove(board) {
  let moveValid = false;
  let move;
  while (!moveValid) {
    const input = await askQuestion("Enter your move (row,col) 0-indexed: ");
    move = input.split(",").map(Number);
    const possibleMoves = actions(board).map(m => m.toString());
    if (possibleMoves.includes(move.toString())) moveValid = true;
    else console.log("Invalid move, try again.");
  }
  return move;
}

let nodesExpanded = 0;
const MAX_DEPTH = 4;

function minimax(board, maximizing=true, depth=0) {
  nodesExpanded++;
  if (isTerminal(board) || depth >= MAX_DEPTH) return utility(board);

  const possible = actions(board);
  if (maximizing) {
    let maxEval = -Infinity;
    for (let move of possible) {
      const evalScore = minimax(result(board, move), false, depth + 1);
      maxEval = Math.max(maxEval, evalScore);
    }
    return maxEval;
  } else {
    let minEval = Infinity;
    for (let move of possible) {
      const evalScore = minimax(result(board, move), true, depth + 1);
      minEval = Math.min(minEval, evalScore);
    }
    return minEval;
  }
}

function bestMove(board) {
  let best = null;
  let bestValue = -Infinity;
  nodesExpanded = 0;
  const startTime = Date.now();

  for (let move of actions(board)) {
    const value = minimax(result(board, move), false, 0);
    if (value > bestValue) {
      bestValue = value;
      best = move;
    }
  }

  const endTime = Date.now();
  console.log(`AI move computed in ${endTime - startTime} ms, nodes expanded: ${nodesExpanded}`);
  return best;
}

async function playGame() {
  let size = await askQuestion("Choose board size (3 or 4): ");
  size = parseInt(size) === 4 ? 4 : 3; // default 3x3
  let board = initialState(size);

  while (!isTerminal(board)) {
    printBoard(board);

    if (currentPlayer(board) === "X") {
      const move = await userMove(board);
      board = result(board, move);
    } else {
      const move = bestMove(board);
      board = result(board, move);
      console.log(`AI moves: ${move}`);
    }
  }

  printBoard(board);
  const win = winner(board);
  if (win === "X") console.log("You won!");
  else if (win === "O") console.log("AI won!");
  else console.log("It's a draw!");

  rl.close();
}

playGame();
