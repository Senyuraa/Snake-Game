const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const box = 20; 
let snake;
let direction;
let food;   
let score; 
let game;   
let running = false;

const scoreEl = document.getElementById("score"); 

document.addEventListener("keydown", control);
document.getElementById("start").addEventListener("click", startGame);
document.getElementById("restart").addEventListener("click", resetGame);

function startGame() { 
  if (running) return;
  running = true;
  game = setInterval(draw, 120);
}

function resetGame() {
  clearInterval(game);
  running = false;
  init();
}

function init() {
  snake = [{ x: 200, y: 200 }];
  direction = "RIGHT";
  food = spawnFood();
  score = 1;
  scoreEl.textContent = score;
  draw();
}

function spawnFood() {
  return {
    x: Math.floor(Math.random() * (canvas.width / box)) * box,
    y: Math.floor(Math.random() * (canvas.height / box)) * box,
  };
}

function control(e) {
  const key = e.key.toLowerCase();

  if ((key === "arrowup" || key === "w") && direction !== "DOWN")
    direction = "UP";
  else if ((key === "arrowdown" || key === "s") && direction !== "UP")
    direction = "DOWN";
  else if ((key === "arrowleft" || key === "a") && direction !== "RIGHT")
    direction = "LEFT";
  else if ((key === "arrowright" || key === "d") && direction !== "LEFT")
    direction = "RIGHT";
}

function drawSnakePart(part, index) {
  ctx.fillStyle = index === 0 ? "#7da37a" : "#9fbc9f";
  ctx.beginPath();
  ctx.roundRect(part.x, part.y, box, box, 6);
  ctx.fill();

  if (index === 0) {
    ctx.fillStyle = "#1b1b1b";
    ctx.fillRect(part.x + 5, part.y + 5, 3, 3);
    ctx.fillRect(part.x + 12, part.y + 5, 3, 3);
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // apple 🍎
  ctx.fillStyle = "#b33939";
  ctx.beginPath();
  ctx.arc(food.x + 10, food.y + 12, 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255,255,255,0.3)";
  ctx.beginPath();
  ctx.arc(food.x + 13, food.y + 9, 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#5a3e2b";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(food.x + 10, food.y + 2);
  ctx.lineTo(food.x + 10, food.y + 6);
  ctx.stroke();

  snake.forEach(drawSnakePart);

  let head = { ...snake[0] };

  if (direction === "UP") head.y -= box;
  if (direction === "DOWN") head.y += box;
  if (direction === "LEFT") head.x -= box;
  if (direction === "RIGHT") head.x += box;

  if (
    head.x < 0 ||
    head.y < 0 ||
    head.x >= canvas.width ||
    head.y >= canvas.height ||
    snake.some(s => s.x === head.x && s.y === head.y)
  ) {
    clearInterval(game);
    running = false;
    alert("Game Over | Score: " + score);
    return;
  }

  if (head.x === food.x && head.y === food.y) {
    score++;
    scoreEl.textContent = score;
    food = spawnFood();
  } else {
    snake.pop();
  }

  snake.unshift(head);
}

init();










