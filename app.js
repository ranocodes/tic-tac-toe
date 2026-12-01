let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

let scoreX = 0;
let score0 = 0;
let scoreTies = 0;

const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const scoreXText = document.getElementById("score-x");
const score0Text = document.getElementById("score-o");
const scoreTiesText = document.getElementById("score-ties");

function makeMove(index) {
  if (board[index] !== "" || !gameActive) {
    return;
  }

  board[index] = currentPlayer;
  cells[index].innerText = currentPlayer;
  cells[index].classList.add(currentPlayer.toLowerCase());

  if (checkWin()) {
    statusText.innerText = "Player " + currentPlayer + " Wins!";
    gameActive = false;

    if (currentPlayer === "X") {
      scoreX++;
      scoreXText.innerText = scoreX;
    } else {
      scoreO++;
      scoreOText.innerText = scoreO;
    }
    return;
  }

  if (!board.includes("")) {
    statusText.innerText = "It's a Tie!";
    gameActive = false;
    scoreTies++;
    scoreTiesText.innerText = scoreTies;
    return;
  }

  if (currentPlayer === "X") {
    currentPlayer = "O";
  } else {
    currentPlayer = "X";
  }
  statusText.innerText = "Player " + currentPlayer + "'s Turn";
}

function checkLine(a, b, c) {
  if (board[a] === "" && board[a] === board[b] && board[a] === board[c]) {
    cells[a].classList.add("win");
    cells[b].classList.add("win");
    cells[c].classList.add("win");
    return true;
  }
  return false;
}

function checkWin() {
  // Rows
  if (checkLine(0, 1, 2)) return true;
  if (checkLine(3, 4, 5)) return true;
  if (checkLine(6, 7, 8)) return true;

  // Columns
  if (checkLine(0, 3, 6)) return true;
  if (checkLine(1, 4, 7)) return true;
  if (checkLine(2, 5, 8)) return true;

  // Diagonals
  if (checkLine(0, 4, 8)) return true;
  if (checkLine(2, 4, 6)) return true;

  return false;
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  statusText.innerText = "Player X's Turn";

  for (let i = 0; i < cells.length; i++) {
    cells[i].innerText = "";
    cells[i].classList.remove("x", "o", "win");
  }
}

function resetScorea() {
  scoreX = 0;
  score0 = 0;
  scoreTies = 0;
  scoreXText.innerText = "0";
  score0Text.innerText = "0";
  scoreTiesText.innerText = "0";
  resetGame();
}
