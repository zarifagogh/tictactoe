import { initialState, currentPlayer, actions, result, winner } from './game.js';

let board = initialState(3);
const boardEl = document.getElementById("board");

function renderBoard() {
  boardEl.innerHTML = "";
  board.forEach((row, r) => {
    const rowEl = document.createElement("div");
    row.forEach((cell, c) => {
      const cellEl = document.createElement("button");
      cellEl.textContent = cell || "";
      cellEl.onclick = () => playerMove(r, c);
      rowEl.appendChild(cellEl);
    });
    boardEl.appendChild(rowEl);
  });
}

function playerMove(r, c) {
  if (board[r][c] || winner(board)) return; 
  board = result(board, [r, c]);          
  renderBoard();


  if (!winner(board)) {
    const possible = actions(board);
    const [aiR, aiC] = possible[Math.floor(Math.random() * possible.length)];
    board = result(board, [aiR, aiC]);
    renderBoard();
  }

  const win = winner(board);
  if (win) alert(`${win} won!`);
  else if (actions(board).length === 0) alert("It's a draw!");
}

renderBoard();
