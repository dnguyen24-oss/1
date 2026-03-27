const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const livesEl = document.getElementById('lives');
const levelEl = document.getElementById('level');
const messageEl = document.getElementById('message');

const CELL = 20;
const COLS = 28;
const ROWS = 31;

// 0=empty, 1=wall, 2=dot, 3=power, 4=empty(no dot)
const BASE_MAP = [
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,2,2,2,2,2,2,2,2,2,2,2,2,1,1,2,2,2,2,2,2,2,2,2,2,2,2,1],
  [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
  [1,3,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,3,1],
  [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
  [1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1],
  [1,2,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,2,1],
  [1,2,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,2,1],
  [1,2,2,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,2,2,1],
  [1,1,1,1,1,1,2,1,1,1,1,1,4,1,1,4,1,1,1,1,1,2,1,1,1,1,1,1],
  [1,1,1,1,1,1,2,1,1,1,1,1,4,1,1,4,1,1,1,1,1,2,1,1,1,1,1,1],
  [1,1,1,1,1,1,2,1,1,4,4,4,4,4,4,4,4,4,4,1,1,2,1,1,1,1,1,1],
  [1,1,1,1,1,1,2,1,1,4,1,1,1,4,4,1,1,1,4,1,1,2,1,1,1,1,1,1],
  [1,1,1,1,1,1,2,1,1,4,1,4,4,4,4,4,4,1,4,1,1,2,1,1,1,1,1,1],
  [4,4,4,4,4,4,2,4,4,4,1,4,4,4,4,4,4,1,4,4,4,2,4,4,4,4,4,4],
  [1,1,1,1,1,1,2,1,1,4,1,4,4,4,4,4,4,1,4,1,1,2,1,1,1,1,1,1],
  [1,1,1,1,1,1,2,1,1,4,1,1,1,1,1,1,1,1,4,1,1,2,1,1,1,1,1,1],
  [1,1,1,1,1,1,2,1,1,4,4,4,4,4,4,4,4,4,4,1,1,2,1,1,1,1,1,1],
  [1,1,1,1,1,1,2,1,1,4,1,1,1,1,1,1,1,1,4,1,1,2,1,1,1,1,1,1],
  [1,1,1,1,1,1,2,1,1,4,1,1,1,1,1,1,1,1,4,1,1,2,1,1,1,1,1,1],
  [1,2,2,2,2,2,2,2,2,2,2,2,2,1,1,2,2,2,2,2,2,2,2,2,2,2,2,1],
  [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
  [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
  [1,3,2,2,1,1,2,2,2,2,2,2,2,4,4,2,2,2,2,2,2,2,1,1,2,2,3,1],
  [1,1,1,2,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,2,1,1,1],
  [1,1,1,2,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,2,1,1,1],
  [1,2,2,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,2,2,1],
  [1,2,1,1,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,1,1,2,1],
  [1,2,1,1,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,1,1,2,1],
  [1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
];

// Ghost house entrance rows/cols
const GHOST_HOUSE_ROWS = [12, 13, 14, 15];
const GHOST_HOUSE_COLS = [11, 12, 13, 14, 15, 16];

const DIRS = {
  LEFT:  { dx: -1, dy:  0 },
  RIGHT: { dx:  1, dy:  0 },
  UP:    { dx:  0, dy: -1 },
  DOWN:  { dx:  0, dy:  1 },
};

const GHOST_COLORS = ['#ff0000', '#ffb8ff', '#00ffff', '#ffb852'];
const GHOST_NAMES  = ['Blinky', 'Pinky', 'Inky', 'Clyde'];
const GHOST_START  = [
  { col: 13, row: 11 },
  { col: 13, row: 13 },
  { col: 11, row: 13 },
  { col: 15, row: 13 },
];

let map, pacman, ghosts, score, lives, level, state, totalDots;
let frightenTimer = 0;
let animFrame = 0;
let lastTime = 0;
let inputDir = null;
let nextDir = null;

// ─── State machine ──────────────────────────────────────────────
// 'idle' | 'playing' | 'dying' | 'levelclear' | 'gameover'
state = 'idle';

function cloneMap() {
  return BASE_MAP.map(row => [...row]);
}

function countDots(m) {
  let n = 0;
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++)
      if (m[r][c] === 2 || m[r][c] === 3) n++;
  return n;
}

function initGame() {
  map = cloneMap();
  totalDots = countDots(map);
  score = 0;
  lives = 3;
  level = 1;
  frightenTimer = 0;
  updateHUD();
  resetActors();
  state = 'playing';
  messageEl.textContent = '';
}

function resetActors() {
  pacman = {
    col: 13.5, row: 23,
    dir: DIRS.LEFT,
    nextDir: DIRS.LEFT,
    mouthAngle: 0.25,
    mouthDir: 1,
    dead: false,
    deathFrame: 0,
  };
  ghosts = GHOST_NAMES.map((name, i) => ({
    name,
    col: GHOST_START[i].col + 0.5,
    row: GHOST_START[i].row + 0.5,
    dir: DIRS.LEFT,
    color: GHOST_COLORS[i],
    frightened: false,
    eaten: false,
    inHouse: i > 0,
    exitTimer: i * 120,
    flashTimer: 0,
  }));
}

// ─── Collision helpers ───────────────────────────────────────────
function isWall(col, row) {
  const c = Math.floor(col), r = Math.floor(row);
  if (r < 0 || r >= ROWS) return false;
  const cc = ((c % COLS) + COLS) % COLS;
  return map[r][cc] === 1;
}

function canMove(col, row, dir, radius = 0.4) {
  const nc = col + dir.dx * radius;
  const nr = row + dir.dy * radius;
  // check four corners in movement direction
  const offsets = [-radius * 0.9, radius * 0.9];
  for (const off of offsets) {
    let tc = nc + (dir.dy !== 0 ? off : 0);
    let tr = nr + (dir.dx !== 0 ? off : 0);
    if (isWall(tc, tr)) return false;
  }
  return true;
}

function centerSnap(col, row, dir) {
  // Snap perpendicular axis to grid center for smoother turning
  if (dir.dx !== 0) row = Math.round(row);
  if (dir.dy !== 0) col = Math.round(col);
  return { col, row };
}

// ─── Update ──────────────────────────────────────────────────────
const PACMAN_SPEED = 0.1;
const GHOST_SPEED  = 0.085;
const FRIGHTENED_SPEED = 0.05;
const FRIGHTEN_DURATION = 420; // frames ~7s at 60fps

function update(dt) {
  animFrame++;

  if (frightenTimer > 0) {
    frightenTimer--;
    if (frightenTimer === 0) {
      ghosts.forEach(g => { g.frightened = false; g.eaten = false; });
    }
  }

  movePacman();
  checkDotEat();
  moveGhosts();
  checkGhostCollision();

  if (totalDots <= 0) {
    state = 'levelclear';
    messageEl.textContent = 'LEVEL CLEAR!';
    setTimeout(() => nextLevel(), 2000);
  }
}

function movePacman() {
  // Try to turn in nextDir
  const snapped = centerSnap(pacman.col, pacman.row, pacman.nextDir);
  if (canMove(snapped.col, snapped.row, pacman.nextDir)) {
    pacman.dir = pacman.nextDir;
    pacman.col = snapped.col;
    pacman.row = snapped.row;
  }

  if (canMove(pacman.col, pacman.row, pacman.dir)) {
    pacman.col += pacman.dir.dx * PACMAN_SPEED;
    pacman.row += pacman.dir.dy * PACMAN_SPEED;
  }

  // Wrap tunnel
  if (pacman.col < -0.5) pacman.col = COLS - 0.5;
  if (pacman.col > COLS - 0.5) pacman.col = -0.5;

  // Mouth animation
  pacman.mouthAngle += 0.05 * pacman.mouthDir;
  if (pacman.mouthAngle >= 0.25) pacman.mouthDir = -1;
  if (pacman.mouthAngle <= 0.02) pacman.mouthDir = 1;
}

function checkDotEat() {
  const c = Math.round(pacman.col);
  const r = Math.round(pacman.row);
  if (r < 0 || r >= ROWS || c < 0 || c >= COLS) return;
  const cell = map[r][c];
  if (cell === 2) {
    map[r][c] = 4;
    score += 10;
    totalDots--;
    updateHUD();
  } else if (cell === 3) {
    map[r][c] = 4;
    score += 50;
    totalDots--;
    frightenTimer = FRIGHTEN_DURATION;
    ghosts.forEach(g => {
      if (!g.eaten) { g.frightened = true; g.dir = { dx: -g.dir.dx, dy: -g.dir.dy }; }
    });
    updateHUD();
  }
}

function ghostTarget(ghost) {
  // Scatter mode corners
  const scatterTargets = [
    { col: 25, row: 0 }, { col: 2, row: 0 },
    { col: 27, row: 35 }, { col: 0, row: 35 },
  ];
  const idx = ghosts.indexOf(ghost);
  if (frightenTimer > 0 && ghost.frightened) {
    // Random wander
    return { col: Math.random() * COLS, row: Math.random() * ROWS };
  }
  // Chase pac-man (simplified: all chase directly)
  return { col: pacman.col, row: pacman.row };
}

function moveGhosts() {
  ghosts.forEach((ghost, idx) => {
    if (ghost.inHouse) {
      ghost.exitTimer--;
      if (ghost.exitTimer <= 0) {
        ghost.inHouse = false;
        ghost.col = 13.5;
        ghost.row = 11;
        ghost.dir = DIRS.LEFT;
      }
      return;
    }

    const speed = ghost.frightened ? FRIGHTENED_SPEED : GHOST_SPEED * (1 + (level - 1) * 0.05);

    // At intersection, choose best direction
    const atCol = Math.abs(ghost.col - Math.round(ghost.col)) < speed * 1.5;
    const atRow = Math.abs(ghost.row - Math.round(ghost.row)) < speed * 1.5;

    if (atCol && atRow) {
      // Snap to grid
      ghost.col = Math.round(ghost.col);
      ghost.row = Math.round(ghost.row);

      const target = ghostTarget(ghost);
      const opposite = { dx: -ghost.dir.dx, dy: -ghost.dir.dy };
      const options = Object.values(DIRS).filter(d =>
        !(d.dx === opposite.dx && d.dy === opposite.dy) &&
        canMove(ghost.col, ghost.row, d, 0.45) &&
        !isGhostHouseWall(ghost.col + d.dx, ghost.row + d.dy)
      );

      if (options.length > 0) {
        if (ghost.frightened) {
          ghost.dir = options[Math.floor(Math.random() * options.length)];
        } else {
          // Pick direction closest to target
          ghost.dir = options.reduce((best, d) => {
            const nc = ghost.col + d.dx;
            const nr = ghost.row + d.dy;
            const dist = Math.hypot(nc - target.col, nr - target.row);
            const bestDist = Math.hypot(
              ghost.col + best.dx - target.col,
              ghost.row + best.dy - target.row
            );
            return dist < bestDist ? d : best;
          }, options[0]);
        }
      }
    }

    ghost.col += ghost.dir.dx * speed;
    ghost.row += ghost.dir.dy * speed;

    // Wrap tunnel
    if (ghost.col < -0.5) ghost.col = COLS - 0.5;
    if (ghost.col > COLS - 0.5) ghost.col = -0.5;
  });
}

function isGhostHouseWall(col, row) {
  // Prevent ghosts re-entering the house after exiting
  return false;
}

let eatCombo = 0;
function checkGhostCollision() {
  ghosts.forEach(ghost => {
    if (ghost.inHouse) return;
    const dist = Math.hypot(pacman.col - ghost.col, pacman.row - ghost.row);
    if (dist < 0.8) {
      if (ghost.frightened && !ghost.eaten) {
        ghost.eaten = true;
        ghost.frightened = false;
        eatCombo++;
        score += 200 * Math.pow(2, eatCombo - 1);
        updateHUD();
        // Send ghost back to house
        ghost.inHouse = true;
        ghost.exitTimer = 180;
        ghost.col = 13.5;
        ghost.row = 13.5;
      } else if (!ghost.frightened && !ghost.eaten) {
        killPacman();
      }
    }
  });
}

function killPacman() {
  if (state !== 'playing') return;
  state = 'dying';
  lives--;
  updateHUD();
  messageEl.textContent = lives > 0 ? 'READY!' : 'GAME OVER';
  setTimeout(() => {
    if (lives <= 0) {
      state = 'gameover';
      messageEl.textContent = 'GAME OVER – Press ENTER';
    } else {
      frightenTimer = 0;
      eatCombo = 0;
      resetActors();
      state = 'playing';
      messageEl.textContent = '';
    }
  }, 2000);
}

function nextLevel() {
  level++;
  map = cloneMap();
  totalDots = countDots(map);
  frightenTimer = 0;
  eatCombo = 0;
  resetActors();
  state = 'playing';
  messageEl.textContent = '';
  updateHUD();
}

function updateHUD() {
  scoreEl.textContent = score;
  livesEl.textContent = lives;
  levelEl.textContent = level;
}

// ─── Rendering ───────────────────────────────────────────────────
function drawMap() {
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const x = c * CELL, y = r * CELL;
      const cell = map[r][c];
      if (cell === 1) {
        ctx.fillStyle = '#1a1aff';
        ctx.fillRect(x, y, CELL, CELL);
        // Inner highlight
        ctx.fillStyle = '#0000cc';
        ctx.fillRect(x + 1, y + 1, CELL - 2, CELL - 2);
      } else if (cell === 2) {
        ctx.fillStyle = '#000';
        ctx.fillRect(x, y, CELL, CELL);
        ctx.fillStyle = '#ffb897';
        ctx.beginPath();
        ctx.arc(x + CELL / 2, y + CELL / 2, 2, 0, Math.PI * 2);
        ctx.fill();
      } else if (cell === 3) {
        ctx.fillStyle = '#000';
        ctx.fillRect(x, y, CELL, CELL);
        ctx.fillStyle = '#ffb897';
        ctx.beginPath();
        ctx.arc(x + CELL / 2, y + CELL / 2, 5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = '#000';
        ctx.fillRect(x, y, CELL, CELL);
      }
    }
  }
  // Draw ghost house door
  ctx.strokeStyle = '#ffb8ff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(11 * CELL, 12.5 * CELL);
  ctx.lineTo(17 * CELL, 12.5 * CELL);
  ctx.stroke();
}

function drawPacman() {
  const x = pacman.col * CELL + CELL / 2;
  const y = pacman.row * CELL + CELL / 2;
  const r = CELL / 2 - 1;

  let angle = 0;
  if (pacman.dir === DIRS.RIGHT) angle = 0;
  else if (pacman.dir === DIRS.LEFT) angle = Math.PI;
  else if (pacman.dir === DIRS.UP) angle = -Math.PI / 2;
  else if (pacman.dir === DIRS.DOWN) angle = Math.PI / 2;

  const mouth = pacman.mouthAngle * Math.PI;

  if (state === 'dying') {
    // Death animation: mouth opens fully
    pacman.deathFrame = (pacman.deathFrame || 0) + 1;
    const open = Math.min(pacman.deathFrame / 60, 1) * Math.PI;
    ctx.fillStyle = '#ff0';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.arc(x, y, r, open, 2 * Math.PI - open);
    ctx.closePath();
    ctx.fill();
    return;
  }

  ctx.fillStyle = '#ff0';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.arc(x, y, r, angle + mouth, angle + 2 * Math.PI - mouth);
  ctx.closePath();
  ctx.fill();
}

function drawGhost(ghost) {
  const x = ghost.col * CELL;
  const y = ghost.row * CELL;
  const cx = x + CELL / 2;
  const cy = y + CELL / 2;
  const r = CELL / 2 - 1;

  let color = ghost.color;
  if (ghost.frightened) {
    const flashing = frightenTimer < 120 && Math.floor(animFrame / 8) % 2 === 0;
    color = flashing ? '#fff' : '#0000ff';
  }
  if (ghost.eaten) return; // invisible when eaten (returning to house)

  // Body
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(cx, cy - 2, r, Math.PI, 0);
  // Wavy bottom
  const bY = cy - 2 + r;
  const w = CELL / 3;
  ctx.lineTo(cx + r, bY);
  ctx.lineTo(cx + r - w * 0.5, bY - 4);
  ctx.lineTo(cx + r - w, bY);
  ctx.lineTo(cx + r - w * 1.5, bY - 4);
  ctx.lineTo(cx, bY);
  ctx.lineTo(cx - w * 0.5, bY - 4);
  ctx.lineTo(cx - r + w, bY);
  ctx.lineTo(cx - r + w * 0.5, bY - 4);
  ctx.lineTo(cx - r, bY);
  ctx.closePath();
  ctx.fill();

  if (!ghost.frightened) {
    // Eyes
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(cx - 3, cy - 3, 3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 3, cy - 3, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#00f';
    ctx.beginPath(); ctx.arc(cx - 3 + ghost.dir.dx, cy - 3 + ghost.dir.dy, 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 3 + ghost.dir.dx, cy - 3 + ghost.dir.dy, 1.5, 0, Math.PI * 2); ctx.fill();
  } else {
    // Frightened face
    ctx.fillStyle = '#ffb8ff';
    ctx.beginPath(); ctx.arc(cx - 3, cy - 2, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 3, cy - 2, 2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffb8ff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx - 4, cy + 2);
    ctx.lineTo(cx - 2, cy + 1);
    ctx.lineTo(cx, cy + 2);
    ctx.lineTo(cx + 2, cy + 1);
    ctx.lineTo(cx + 4, cy + 2);
    ctx.stroke();
  }
}

function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawMap();
  ghosts.forEach(drawGhost);
  drawPacman();
}

// ─── Game loop ───────────────────────────────────────────────────
function loop(ts) {
  if (state === 'playing') update(ts - lastTime);
  render();
  lastTime = ts;
  requestAnimationFrame(loop);
}

// ─── Input ───────────────────────────────────────────────────────
document.addEventListener('keydown', e => {
  const key = e.key;

  if (key === 'Enter') {
    if (state === 'idle' || state === 'gameover') {
      initGame();
      return;
    }
  }

  const dirMap = {
    ArrowLeft: DIRS.LEFT, a: DIRS.LEFT, A: DIRS.LEFT,
    ArrowRight: DIRS.RIGHT, d: DIRS.RIGHT, D: DIRS.RIGHT,
    ArrowUp: DIRS.UP, w: DIRS.UP, W: DIRS.UP,
    ArrowDown: DIRS.DOWN, s: DIRS.DOWN, S: DIRS.DOWN,
  };
  if (dirMap[key]) {
    e.preventDefault();
    if (pacman) pacman.nextDir = dirMap[key];
  }
});

// ─── Boot ────────────────────────────────────────────────────────
map = cloneMap();
totalDots = countDots(map);
score = 0; lives = 3; level = 1;
pacman = { col: 13.5, row: 23, dir: DIRS.LEFT, nextDir: DIRS.LEFT, mouthAngle: 0.25, mouthDir: 1, deathFrame: 0 };
ghosts = GHOST_NAMES.map((name, i) => ({
  name, col: GHOST_START[i].col + 0.5, row: GHOST_START[i].row + 0.5,
  dir: DIRS.LEFT, color: GHOST_COLORS[i],
  frightened: false, eaten: false, inHouse: i > 0, exitTimer: i * 120,
}));
updateHUD();
requestAnimationFrame(loop);
