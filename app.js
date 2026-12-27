
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const twoPlayerBtn = document.getElementById("twoPlayer");
const computerBtn = document.getElementById("computer");
const restartBtn = document.getElementById("restart");

// Game variables
let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameMode = "twoPlayer";
let gameOver = false;

// Score variables
let xScore = 0;
let oScore = 0;
let drawScore = 0;

// Winning combinations
const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Update scoreboard
function updateScoreboard() {
    document.getElementById("xScore").textContent = xScore;
    document.getElementById("oScore").textContent = oScore;
    document.getElementById("drawScore").textContent = drawScore;
}

// Two-player mode
twoPlayerBtn.addEventListener("click", () => {
    buttonSound();
    gameMode = "twoPlayer";
    restartGame();
    statusText.textContent = "X's Turn";
});

// Computer mode
computerBtn.addEventListener("click", () => {
    buttonSound();
    gameMode = "computer";
    restartGame();
    statusText.textContent = "Your Turn (X)";
});

// Handle cell clicks
cells.forEach((cell, index) => {
    cell.addEventListener("click", () => {

        if (gameOver || board[index] !== "") return;

        if (gameMode === "computer" && currentPlayer === "O") return;

        makeMove(index, currentPlayer);

        if (!gameOver && gameMode === "computer") {
            setTimeout(computerMove, 500);
        }
    });
});

// Make a move
function makeMove(index, player) {

    if (gameOver || board[index] !== "") return;

    board[index] = player;
    cells[index].textContent = player;

    moveSound();

    checkWinner();

    if (gameOver) return;

    // Check draw
    if (board.every(cell => cell !== "")) {
        statusText.textContent = "It's a Draw!";

        drawScore++;
        updateScoreboard();

        drawSound();
        gameOver = true;
        return;
    }

    // Switch player
    currentPlayer = player === "X" ? "O" : "X";

    if (gameMode === "computer") {
        statusText.textContent =
            currentPlayer === "X"
                ? "Your Turn (X)"
                : "Computer's Turn";
    } else {
        statusText.textContent = currentPlayer + "'s Turn";
    }
}

// Check winner
function checkWinner() {

    for (let combination of winningCombinations) {

        const [a, b, c] = combination;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {

            statusText.textContent = board[a] + " Wins!";

            if (board[a] === "X") {
                xScore++;
            } else {
                oScore++;
            }

            updateScoreboard();

            winSound();

            gameOver = true;
            return;
        }
    }
}

// Computer move

// Smart Computer AI using Minimax

function computerMove() {

    if (gameOver) return;

    let bestScore = -Infinity;
    let bestMove = -1;

    for (let i = 0; i < board.length; i++) {

        if (board[i] === "") {

            board[i] = "O";

            let score = minimax(board, 0, false);

            board[i] = "";

            if (score > bestScore) {
                bestScore = score;
                bestMove = i;
            }
        }
    }

    if (bestMove !== -1) {
        makeMove(bestMove, "O");
    }
}

// Minimax algorithm

function minimax(newBoard, depth, isMaximizing) {

    const winner = getWinner(newBoard);

    if (winner === "O") return 10 - depth;
    if (winner === "X") return depth - 10;

    if (newBoard.every(cell => cell !== "")) return 0;

    if (isMaximizing) {

        let bestScore = -Infinity;

        for (let i = 0; i < 9; i++) {

            if (newBoard[i] === "") {

                newBoard[i] = "O";

                let score = minimax(newBoard, depth + 1, false);

                newBoard[i] = "";

                bestScore = Math.max(score, bestScore);
            }
        }

        return bestScore;

    } else {

        let bestScore = Infinity;

        for (let i = 0; i < 9; i++) {

            if (newBoard[i] === "") {

                newBoard[i] = "X";

                let score = minimax(newBoard, depth + 1, true);

                newBoard[i] = "";

                bestScore = Math.min(score, bestScore);
            }
        }

        return bestScore;
    }
}

// Check winner for AI calculations

function getWinner(testBoard) {

    for (let combination of winningCombinations) {

        const [a, b, c] = combination;

        if (
            testBoard[a] !== "" &&
            testBoard[a] === testBoard[b] &&
            testBoard[b] === testBoard[c]
        ) {
            return testBoard[a];
        }
    }

    return null;
}

// Restart game
function restartGame() {

    buttonSound();

    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameOver = false;

    cells.forEach(cell => {
        cell.textContent = "";
    });

    statusText.textContent =
        gameMode === "computer"
            ? "Your Turn (X)"
            : "X's Turn";

    updateScoreboard();
}

// Restart button
restartBtn.addEventListener("click", restartGame);

// Display initial scores
updateScoreboard();
