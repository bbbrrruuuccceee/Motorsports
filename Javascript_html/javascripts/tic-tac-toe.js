const cells = document.querySelectorAll(".ttt-cell");
let player = "X";
let board = Array(9).fill(null);
let active = true;

const wins = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function click(e) {
  const i = [...cells].indexOf(e.target);
  if (board[i] || !active) return;
  board[i] = player;
  e.target.textContent = player;
  if (wins.some((w) => w.every((c) => board[c] === player))) {
    alert(player + " wins!");
    active = false;
  } else if (board.every((c) => c)) {
    alert("Draw!");
    active = false;
  } else {
    player = player === "X" ? "O" : "X";
  }
}

cells.forEach((c) => c.addEventListener("click", click));
