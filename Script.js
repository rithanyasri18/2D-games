const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const levelDisplay = document.getElementById("level-num");
const statusMsg = document.getElementById("status-msg");

let currentLevel = 0;
const player = { x: 20, y: 20, size: 22, speed: 18 };

// 5 Levels Configuration
const levels = [
  {
    goal: { x: 350, y: 350, size: 30 },
    obstacles: [
      { x: 100, y: 0, w: 20, h: 280, dx: 0, dy: 0 },
      { x: 240, y: 120, w: 20, h: 280, dx: 0, dy: 0 }
    ]
  },
  {
    goal: { x: 350, y: 20, size: 30 },
    obstacles: [
      { x: 90, y: 80, w: 220, h: 20, dx: 0, dy: 2 },
      { x: 90, y: 260, w: 220, h: 20, dx: 0, dy: -2 }
    ]
  },
  {
    goal: { x: 20, y: 350, size: 30 },
    obstacles: [
      { x: 0, y: 100, w: 280, h: 20, dx: 2, dy: 0 },
      { x: 120, y: 240, w: 280, h: 20, dx: -2, dy: 0 }
    ]
  },
  {
    goal: { x: 350, y: 350, size: 30 },
    obstacles: [
      { x: 100, y: 50, w: 20, h: 200, dx: 0, dy: 3 },
      { x: 200, y: 150, w: 20, h: 200, dx: 0, dy: -3 },
      { x: 300, y: 50, w: 20, h: 200, dx: 0, dy: 3 }
    ]
  },
  {
    goal: { x: 185, y: 185, size: 30 },
    obstacles: [
      { x: 80, y: 80, w: 240, h: 18, dx: 2.5, dy: 0 },
      { x: 80, y: 300, w: 240, h: 18, dx: -2.5, dy: 0 },
      { x: 80, y: 80, w: 18, h: 240, dx: 0, dy: 2.5 },
      { x: 300, y: 80, w: 18, h: 240, dx: 0, dy: -2.5 }
    ]
  }
];

function resetPlayer() {
  player.x = 20;
  player.y = 20;
}

function movePlayer(dx, dy) {
  player.x = Math.max(0, Math.min(canvas.width - player.size, player.x + dx));
  player.y = Math.max(0, Math.min(canvas.height - player.size, player.y + dy));
}

// Keyboard controls
window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp") movePlayer(0, -player.speed);
  if (e.key === "ArrowDown") movePlayer(0, player.speed);
  if (e.key === "ArrowLeft") movePlayer(-player.speed, 0);
  if (e.key === "ArrowRight") movePlayer(player.speed, 0);
});

// Touch controls
document.getElementById("up-btn").onclick = () => movePlayer(0, -player.speed);
document.getElementById("down-btn").onclick = () => movePlayer(0, player.speed);
document.getElementById("left-btn").onclick = () => movePlayer(-player.speed, 0);
document.getElementById("right-btn").onclick = () => movePlayer(player.speed, 0);

function checkCollision(rect1, rect2) {
  return (
    rect1.x < rect2.x + rect2.w &&
    rect1.x + rect1.size > rect2.x &&
    rect1.y < rect2.y + rect2.h &&
    rect1.y + rect1.size > rect2.y
  );
}

function update() {
  const level = levels[currentLevel];

  level.obstacles.forEach((obs) => {
    obs.x += obs.dx;
    obs.y += obs.dy;

    if (obs.x <= 0 || obs.x + obs.w >= canvas.width) obs.dx *= -1;
    if (obs.y <= 0 || obs.y + obs.h >= canvas.height) obs.dy *= -1;

    if (checkCollision(player, obs)) {
      statusMsg.textContent = "Hit an obstacle! Restarting level...";
      resetPlayer();
    }
  });

  // Check Goal
  const g = level.goal;
  if (
    player.x < g.x + g.size &&
    player.x + player.size > g.x &&
    player.y < g.y + g.size &&
    player.y + player.size > g.y
  ) {
    currentLevel++;
    if (currentLevel >= levels.length) {
      alert("Congratulations! You completed all 5 levels!");
      currentLevel = 0;
    }
    levelDisplay.textContent = currentLevel + 1;
    statusMsg.textContent = `Level ${currentLevel + 1} started!`;
    resetPlayer();
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const level = levels[currentLevel];

  // Draw Goal
  ctx.fillStyle = "#00e676";
  ctx.fillRect(level.goal.x, level.goal.y, level.goal.size, level.goal.size);

  // Draw Obstacles
  ctx.fillStyle = "#2979ff";
  level.obstacles.forEach((obs) => {
    ctx.fillRect(obs.x, obs.y, obs.w, obs.h);
  });

  // Draw Player
  ctx.fillStyle = "#ff1744";
  ctx.fillRect(player.x, player.y, player.size, player.size);
}

function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

gameLoop();
