const circle = document.getElementById('circle');
const scoreDisplay = document.getElementById('score');
const messageDisplay = document.getElementById('message');
const startBtn = document.getElementById('startBtn');
const gameArea = document.getElementById('game-area');

let score = 0;
let gameInterval;
let gameActive = false;

// Circle joyini tasodifiy o'zgartirish
function randomPosition() {
  const maxX = gameArea.clientWidth - circle.clientWidth;
  const maxY = gameArea.clientHeight - circle.clientHeight;
  const x = Math.floor(Math.random() * maxX);
  const y = Math.floor(Math.random() * maxY);
  circle.style.left = x + 'px';
  circle.style.top = y + 'px';
}

function startGame() {
  if (gameActive) return;
  score = 0;
  scoreDisplay.textContent = `Ball: ${score}`;
  messageDisplay.textContent = '';
  gameActive = true;
  circle.style.display = 'block';
  randomPosition();
  // Circle har 1 soniyada joyini o'zgartiradi
  gameInterval = setInterval(randomPosition, 1000);
}

circle.addEventListener('click', () => {
  if (!gameActive) return;
  score += 1;
  scoreDisplay.textContent = `Ball: ${score}`;
  messageDisplay.textContent = `Siz 1 ball oldingiz!`;
  randomPosition();
});

startBtn.addEventListener('click', startGame);