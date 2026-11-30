
let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-butt");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg_container");
let msg = document.querySelector("#msg");

let turn0 = true;

const winPattrns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

// CSS classes for winning lines
const lineClasses = [
    "win-row-1",
    "win-col-1",
    "win-diagonal-1",
    "win-col-2",
    "win-col-3",
    "win-diagonal-2",
    "win-row-2",
    "win-row-3"
];

// Remove all winning lines
const removeWinningLines = () => {
    let game = document.querySelector(".game");

    lineClasses.forEach((className) => {
        game.classList.remove(className);
    });
};

// Reset game
const resetGame = () => {
    turn0 = true;

    enableBoxes();

    msgContainer.classList.add("hide");
    
    // Clear the previous winning image
    document.querySelector(".game-img").removeAttribute("src");

    removeWinningLines();
};

// Disable all boxes
const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

// Enable all boxes and clear them
const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

// Show winner
function showWinner(winner, patternIndex) {
    msg.innerText = `Congratulations! Winner is ${winner}`;
    
    let winningImg = document.querySelector(".game-img");

    winningImg.src = winImages[patternIndex];

    // Wait for 5 seconds, then show the winner message
    setTimeout(() => {
        msgContainer.classList.remove("hide");
    }, 1000);

    disableBoxes();
}

// Check winner
const checkWinner = () => {

    let game = document.querySelector(".game");

    for (let i = 0; i < winPattrns.length; i++) {

        let pattern = winPattrns[i];

        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (
            pos1Val !== "" &&
            pos2Val !== "" &&
            pos3Val !== ""
        ) {

            if (
                pos1Val === pos2Val &&
                pos2Val === pos3Val
            ) {

                showWinner(pos1Val, i);

                // Show winning line
                game.classList.add(lineClasses[i]);

                return;
            }
        }
    }

    const enableBoxes = () => {
        for (let box of boxes) {
            box.disabled = false;
            box.innerText = "";

            // Remove previous colors
            box.classList.remove("x-color");
            box.classList.remove("o-color");
        }
    };
};

// Box click events
boxes.forEach((box) => {

    box.addEventListener("click", () => {

        if (turn0) {

            box.innerText = "O";

            // Remove previous color
            box.classList.remove("x-color");

            // Apply O color
            box.classList.add("o-color");

            turn0 = false;

        } else {

            box.innerText = "X";

            // Remove previous color
            box.classList.remove("o-color");

            // Apply X color
            box.classList.add("x-color");

            turn0 = true;
        }

        box.disabled = true;

        checkWinner();
    });

});

// Reset and New Game events
resetBtn.addEventListener("click", resetGame);
newGameBtn.addEventListener("click", resetGame);



msgContainer.classList.remove("hide");
msgContainer.classList.add("hide");

let winImages = [
    "01_top_horizontal.png",
    "04_left_vertical.png",
    "07_diagonal_top_left_to_bottom_right.png",
    "05_middle_vertical.png",
    "06_right_vertical.png",
    "08_diagonal_top_right_to_bottom_left.png",
    "02_middle_horizontal.png",
    "03_bottom_horizontal.png"
];

