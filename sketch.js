let board = [["", "", ""], ["", "", ""], ["", "", ""]];
let w, h;
const ai = "X";
const human = "O";
let currentPlayer = human;
let resultMessage;
let restartButton;

function setup() {
  createCanvas(400, 400);
  w = width / 3;
  h = height / 3;
  resultMessage = createP("");
  resultMessage.style("font-size", "24px");
  resultMessage.hide();
  restartButton = createButton("Play again");
  restartButton.mousePressed(resetGame);
  restartButton.hide();
  bestMove();
}

function equals3(a, b, c) {
  return a === b && b === c && a !== "";
}

function checkWinner() {
  for (let i = 0; i < 3; i++) {
    if (equals3(board[i][0], board[i][1], board[i][2])) return board[i][0];
    if (equals3(board[0][i], board[1][i], board[2][i])) return board[0][i];
  }
  if (equals3(board[0][0], board[1][1], board[2][2])) return board[0][0];
  if (equals3(board[2][0], board[1][1], board[0][2])) return board[2][0];
  const hasOpenSpot = board.some((row) => row.some((cell) => cell === ""));
  return hasOpenSpot ? null : "tie";
}

function finishGame(result) {
  if (result === null) return;
  resultMessage.html(result === "tie" ? "Tie game!" : `${result} wins!`);
  resultMessage.show();
  restartButton.show();
  noLoop();
}

function mousePressed() {
  if (currentPlayer !== human || checkWinner() !== null) return;
  const i = Math.floor(mouseX / w);
  const j = Math.floor(mouseY / h);
  if (i < 0 || i >= 3 || j < 0 || j >= 3 || board[i][j] !== "") return;
  board[i][j] = human;
  const humanResult = checkWinner();
  if (humanResult !== null) {
    finishGame(humanResult);
    return;
  }
  currentPlayer = ai;
  bestMove();
  finishGame(checkWinner());
}

function draw() {
  background(255);
  strokeWeight(4);
  line(w, 0, w, height);
  line(w * 2, 0, w * 2, height);
  line(0, h, width, h);
  line(0, h * 2, width, h * 2);

  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const x = w * col + w / 2;
      const y = h * row + h / 2;
      const spot = board[row][col];
      const radius = w / 4;
      if (spot === human) {
        noFill();
        ellipse(x, y, radius * 2);
      } else if (spot === ai) {
        line(x - radius, y - radius, x + radius, y + radius);
        line(x + radius, y - radius, x - radius, y + radius);
      }
    }
  }
  finishGame(checkWinner());
}

function resetGame() {
  board = [["", "", ""], ["", "", ""], ["", "", ""]];
  currentPlayer = human;
  resultMessage.hide();
  restartButton.hide();
  loop();
  bestMove();
}
