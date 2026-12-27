
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const twoPlayerBtn = document.getElementById("twoPlayer");
const computerBtn = document.getElementById("computer");
const restartBtn = document.getElementById("restart");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameMode = "twoPlayer";
let gameOver = false;
let computerThinking = false;

let xScore = 0;
let oScore = 0;
let drawScore = 0;

const winningCombinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

function updateScoreboard() {
    document.getElementById("xScore").textContent = xScore;
    document.getElementById("oScore").textContent = oScore;
    document.getElementById("drawScore").textContent = drawScore;
}

function getWinner(b) {
    for (const [a, c, d] of winningCombinations) {
        if (b[a] && b[a] === b[c] && b[c] === b[d]) {
            return b[a];
        }
    }
    return null;
}

function makeMove(index, player) {
    if (gameOver || board[index] !== "") return;

    board[index] = player;
    cells[index].textContent = player;

    moveSound();

    const winner = getWinner(board);

    if (winner) {
        statusText.textContent = winner + " Wins!";

        if (winner === "X") xScore++;
        else oScore++;

        updateScoreboard();
        winSound();
        gameOver = true;
        return;
    }

    if (board.every(cell => cell !== "")) {
        statusText.textContent = "It's a Draw!";
        drawScore++;
        updateScoreboard();
        drawSound();
        gameOver = true;
        return;
    }

    currentPlayer = player === "X" ? "O" : "X";

    statusText.textContent = gameMode === "computer"
        ? currentPlayer === "X" ? "Your Turn (X)" : "Computer's Turn"
        : currentPlayer + "'s Turn";
}

function minimax(b, depth, maximizing) {
    const winner = getWinner(b);

    if (winner === "O") return 10 - depth;
    if (winner === "X") return depth - 10;
    if (b.every(cell => cell !== "")) return 0;

    if (maximizing) {
        let best = -Infinity;

        for (let i = 0; i < 9; i++) {
            if (b[i] === "") {
                b[i] = "O";
                best = Math.max(best, minimax(b, depth + 1, false));
                b[i] = "";
            }
        }
        return best;
    }

    let best = Infinity;

    for (let i = 0; i < 9; i++) {
        if (b[i] === "") {
            b[i] = "X";
            best = Math.min(best, minimax(b, depth + 1, true));
            b[i] = "";
        }
    }
    return best;
}

function computerMove() {
    if (gameOver || currentPlayer !== "O") {
        computerThinking = false;
        return;
    }

    let bestScore = -Infinity;
    let bestMove = -1;

    for (let i = 0; i < 9; i++) {
        if (board[i] === "") {
            board[i] = "O";

            const score = minimax(board, 0, false);

            board[i] = "";

            if (score > bestScore) {
                bestScore = score;
                bestMove = i;
            }
        }
    }

    computerThinking = false;

    if (bestMove !== -1) {
        makeMove(bestMove, "O");
    }
}

cells.forEach((cell, index) => {
    cell.addEventListener("click", () => {
        if (gameOver || computerThinking || board[index] !== "") return;
        if (gameMode === "computer" && currentPlayer === "O") return;

        makeMove(index, currentPlayer);

        if (!gameOver && gameMode === "computer") {
            computerThinking = true;
            setTimeout(computerMove, 300);
        }
    });
});

function restartGame() {
    buttonSound();

    computerThinking = false;
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameOver = false;

    cells.forEach(cell => cell.textContent = "");

    statusText.textContent = gameMode === "computer"
        ? "Your Turn (X)"
        : "X's Turn";

    updateScoreboard();
}

twoPlayerBtn.addEventListener("click", () => {
    gameMode = "twoPlayer";
    restartGame();
});

computerBtn.addEventListener("click", () => {
    gameMode = "computer";
    restartGame();
});

restartBtn.addEventListener("click", restartGame);

updateScoreboard();
