export function winner(board, k) {
    const m = board.length;
    const directions = [
      [1,0],[0,1],[1,1],[1,-1]
    ];
  
    for (let r = 0; r < m; r++) {
      for (let c = 0; c < m; c++) {
        let p = board[r][c];
        if (!p) continue;
  
        for (let [dr, dc] of directions) {
          let count = 1;
          let nr = r + dr;
          let nc = c + dc;
  
          while (
            nr >= 0 && nr < m &&
            nc >= 0 && nc < m &&
            board[nr][nc] === p
          ) {
            count++;
            if (count === k) return p;
            nr += dr;
            nc += dc;
          }
        }
      }
    }
    return null;
  }
  