let boxes = document.querySelectorAll(".btn");
let resetBtn = document.querySelector("#reset");
let newGameBtn = document.querySelector("#newGame");
let msg = document.querySelector("#msg");
let msgContainer = document.querySelector("#msgContainer");

let player_O = true;
let gameActive = true;

const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

const resetGame = () => {
    player_O = true;
    gameActive = true;
    msgContainer.classList.add("hide");
    boxes.forEach(box => {
        box.innerText = "";
        box.disabled = false;
    });
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (!gameActive) return;

        if (player_O) {
            box.innerText = "O";
            player_O = false;
        } else {
            box.innerText = "X";
            player_O = true;
        }

        box.disabled = true;
        checkWinner();
    });
});

const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 !== "" && pos1 === pos2 && pos2 === pos3) {
            showWinner(pos1);
            return;
        }
    }

    // Check for draw
    const allFilled = Array.from(boxes).every(box => box.innerText !== "");
    if (allFilled) {
        showWinner("No one (Draw)");
    }
};

const showWinner = (winner) => {
    msg.innerText = `Congrats! Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    gameActive = false;
    boxes.forEach(box => box.disabled = true);
};

// Reset buttons
resetBtn.addEventListener("click", resetGame);
newGameBtn.addEventListener("click", resetGame);
