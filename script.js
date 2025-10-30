let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newBtn = document.querySelector("#new-btn");
let msg = document.querySelector("#msg");
let turnO = true;

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];
function checkWinner() {
  for (let pattern of winPatterns) {
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText;
    let pos3 = boxes[pattern[2]].innerText;

    if (pos1 !== "" && pos1 === pos2 && pos2 === pos3) {
      showWinner(pos1, pattern);
      return true;
    }
  }
  return false;
}

function showWinner(winner, pattern) {
  msg.innerText = `Congratulationsss! Player ${winner} Wins!`;

  pattern.forEach((index) => {
    boxes[index].style.backgroundColor = "#f8bbd0";
    boxes[index].style.boxShadow = "0 0 15px #e91e63";
  });

  boxes.forEach((box) => (box.disabled = true));
}


function checkDraw() {
  let allFilled = [...boxes].every((box) => box.innerText !== "");
  if (allFilled && !checkWinner()) {
    msg.innerText = "It's a Draw!";
  }
}

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "O";
      box.classList.add("O");
      msg.innerText = "Player X’s Turn";
      turnO = false;
    } else {
      box.innerText = "X";
      box.classList.add("X");
      msg.innerText = "Player O’s Turn";
      turnO = true;
    }

    box.disabled = true;
    if (!checkWinner()) checkDraw();
  });
});


function resetGame() {
  boxes.forEach((box) => {
    box.innerText = "";
    box.disabled = false;
    box.style.backgroundColor = "rgba(255,240,245,0.9)";
    box.style.boxShadow = "none";
    box.classList.remove("O", "X");
  });
  msg.innerText = "Game Reset! Player O’s Turn 👇";
  turnO = true;
}

function newGame() {
  boxes.forEach((box) => {
    box.innerText = "";
    box.disabled = false;
    box.style.backgroundColor = "rgba(255,240,245,0.9)";
    box.style.boxShadow = "none";
    box.classList.remove("O", "X");
  });
  msg.innerText = "New Game Started! Player O’s Turn 👇";
  turnO = true;
}

resetBtn.addEventListener("click", resetGame);
newBtn.addEventListener("click", newGame);
