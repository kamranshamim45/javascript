let boxes=document.querySelectorAll('.box');
let resetBtn = document.querySelector('#reset');
let newGameBtn = document.querySelector('#new-btn');
let msgContainer = document.querySelector('#msg-container');
let msg = document.querySelector('#msg');

let turnO = true;

const winPatterns = [
  [0,1,2],
  [0,3,6],
  [0,4,8],
  [1,4,7],
  [2,5,8],
  [2,4,6],
  [3,4,5],
  [6,7,8],
];

const resetgame = () => {
  turnO = true;
  enableBoxes();
  msgContainer.classList.add("hide");
}

boxes.forEach((box) => {
  box.addEventListener("click",() =>{
    console.log("Box Clicked");
    if(turnO){
      box.innerText = "O";
      turnO = false;
    } else {
      box.innerText = "X";
      turnO = true;
    }
    box.disabled = true;

    checkWinner();
  });
});

const enableBoxes = () => {
  boxes.forEach((box) => {
    box.innerText = "";
    box.disabled = false;
  });
  msgContainer.classList.add("hide");
  turnO = true;
}
const showWinner = (winner) => {
msg.innerText = `Congratulations, Winner is: ${winner}`;
msgContainer.classList.remove("hide");
boxes.forEach((box) => box.disabled = true);
createBalloons();
};

function createBalloons() {
  const colors = ['🎈', '🎉', '🎊', '🎂', '🥳', '✨'];
  const numBalloons = 20;
  for (let i = 0; i < numBalloons; i++) {
    const balloon = document.createElement('div');
    balloon.classList.add('balloon');
    balloon.style.left = Math.random() * 100 + 'vw';
    balloon.style.top = '-100px';
    balloon.style.animationDelay = (Math.random() * 3) + 's';
    balloon.textContent = colors[Math.floor(Math.random() * colors.length)];
    document.body.appendChild(balloon);
    setTimeout(() => {
      balloon.remove();
    }, 4000);
  }
}

const checkWinner = () => {
  for (let pattern of winPatterns){
    let posVal1 = boxes[pattern[0]].innerText;
    let posVal2 = boxes[pattern[1]].innerText;
    let posVal3 = boxes[pattern[2]].innerText;
    
    if(posVal1 != "" && posVal2 != "" && posVal3 != ""){
      if(posVal1 === posVal2 && posVal2 == posVal3){
        console.log("winner",posVal1);
        showWinner(posVal1);
     }
   }
 }
};
newGameBtn.addEventListener("click",resetgame);
resetBtn.addEventListener("click",resetgame);