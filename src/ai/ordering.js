export function orderMoves(board, moves) {
    const c = Math.floor(board.length/2);
  
    return moves.sort((a,b)=>{
      const da = Math.abs(a[0]-c)+Math.abs(a[1]-c);
      const db = Math.abs(b[0]-c)+Math.abs(b[1]-c);
      return da-db;
    });
  }
  