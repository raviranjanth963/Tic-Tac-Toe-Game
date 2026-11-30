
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
function showWinner(winner) {
    msg.innerText = `Congratulations! Winner is ${winner}`;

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

                showWinner(pos1Val);

                // Show winning line
                game.classList.add(lineClasses[i]);

                return;
            }
        }
    }

    // Check for draw
    let emptyBoxes = 0;

    for (let box of boxes) {
        if (box.innerText === "") {
            emptyBoxes++;
        }
    }

    if (emptyBoxes === 0) {
        msg.innerText = "Game Draw!";

        msgContainer.classList.remove("hide");

        disableBoxes();
    }
};

// Box click events
boxes.forEach((box) => {

    box.addEventListener("click", () => {

        if (turn0) {
            box.innerText = "O";
            turn0 = false;
        } else {
            box.innerText = "X";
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


// let boxes= document.querySelectorAll(".box");
// let resetBtn= document.querySelector("#reset-butt");
// let newGameBtn = document.querySelector("#new-btn");
// let msgContainer = document.querySelector(".msg_container");
// let msg = document.querySelector("#msg");

// let turn0 = true;

// const winPattrns = [
//     [0, 1, 2],
//     [0, 3, 6],
//     [0, 4, 8],
//     [1, 4, 7],
//     [2, 5, 8],
//     [2, 4, 6],
//     [3, 4, 5],
//     [6, 7, 8],
// ];

// // const resetGame = () => {
// //     turn0 = true;
// //     enableBoxes();
// //     msgContainer.classList.add("hide");
// // }

// boxes.forEach((box) => {
//     box.addEventListener("click", () => {
//         // console.log("box was clicked");
//         if (turn0) {
//             box.innerText = "0";
//             turn0 = false;
//         } else {
//             box.innerText = "X";
//             turn0 = true;
//         }
//         box.disabled = true;

//         checkWinner();
//     });
// });

// const disableBoxes = () => {
//     for(let box of boxes) {
//         box.disabled = true;
//     }
// };

// const enableBoxes = () => {
//     for(let box of boxes) {
//         box.disabled = false;
//         box.innerText = "";
//     }
// };

// const showWinner = (winner) => {
//     msg.innerText = `Congratulations, Winner is ${winner}`;
//     msgContainer.classList.remove("hide");
//     disableBoxes();
// };

// // const checkWinner = () => {
// //     for (let pattern of winPattrns) {
        
// //         let pos1Val = boxes[pattern[0]].innerText;
// //         let pos2Val = boxes[pattern[1]].innerText;
// //         let pos3Val = boxes[pattern[2]].innerText;

// //         if (pos1Val != ""  && pos2Val != "" && pos3Val != "") {
// //             if (pos1Val === pos2Val && pos2Val === pos3Val) {
// //                 // console.log("winner", pos1Val);
// //                 showWinner(pos1Val);
// //                 return;
// //             }
// //         }
// //     }
// // };
// newGameBtn.addEventListener("click", resetGame);
// resetBtn.addEventListener("click", resetGame)


// let emptyBoxes = 0;

// for (let box of boxes) {
//     if (box.innerText === "") {
//         emptyBoxes++;
//     }
// }

// if (emptyBoxes === 0) {
//     msg.innerText = "Game Draw!";
//     msgContainer.classList.remove("hide");
//     disableBoxes();
// }
// // console.log(pattern[0], pattern[1], pattern[2]);
// // console.log(boxes[pattern[0]].innerText, boxes[pattern[1]].innerText, boxes[pattern[2]].innerText);



// const resetGame = () => {
//     turn0 = true;
//     enableBoxes();
//     msgContainer.classList.add("hide");

//     let game = document.querySelector(".game");

//     game.classList.remove(
//         "win-row-1",
//         "win-row-2",
//         "win-row-3",
//         "win-col-1",
//         "win-col-2",
//         "win-col-3",
//         "win-diagonal-1",
//         "win-diagonal-2"
//     );
// };

// const checkWinner = () => {

//     let game = document.querySelector(".game");

//     // CSS classes for all 8 winning patterns
//     const lineClasses = [
//         "win-row-1",       // [0, 1, 2]
//         "win-col-1",       // [0, 3, 6]
//         "win-diagonal-1", // [0, 4, 8]
//         "win-col-2",       // [1, 4, 7]
//         "win-col-3",       // [2, 5, 8]
//         "win-diagonal-2", // [2, 4, 6]
//         "win-row-2",       // [3, 4, 5]
//         "win-row-3"        // [6, 7, 8]
//     ];

//     for (let i = 0; i < winPattrns.length; i++) {

//         let pattern = winPattrns[i];

//         let pos1Val = boxes[pattern[0]].innerText;
//         let pos2Val = boxes[pattern[1]].innerText;
//         let pos3Val = boxes[pattern[2]].innerText;

//         if (
//             pos1Val !== "" &&
//             pos2Val !== "" &&
//             pos3Val !== ""
//         ) {

//             if (
//                 pos1Val === pos2Val &&
//                 pos2Val === pos3Val
//             ) {

//                 showWinner(pos1Val);

//                 // Display the correct winning line
//                 game.classList.add(lineClasses[i]);

//                 return;
//             }
//         }
//     }

//     // Check for draw
//     let emptyBoxes = 0;

//     for (let box of boxes) {
//         if (box.innerText === "") {
//             emptyBoxes++;
//         }
//     }

//     if (emptyBoxes === 0) {
//         msg.innerText = "Game Draw!";
//         msgContainer.classList.remove("hide");
//         disableBoxes();
//     }
// };





