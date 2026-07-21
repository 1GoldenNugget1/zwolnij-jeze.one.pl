const ROWS = 10;
const COLS = 10;
const MINES = 17;

const boardEl = document.getElementById("ms-board");
const statusEl = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let board = [];
let gameOver = false;

function createBoard() {
    board = [];
    gameOver = false;

    for (let r = 0; r < ROWS; r++) {
        board[r] = [];

        for (let c = 0; c < COLS; c++) {
            board[r][c] = {
                mine: false,
                revealed: false,
                flagged: false,
                count: 0,
                element: null
            };
        }
    }

    let minesPlaced = 0;

    while (minesPlaced < MINES) {
        const r = Math.floor(Math.random() * ROWS);
        const c = Math.floor(Math.random() * COLS);

        if (!board[r][c].mine) {
            board[r][c].mine = true;
            minesPlaced++;
        }
    }

    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            if (board[r][c].mine) continue;

            let count = 0;

            for (let dr = -1; dr <= 1; dr++) {
                for (let dc = -1; dc <= 1; dc++) {
                    const nr = r + dr;
                    const nc = c + dc;

                    if (
                        nr >= 0 &&
                        nr < ROWS &&
                        nc >= 0 &&
                        nc < COLS &&
                        board[nr][nc].mine
                    ) {
                        count++;
                    }
                }
            }

            board[r][c].count = count;
        }
    }
}

function revealCell(row, col) {
    const cell = board[row][col];

    if (
        gameOver ||
        cell.revealed ||
        cell.flagged
    ) {
        return;
    }

    cell.revealed = true;
    cell.element.classList.add("revealed");

    if (cell.mine) {
        cell.element.textContent = "💣";
        cell.element.classList.add("mine");
        finishGame(false);
        return;
    }

    if (cell.count > 0) {
        cell.element.textContent = cell.count;
        cell.element.classList.add(`n${cell.count}`);
    } else {
        for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
                const nr = row + dr;
                const nc = col + dc;

                if (
                    nr >= 0 &&
                    nr < ROWS &&
                    nc >= 0 &&
                    nc < COLS
                ) {
                    revealCell(nr, nc);
                }
            }
        }
    }

    checkWin();
}

function toggleFlag(row, col) {
    const cell = board[row][col];

    if (gameOver || cell.revealed) return;

    cell.flagged = !cell.flagged;

    if (cell.flagged) {
        cell.element.textContent = "🚩";
        cell.element.classList.add("flagged");
    } else {
        cell.element.textContent = "";
        cell.element.classList.remove("flagged");
    }
}

function finishGame(win) {
    gameOver = true;

    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            if (board[r][c].mine) {
                board[r][c].element.textContent = "💣";
                board[r][c].element.classList.add("revealed");
            }
        }
    }

    statusEl.textContent = win
        ? "🎉 You Win!"
        : "💥 Game Over!";
}

function checkWin() {
    let revealedCount = 0;

    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            if (board[r][c].revealed) {
                revealedCount++;
            }
        }
    }

    if (revealedCount === ROWS * COLS - MINES) {
        finishGame(true);
    }
}

function renderBoard() {
    boardEl.innerHTML = "";

    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            const div = document.createElement("div");
            div.className = "cell";

            div.addEventListener("click", () => {
                revealCell(r, c);
            });

            div.addEventListener("contextmenu", (e) => {
                e.preventDefault();
                toggleFlag(r, c);
            });

            board[r][c].element = div;
            boardEl.appendChild(div);
        }
    }
}

function startGame() {
    statusEl.textContent = `Mines: ${MINES}`;
    createBoard();
    renderBoard();
}

restartBtn.addEventListener("click", startGame);

startGame();