// Rozmiar planszy
const width = 20;
const height = 20;

// Inicjalizacja planszy
let board = [];
for (let i = 0; i < height; i++) {
    board.push(Array(width).fill(' '));
}

// Pozycja węża i jedzenia
let snake = [{ x: 10, y: 5 }];
let food = { x: 5, y: 5 };

//Wynik
let score = 0;

// Kierunek ruchu węża
let dx = 1;
let dy = 0;

// Funkcja do rysowania planszy w dokumencie HTML
function drawBoard() {
    let boardHTML = '<table>';
    for (let y = 0; y < height; y++) {
        boardHTML += '<tr>';
        for (let x = 0; x < width; x++) {
            let cell = ' ';
            
            if (x === food.x && y === food.y) {
                cell = '🧀';
            } else {
                for (let i = 0; i < snake.length; i++) {
                    if (x === snake[i].x && y === snake[i].y) {
                        if (i === 0) {
                            cell = '🟢'; 
                        } else {
                            cell = '🔴'; 
                        }
                        break; 
                    }
                }
            }
            boardHTML += `<td>${cell}</td>`;
        }
        boardHTML += '</tr>';
    }
    boardHTML += '</table>';
    document.getElementById('board').innerHTML = boardHTML; // Aktualizuj zawartość elementu o id 'board'
}

//funkcyjŏ dō rysowaniŏ tabule wynikōw
function drawScores() {
    let scoreboard = document.getElementById("scoreboard");
    scoreboard.innerHTML = "<p>SCORE: "+score+"</p>";
}


// Funkcja do aktualizacji gry
function updateGame() {
    // Usuń ostatni segment węża
    if(snake.length > 2){
        snake.pop();
    };

    // Dodaj nowy segment na początku węża
    if (snake.length > 0) {
        snake.unshift({ x: snake[0].x + dx, y: snake[0].y + dy });
    }

    // Sprawdź czy wąż zjadł jedzenie
    if (snake[0].x === food.x && snake[0].y === food.y) {
        console.log("Zjŏd żech!");
        score+=10;
        drawScores();
        
        // Wygeneruj nowe jedzenie
        food.x = Math.floor(Math.random() * width);
        food.y = Math.floor(Math.random() * height);
        
        // Dodaj nowy segment do węża
        snake.push({ x: snake[snake.length - 1].x, y: snake[snake.length - 1].y });
    }

    // Sprawdź kolizje z krawędziami planszy
    if (snake[0].x < 0 || snake[0].x >= width || snake[0].y < 0 || snake[0].y >= height) {
        console.log('Kōniec szpila!');
        gameOver();
        clearInterval(gameLoop);
    }

    // Sprawdź kolizje z samym sobą
    for (let i = 1; i < snake.length; i++) {
        if (snake[i].x === snake[0].x && snake[i].y === snake[0].y) {
            console.log('Kōniec szpila!');
            gameOver();
            clearInterval(gameLoop);
        }
    }
}

// Funkcja uruchamiająca grę
function startGame() {
    drawBoard();
    // Nasłuchiwanie na zdarzenia klawiatury
    document.addEventListener('keydown', (event) => {
        const key = event.key.toLowerCase();
        if (key === 'w' && dy !== 1) { // Góra
            dx = 0;
            dy = -1;
        } else if (key === 's' && dy !== -1) { // Dół
            dx = 0;
            dy = 1;
        } else if (key === 'a' && dx !== 1) { // Lewo
            dx = -1;
            dy = 0;
        } else if (key === 'd' && dx !== -1) { // Prawo
            dx = 1;
            dy = 0;
        }
    });

    let ctrlW = document.getElementById("ctrlW");
    let ctrlA = document.getElementById("ctrlA");
    let ctrlS = document.getElementById("ctrlS");
    let ctrlD = document.getElementById("ctrlD");

    //Nasłuchiwanie kliknięć dotykowych
    ctrlW.addEventListener('click', (event) => {
        if (dy !== 1) { // Góra
            console.log("UP!");
            dx = 0;
            dy = -1;
        }
    });

    ctrlS.addEventListener('click', (event) => {
        if (dy !== -1) { // Dół
            dx = 0;
            dy = 1;
        }
    });

    ctrlA.addEventListener('click', (event) => {
        if (dx !== 1) { // Lewo
            dx = -1;
            dy = 0;
        }
    });

    ctrlD.addEventListener('click', (event) => {
        if (dx !== -1) { // Prawo
            dx = 1;
            dy = 0;
        }
    });
    
    gameLoop = setInterval(() => {
        updateGame();
        drawBoard();
    }, 200); // Aktualizacja co 0.2 sekundy
}

function gameOver() {
    let gameOverDisplay = document.getElementById("gameOver").style.visibility = "visible";
}

// Rozpoczęcie gry po załadowaniu strony
document.addEventListener('DOMContentLoaded', startGame);