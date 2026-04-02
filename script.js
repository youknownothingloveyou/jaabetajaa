const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let player = {
  x: 50,
  y: 220,
  width: 40,
  height: 40,
  vy: 0,
  gravity: 0.6,
  jump: -12,
  grounded: true
};

let obstacles = [];
let score = 0;
let gameOver = false;
let frames = 0;

const jumpSound = document.getElementById("jumpSound");

// 🎨 CUSTOM CHARACTER (change emoji or use image)
function drawPlayer() {
  ctx.font = "30px Arial";
  ctx.fillText("😎", player.x, player.y);
}

function updatePlayer() {
  player.vy += player.gravity;
  player.y += player.vy;

  if (player.y >= 220) {
    player.y = 220;
    player.vy = 0;
    player.grounded = true;
  }
}

// obstacles
function createObstacle() {
  if (frames % 90 === 0) {
    obstacles.push({
      x: canvas.width,
      y: 240,
      width: 20,
      height: 40
    });
  }
}

function drawObstacles() {
  ctx.fillStyle = "black";
  obstacles.forEach(obs => {
    ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
  });
}

function updateObstacles() {
  obstacles.forEach(obs => {
    obs.x -= 6;

    // collision
    if (
      player.x < obs.x + obs.width &&
      player.x + player.width > obs.x &&
      player.y < obs.y + obs.height &&
      player.y + player.height > obs.y
    ) {
      gameOver = true;
    }

    if (obs.x + obs.width < 0) {
      score++;
    }
  });

  obstacles = obstacles.filter(obs => obs.x > -50);
}

// ground
function drawGround() {
  ctx.beginPath();
  ctx.moveTo(0, 260);
  ctx.lineTo(canvas.width, 260);
  ctx.stroke();
}

// score
function drawScore() {
  ctx.fillStyle = "black";
  ctx.font = "20px Arial";
  ctx.fillText("Score: " + score, 650, 30);
}

// controls
function jump() {
  if (player.grounded) {
    player.vy = player.jump;
    player.grounded = false;
    jumpSound.play();
  }
}

document.addEventListener("keydown", (e) => {
  if (e.code === "Space") jump();
});

document.addEventListener("click", jump);

// game loop
function gameLoop() {
  if (gameOver) {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "white";
    ctx.font = "40px Arial";
    ctx.fillText("GAME OVER", 250, 150);
    ctx.fillText("Score: " + score, 300, 200);
    return;
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawGround();
  drawPlayer();
  drawObstacles();

  updatePlayer();
  createObstacle();
  updateObstacles();

  drawScore();

  frames++;
  requestAnimationFrame(gameLoop);
}

gameLoop();
