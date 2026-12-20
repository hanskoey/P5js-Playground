const WIDTH = 400;
const HEIGHT = 400;
const GRIDSIZE = 20;
var snek;
var food;
let bgMusic, eatSound, selfHit;

let gameState = "start"; // can be: "start", "playing", "gameover"

let level = 1;
let foodsToEat = 5;
let foodsEaten = 0;
let timer = 30; // seconds
let timerStart = 0;


function setup() {
  createCanvas(WIDTH, HEIGHT);
  frameRate(5);
  timerStart = millis();
  snek = new Snake();
  food = new Food();
}

function draw() {
  background(253, 245, 170);
  drawGrid();

  if (gameState === "start") {
    showStartScreen();
    return;
  }

  if (gameState === "gameover") {
    showGameOverScreen();
    return;
  }

  // GAMEPLAY
  food.show();
  snek.start();
  snek.checkCollision();
  snek.show();

  if (snek.x === food.x && snek.y === food.y) {
    food = new Food();
    snek.total += 1;
    foodsEaten++;

    if (foodsEaten >= foodsToEat) {
      levelUp();
    }
  }

  if (snek.checkSelfCollision()) {
    gameState = "gameover";
  }

  let elapsedTime = (millis() - timerStart) / 1000;
  let timeLeft = max(0, floor(timer - elapsedTime));

  fill(0);
  textSize(16);
  textAlign(LEFT, TOP);
  text(`Level: ${level}`, 10, 10);
  text(`Time Left: ${timeLeft}s`, 10, 30);
  text(`Progress: ${foodsEaten}/${foodsToEat}`, 10, 50);

  if (timeLeft <= 0 && foodsEaten < foodsToEat) {
    gameState = "gameover";
  }
}


function drawGrid(){
  for (var x = 0; x < width; x += width / GRIDSIZE) {
		for (var y = 0; y < height; y += height / GRIDSIZE) {
			stroke(17, 63, 103);
			strokeWeight(1);
			line(x, 0, x, height);
			line(0, y, width, y);
		}
	}
}

function keyPressed() {
  if (gameState === "playing") {
    if (keyCode === UP_ARROW) {
      snek.move(0, -1);
    } else if (keyCode === DOWN_ARROW) {
      snek.move(0, 1);
    } else if (keyCode === LEFT_ARROW) {
      snek.move(-1, 0);
    } else if (keyCode === RIGHT_ARROW) {
      snek.move(1, 0);
    }
  }

  if (gameState === "gameover" && keyCode === ENTER) {
    restartGame();
  }
  if (gameState === "start" && key === 'q') {
    gameState = "playing";
    timerStart = millis(); // start timer here
  }
}

function Snake(){
  this.x = floor(random(0, WIDTH / GRIDSIZE)) * GRIDSIZE;
  this.y = floor(random(0, HEIGHT / GRIDSIZE)) * GRIDSIZE;
  this.xSpeed = 1;
  this.ySpeed = 0;
  this.body = [];
  this.total = 0;

  // SNAKE SPAWN POSITION STILL NOT RANDOMIZED
  this.start = function(){
    this.body.unshift({ x: this.x, y: this.y });
    // Move the head
    this.x += this.xSpeed*GRIDSIZE;
    this.y += this.ySpeed*GRIDSIZE;

    if (this.checkSelfCollision()) {
      this.body = this.body.slice(0, this.total);
    } else if (this.body.length > this.total) {
      this.body.pop();
    }
  }

  this.checkSelfCollision = function(){
    for (let i = 0; i < this.body.length; i++) {
      if (this.x === this.body[i].x && this.y === this.body[i].y){
        this.total = i;
        return true;
      }
    }
    return false;
  }

  this.checkCollision = function(){
    // Screen Wrapping: teleport the snake to the opposite edge
    if (this.x <= -GRIDSIZE){
      this.x = WIDTH - GRIDSIZE;
    }
    else if (this.x + GRIDSIZE > WIDTH ){
      this.x = 0;
    }
    else if (this.y <= -GRIDSIZE){
      this.y = HEIGHT - GRIDSIZE;
    }
    else if (this.y + GRIDSIZE > HEIGHT ){
      this.y = 0;
    }
  }

  this.show = function(){
    // draw the head
    fill(61, 116, 182);
    rect(this.x, this.y, GRIDSIZE, GRIDSIZE);

    // draw head eyes
    fill(0);
    ellipse(this.x + GRIDSIZE-5, this.y + 5, GRIDSIZE/5, GRIDSIZE/4);
    ellipse(this.x + GRIDSIZE-5, this.y + GRIDSIZE-5, GRIDSIZE/5, GRIDSIZE/4);
    fill(225, 68, 52);

    // draw the body by looping thru the body array to get the x n y
    for (let i = 0; i < this.body.length; i++) {
      fill(158, 202, 214);
      rect(this.body[i].x, this.body[i].y, GRIDSIZE, GRIDSIZE);
    }
  }

  this.move = function(x, y){
    this.xSpeed = x;
    this.ySpeed = y;
  }
}

function Food(){
  this.x = floor(random(0, WIDTH / GRIDSIZE)) * GRIDSIZE;
  this.y = floor(random(0, HEIGHT / GRIDSIZE)) * GRIDSIZE;

  this.show = function(){
    fill(177, 44, 0);
    rect(this.x, this.y, GRIDSIZE, GRIDSIZE);
  }
}

function levelUp() {
  level++;
  foodsToEat += 2; // progressively harder
  foodsEaten = 0;
  timer = 20 + level * 5; // reset timer (or tweak difficulty)
  timerStart = millis();
  snek = new Snake(); // optional: reset snake
  food = new Food();
}

function showGameOverScreen() {
  textAlign(CENTER, CENTER);
  textSize(32);
  fill(0);
  text("Game Over", width / 2, height / 2 - 20);

  textSize(20);
  text(`You reached Level ${level}`, width / 2, height / 2 + 20);

  textSize(16);
  text("Press ENTER to try again", width / 2, height / 2 + 60);
}

function restartGame() {
  level = 1;
  foodsToEat = 5;
  foodsEaten = 0;
  timer = 30;
  timerStart = millis();
  snek = new Snake();
  food = new Food();
  gameState = "playing";
}

function showStartScreen() {
  textAlign(CENTER, CENTER);
  textSize(48);
  fill(0);
  text("SNEK🐍", width / 2, height / 2 - 40);

  textSize(20);
  text("Press Q to Start", width / 2, height / 2 + 20);
}
