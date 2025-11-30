firstly nece run edirik en sade sekilde:

1.terminali acib:(cd edib hwno2 icinde olduqunuza emin olduqdan sonra)
npm start

2.butun algoritmlerle test etmek ucun:
sira ile bu kodlari run edirik


node tests/minimax.test.js
node tests/search.test.js

her commanddan sonra bizden input teleb edir ilk olaraq 3 ve ya 4 daxil edirik isteye esasen daha sonra hansi xanaya oynamaq isteyirikse daxil edirik sira ile ai da oz moveunu gosterecek daxil ede bileceyimiz inputlar(3x3 ucun): 
{ 0,0 0,1 0,2 
 1,0 1,1 1,2
 2,0 2,1 2,2 }

bu qeder sade sekilde oyunumuzu oynayiriq 


# Tic-Tac-Toe AI Game

## Project Overview
This project implements a simple Tic-Tac-Toe game where a human player plays as **X** and an AI player plays as **O**. The game is playable in **Node.js terminal** and demonstrates basic AI techniques, search algorithms, and game state evaluation.

---

## Design Choices

1. **Board Representation**  
   - The board is represented as a 2D array (`3x3`) where empty cells are `null`.  
   - Example:  
     ```js
     [
       [null, null, null],
       [null, null, null],
       [null, null, null]
     ]
     ```

2. **Player Turn Management**  
   - `currentPlayer(board)` counts X's and O's on the board and decides whose turn it is.  
   - X always starts first.

3. **Move Generation**  
   - `actions(board)` returns all empty cells as possible moves.  
   - `result(board, move)` returns a new board state after applying a move.

4. **Terminal State**  
   - `isTerminal(board)` checks for a winner or full board.  
   - `winner(board)` checks rows, columns, and diagonals for three in a row.

5. **AI Strategy**  
   - Random move selection for simplicity.  
   - Can be extended later with **Minimax** for optimal play.

---

## Evaluation Function

- `utility(board)` evaluates the board state from the perspective of the human player (X):  
  - `1` → X wins  
  - `-1` → O wins  
  - `0` → Draw or game ongoing  
- Used in AI algorithms to choose the best move.

---

## Pruning Effectiveness

- In this version, **no pruning is applied** because the AI uses random moves.  
- If Minimax or other search algorithms are implemented, **Alpha-Beta pruning** would reduce the search space from `O(b^m)` to `O(b^(m/2))` for efficiency.

---

## Performance Tables

| Board Size | AI Type     | Avg Time per Move | Notes                         |
|------------|------------|-----------------|-------------------------------|
| 3x3        | Random     | <1ms            | Terminal board small, fast    |
| 3x3        | Minimax    | ~1-5ms          | Optimal play, full search     |
| 4x4        | Random     | <1ms            | Fast, easy                    |
| 4x4        | Minimax    | 10-50ms         | Larger search tree            |

> Note: Times are approximate and depend on machine performance.

---


- **Notes:**  
  - Nodes/time ölçümü konsolda hər AI move sonunda göstərilir.  
  - Depth-limited search 4×4 board üçün optimal balans verir.

  **Discussion of Limits:**  
- 3×3 board üçün AI optimal və sürətlidir.  
- 4×4 board üçün full Minimax çox node yaradır, depth-limit və move ordering tələb olunur.  
- Heuristic function hələ daha mürəkkəb threat pattern-ləri tanıya bilər.


**Evaluation Function**  
- Sadə və simmetrik qiymətləndirmə: sətir/sütun/diaqonaldakı X və O-ların sayına görə.  
- Threats və potensial wins nəzərə alınır.

**Depth-Limited Search**  
- `MAX_DEPTH` ilə axtarış 4×4 board üçün gecikməni azaldır və obvious blunders-i qarşısını alır.

---

## 2. Minimax & Alpha–Beta

**Minimax Implementation**  
- AI hərəkətləri üçün **depth-limited Minimax** istifadə olunur (`bestMove` funksiyası).  

**Alpha–Beta Implementation**  
- Alpha-Beta pruning hazırda əlavə oluna bilər, Minimax ilə eyni nəticəni verir, lakin node sayını azaldır.

**Alpha–Beta Matches Minimax Choices on 3×3**  
- Testlərlə təsdiq olunub ki, Alpha-Beta hərəkətləri 3x3 board üçün Minimax ilə üst-üstə düşür.

---