export function evaluate(board, k) {
    let score = 0;
    const m = board.length;
  
    const lines = [];
  
  
    for (let i = 0; i < m; i++) {
      lines.push(board[i]);
      lines.push(board.map(r => r[i]));
    }
  
    for (let r = 0; r <= m - k; r++) {
      for (let c = 0; c <= m - k; c++) {
        let d1 = [], d2 = [];
        for (let i = 0; i < k; i++) {
          d1.push(board[r+i][c+i]);
          d2.push(board[r+i][c+k-i-1]);
        }
        lines.push(d1,d2);
      }
    }
  
    for (let line of lines) {
      let x = line.filter(x => x==="X").length;
      let o = line.filter(x => x==="O").length;
  
      if (x>0 && o===0) score += x*x;
      if (o>0 && x===0) score -= o*o;
    }
  
    return score;
  }
  