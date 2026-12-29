
let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let new_btn = document.querySelector("#new_btn");
let msg_contanier = document.querySelector(".msg_container");
let msg = document.querySelector("#msg");

let turn0 = true;
let gameOver = false;

const winpatterns = [
    [0,1,2], [0,3,6], [0,4,8],
    [1,4,7], [2,5,8], [2,4,6],
    [3,4,5], [6,7,8]
];

const resetgame = () => {
    turn0 = true;
    gameOver = false;
    enableBoxes();
    msg_contanier.classList.add("hide");
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {

        if (gameOver) return;

        if (turn0) {
            box.innerText = "0";
            turn0 = false;
        } else {
            box.innerText = "X";
            turn0 = true;
        }

        box.disabled = true;
        checkwinner();
    });
});

const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

const showwinner = (winner) => {
    msg.innerText = `Congratulations, winner is ${winner}`;
    msg_contanier.classList.remove("hide");
    gameOver = true;
    disableBoxes();
};

const checkwinner = () => {

    for (let pattern of winpatterns) {

        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (pos1val !== "" && pos2val !== "" && pos3val !== "") {

            if (pos1val === pos2val && pos2val === pos3val) {

                console.log("winner", pos1val);
                showwinner(pos1val);
                return;
            }
        }
    }

    // Check Draw

    let isDraw = true;

    for (let box of boxes) {
        if (box.innerText === "") {
            isDraw = false;
            break;
        }
    }

    if (isDraw) {
        msg.innerText = "Match is Draw!";
        msg_contanier.classList.remove("hide");
        gameOver = true;
        disableBoxes();
    }
};

new_btn.addEventListener("click", resetgame);
reset.addEventListener("click", resetgame);
