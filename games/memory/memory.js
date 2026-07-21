const colors = ['#FF5733', '#33FF57', '#5733FF', '#FFFF33', '#33FFFF', '#FF33FF', '#FF5733', '#33FF57'];

let score = 0;
let flippedCards = [];
let timer;
let timeLeft = 60;

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function createGameBoard() {
  const gameBoard = document.getElementById('game-board');
  const shuffledColors = shuffle([...colors, ...colors]);

  for (let color of shuffledColors) {
    const card = document.createElement('div');
    card.classList.add('memory-card');
    //card.style.backgroundColor = color;
    card.setAttribute('hiddenColor', color);
    card.addEventListener('click', flipCard);
    gameBoard.appendChild(card);
  }
}

function flipCard() {
  if (flippedCards.length < 2 && !this.classList.contains('flipped')) {
    this.classList.add('flipped');
    this.style.backgroundColor = this.getAttribute("hiddenColor");
    flippedCards.push(this);
    
    if (flippedCards.length === 2) {
      checkMatch();
    }
  }
}

function checkMatch() {
  const [firstCard, secondCard] = flippedCards;
  if (firstCard.getAttribute("hiddenColor") === secondCard.getAttribute("hiddenColor")) {
    score += 10;
    document.getElementById('score').innerText = `Score: ${score}`;
    flippedCards = [];
    checkWin();
  } else {
    setTimeout(() => {
      firstCard.classList.remove('flipped');
      secondCard.classList.remove('flipped');
      firstCard.style.backgroundColor = "";
      secondCard.style.backgroundColor = "";
      flippedCards = [];
    }, 1000);
  }
}

function checkWin() {
  if (document.querySelectorAll('.flipped').length === colors.length * 2) {
    clearInterval(timer);
    document.getElementById('game-board').innerHTML = '<div id="end-message">Koniec gry</div>';
  }
}

function countdown() {
  timer = setInterval(() => {
    timeLeft--;
    document.getElementById('timer').innerText = `Time Left: ${timeLeft}`;
    if (timeLeft === 0) {
      clearInterval(timer);
      document.getElementById('game-board').innerHTML = '<div id="end-message">Koniec gry</div>';
    }
  }, 1000);
}

function startGame() {
  createGameBoard();
  countdown();
}

document.addEventListener('DOMContentLoaded', startGame);