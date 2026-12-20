// ----- Constants -----
const WIDTH = 400;
const HEIGHT = 400;
const GROUND_Y = 260;
const MOVE_SPEED = 2;
const JUMP_STRENGTH = -15;
const GRAVITY = 1;
const CARROT_SIZE = 40;
const CARROT_COUNT = 3;
const START_LIVES = 3;

// ----- Assets and state -----
let walk;
let bg;
let carrot;
let bnuy;
let foods = [];
let score = 0;
let lives = START_LIVES;
let gameOver = false;

function preload() {
  walk = loadImage('/assets/bunny_walkkk.png');
  bg = loadImage('/assets/background.jpg');
  carrot = loadImage('/assets/carrot.png');
}

// ----- Bunny -----
function Sprite(sheet, x, y, scl) {
  this.sheet = sheet;
  this.scale = scl;
  this.x = x;
  this.y = y;
  this.h = sheet.height;
  this.size = this.h * this.scale;
  this.frame = 0;
  this.frames = sheet.width / sheet.height;
  this.direction = 'left';
  this.vy = 0;
  this.isJumping = false;
  this.isMoving = false;

  this.update = function () {
    // Horizontal movement from held keys
    this.isMoving = false;
    if (keyIsDown(65)) { // A
      this.x -= MOVE_SPEED;
      this.direction = 'left';
      this.isMoving = true;
    } else if (keyIsDown(68)) { // D
      this.x += MOVE_SPEED;
      this.direction = 'right';
      this.isMoving = true;
    }
    this.x = constrain(this.x, 0, WIDTH - this.size);

    // Vertical physics
    this.vy += GRAVITY;
    this.y += this.vy;
    if (this.y >= GROUND_Y) {
      this.y = GROUND_Y;
      this.vy = 0;
      this.isJumping = false;
    }

    // Only advance the walk animation while moving
    if (this.isMoving && !this.isJumping) {
      this.frame += 0.1;
      if (this.frame > this.frames) {
        this.frame = 0;
      }
    }
  };

  this.jump = function () {
    if (!this.isJumping) {
      this.vy = JUMP_STRENGTH;
      this.isJumping = true;
    }
  };

  this.draw = function () {
    push();
    if (this.direction === 'right') {
      translate(this.x + this.size, this.y);
      scale(-1, 1);
    } else {
      translate(this.x, this.y);
    }
    image(
      this.sheet,
      0, 0,
      this.size, this.size,
      this.h * floor(this.frame), 0,
      this.h, this.h
    );
    pop();
  };

  this.getBounds = function () {
    return { x: this.x, y: this.y, w: this.size, h: this.size };
  };
}

// ----- Carrots -----
function Food() {
  this.size = CARROT_SIZE;

  this.reset = function (initial = false) {
    this.x = random(0, WIDTH - this.size);
    this.y = initial ? random(-300, 0) : -this.size;
    this.speed = random(1, 4);
  };

  this.update = function () {
    this.y += this.speed;
    if (this.y > HEIGHT) {
      this.reset();
    }
  };

  this.draw = function () {
    image(carrot, this.x, this.y, this.size, this.size);
  };

  this.getBounds = function () {
    return { x: this.x, y: this.y, w: this.size, h: this.size };
  };

  this.reset(true);
}

// ----- Helpers -----
function overlaps(a, b) {
  return a.x < b.x + b.w &&
         a.x + a.w > b.x &&
         a.y < b.y + b.h &&
         a.y + a.h > b.y;
}

function resetGame() {
  score = 0;
  lives = START_LIVES;
  gameOver = false;
  bnuy = new Sprite(walk, 0, GROUND_Y, 0.1);
  foods = [];
  for (let i = 0; i < CARROT_COUNT; i++) {
    foods.push(new Food());
  }
}

// ----- Input -----
function keyPressed() {
  if (gameOver) {
    if (key === 'r' || key === 'R') resetGame();
    return;
  }
  if (key === ' ') {
    bnuy.jump();
    return false; // stop the page from scrolling
  }
}

// ----- p5 lifecycle -----
function setup() {
  createCanvas(WIDTH, HEIGHT);
  resetGame();
}

function draw() {
  background(bg);

  if (gameOver) {
    drawGameOver();
    return;
  }

  bnuy.update();
  bnuy.draw();

  const bunnyBox = bnuy.getBounds();

  for (let f of foods) {
    f.update();
    f.draw();

    if (overlaps(bunnyBox, f.getBounds())) {
      score++;
      f.reset();
    }
  }

  drawHUD();
}

function drawHUD() {
  fill(0);
  noStroke();
  textSize(20);
  textAlign(LEFT, TOP);
  text('Carrots: ' + score, 10, 10);
  text('Lives: ' + lives, 10, 35);
}

function drawGameOver() {
  fill(0, 150);
  rect(0, 0, WIDTH, HEIGHT);
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(32);
  text('Game Over', WIDTH / 2, HEIGHT / 2 - 30);
  textSize(20);
  text('Carrots: ' + score, WIDTH / 2, HEIGHT / 2);
  text('Press R to restart', WIDTH / 2, HEIGHT / 2 + 35);
}