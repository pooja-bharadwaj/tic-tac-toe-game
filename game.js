let boxes = document.querySelectorAll(".box");
// console.log(boxes);
let reset_btn = document.querySelector("#reset-btn");
// console.log(reset_btn);

let new_game_btn = document.querySelector("#new-btn");

let msgcontainer = document.querySelector(".msg-container");

let msg = document.querySelector("#msg");

//tracking player
let turnO = true; //playerO turn

let count = 0;

//storing winning pattern

const winning_ptn = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

//when the button is clicked something should happen
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("box was clicked");
    if (turnO) {
      box.innerText = "O";
      turnO = false;
    } else {
      box.innerText = "X";
      turnO = true;
    }
    box.disabled = true;
    count++;
    let iswinner = check_winners();
    // console.log(`Count: ${count}, Winner: ${iswinner}`);
    if (count === 9 && !iswinner) {
      console.log("draw!");
      DrawGame();
    }
  });
});

const DrawGame = () => {
  msg.innerText = "DRAW!";
  msgcontainer.classList.remove("hide");
  disableBoxes();
};
const EnableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

const resetGame = () => {
  turnO = true;
  msgcontainer.classList.add("hide");
  EnableBoxes();
};

const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};
const show_winner = (winner) => {
  msg.innerText = `Congratulation, Winner is ${winner}`;
  msgcontainer.classList.remove("hide");
  disableBoxes();
};
const check_winners = () => {
  for (let pattern of winning_ptn) {
    // console.log(pattern[0], pattern[1], pattern[2]);
    /*console.log(
        boxes[pattern[0]].innerText,
        boxes[pattern[1]].innerText,
        boxes[pattern[2]].innerText

      );
      */
    let pos1val = boxes[pattern[0]].innerText;
    let pos2val = boxes[pattern[1]].innerText;
    let pos3val = boxes[pattern[2]].innerText;

    //check the box is not empty
    if (pos1val != "" && pos2val != "" && pos3val != "") {
      //if it is not equal then now winner case
      if (pos1val === pos2val && pos2val === pos3val) {
        console.log(`winner is ${pos1val}`); // winner vahi hoga jo position 1 ki value hogi

        show_winner(pos1val);
        return true;
      }
    }
  }
  return false;
};

new_game_btn.addEventListener("click", resetGame);
reset_btn.addEventListener("click", resetGame);
