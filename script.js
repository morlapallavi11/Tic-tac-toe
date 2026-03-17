const boxes = document.querySelectorAll('.box');
const resetBtn = document.getElementById('reset');
const newGameBtn = document.getElementById('new-btn');
const msgContainer = document.querySelector('.msg-container');
const msg = document.getElementById('msg');
let turnO = true;
const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8], 
  [0,3,6],[1,4,7],[2,5,8], 
  [0,4,8],[2,4,6] 
];

function enableBoxes() {
  boxes.forEach(box => { box.disabled = false; box.innerText = ""; });
}
function disableBoxes() {
  boxes.forEach(box => box.disabled = true);
}
function showWinner(winner) {
  msg.innerText = `Congratulations, winner is ${winner}`;
  msgContainer.classList.remove('hide');
  disableBoxes();
}
function checkWinner() {
  let win = false;
  winPatterns.forEach(pattern => {
    let [a, b, c] = pattern;
    if (
      boxes[a].innerText !== "" &&
      boxes[a].innerText === boxes[b].innerText &&
      boxes[b].innerText === boxes[c].innerText
    ) {
      win = true;
      showWinner(boxes[a].innerText);
    }
  });
  if (!win && [...boxes].every(box => box.innerText !== "")) {
    msg.innerText = 'Match Drawn';
    msgContainer.classList.remove('hide');
  }
}
boxes.forEach(box => {
  box.addEventListener('click', () => {
    box.innerText = turnO ? 'O' : 'X';
    box.style.color = turnO ? 'green' : 'black';
    box.disabled = true;
    turnO = !turnO;
    checkWinner();
  });
});
function resetGame() {
  turnO = true;
  enableBoxes();
  msgContainer.classList.add('hide');
}
resetBtn.addEventListener('click', resetGame);
newGameBtn.addEventListener('click', resetGame);
