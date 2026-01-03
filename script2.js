// let boxes = document.querySelectorAll(".box");
// let resetBtn = document.querySelector("#reset");
// let newGameBtn = document.querySelector("#new-btn");
// let msgContainer = document.querySelector(".msg-container");
// let msg = document.querySelector("#msg");

// let turnO = true;

// const winPatterns = [
//   [0, 1, 2],
//   [0, 3, 6],
//   [0, 4, 8],
//   [1, 4, 7],
//   [2, 5, 8],
//   [2, 4, 6],
//   [3, 4, 5],
//   [6, 7, 8],
// ];

// const resetGame = () => {
//   turnO = true;
//   enableBoxes();
//   msgContainer.classList.add("hide");
// };

// boxes.forEach((box) => {
//   box.addEventListener("click", () => {
//     if (turnO) {
//       box.innerText = "O";
//       box.style.color = "#ff007f";
//       turnO = false;
//     } else {
//       box.innerText = "X";
//       box.style.color = "#00ffb3";
//       turnO = true;
//     }
//     box.disabled = true;
//     checkWinner();
//   });
// });

// const disableBoxes = () => {
//   for (let box of boxes) {
//     box.disabled = true;
//   }
// };

// const enableBoxes = () => {
//   for (let box of boxes) {
//     box.disabled = false;
//     box.innerText = "";
//     box.style.color = "#0072ff";
//   }
// };

// const showWinner = (winner) => {
//   msg.innerText = `🎉 Congratulations, Winner is ${winner}!`;
//   msgContainer.classList.remove("hide");
//   disableBoxes();
// };

// const checkWinner = () => {
//   for (let pattern of winPatterns) {
//     let [a, b, c] = pattern;
//     let val1 = boxes[a].innerText;
//     let val2 = boxes[b].innerText;
//     let val3 = boxes[c].innerText;

//     if (val1 && val1 === val2 && val2 === val3) {
//       showWinner(val1);
//       return;
//     }
//   }
// };

// newGameBtn.addEventListener("click", resetGame);
// resetBtn.addEventListener("click", resetGame);
















let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;
let count = 0;

const winPatterns = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

const resetGame = () => {
  turnO = true;
  count = 0;
  enableBoxes();
  msgContainer.classList.remove("show");
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if(turnO) {
      box.innerText = "O";
      box.style.color = "#00ffff";
    } else {
      box.innerText = "X";
      box.style.color = "#ff00ff";
    }
    box.classList.add("clicked");
    box.disabled = true;
    turnO = !turnO;
    count++;
    checkWinner();
  });
});

const enableBoxes = () => {
  boxes.forEach((box) => {
    box.disabled = false;
    box.innerText = "";
    box.classList.remove("win", "clicked");
  });
};

const disableBoxes = () => {
  boxes.forEach((box) => box.disabled = true);
};

const showWinner = (winner) => {
  msg.innerText = `Winner is ${winner}`;
  msgContainer.classList.add("show");
  disableBoxes();
};

const checkWinner = () => {
  for(let pattern of winPatterns) {
    let [a, b, c] = pattern;
    if(
      boxes[a].innerText &&
      boxes[a].innerText === boxes[b].innerText &&
      boxes[a].innerText === boxes[c].innerText
    ) {
      boxes[a].classList.add("win");
      boxes[b].classList.add("win");
      boxes[c].classList.add("win");
      showWinner(boxes[a].innerText);
      return;
    }
  }

  if(count === 9) {
    msg.innerText = "It's a Draw!";
    msgContainer.classList.add("show");
  }
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
