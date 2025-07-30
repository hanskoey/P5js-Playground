let jump;
let walk;
let bg;
let carrot;
let s;
var bnuy;
let foods = [];
let foodNumber = 3;
let pressedKey = {};
var WIDTH = 400;
var HEIGHT = 400;

function preload(){
  walk = loadImage('/assets/bunny_walkkk.png');
  bg = loadImage('/assets/background.jpg');
  carrot = loadImage('/assets/carrot.png');
}

function Sprite(sheet, x, y, scl){
  this.sheet = sheet;
  this.scale = scl;
  this.x = x;
  this.y = y;
  this.h = sheet.height;
  this.frame = 0;
  this.frames = sheet.width / sheet.height;
  this.direction = 'left'; // default direction
  this.vy = 0;           // vertical speed
  this.gravity = 1;      // gravity force
  this.isJumping = false;


  this.draw = function() {
    push();
    if (this.direction === 'right') {
      // flip horizontally
      translate(this.x + this.h * this.scale, this.y);
      scale(-1, 1);
    } else {
      translate(this.x, this.y);
    }

    image(
      this.sheet,
      0, 0,
      this.h * this.scale, this.h * this.scale,
      this.h * floor(this.frame), 0,
      this.h, this.h
    );

    this.frame += 0.1;
    if (this.frame > this.frames) {
      this.frame = 0;
    }
    pop();
  };

  this.move = function(s) {
    if (pressedKey.a) {
      this.x += s * -1;
      this.direction = 'left';
    } else if (pressedKey.d) {
      this.x += s * 1;
      this.direction = 'right';
    }
  };

}

function Food(){
  this.x = floor(random(0, WIDTH));
  this.y = 0;
  this.width;
  this.height;
  this.speed = random(1, 4);

  this.move = function() {
    this.y += this.speed;

    // reset to top when off-screen
    if (this.y > height) {
      this.y = 0;
      this.x = floor(random(0, WIDTH)); // maybe change x too!
    }
  };

  this.draw = function() {
    image(carrot, this.x, this.y, 40, 40);
  };
}

function keyPressed() {
  pressedKey[key] = true;

  if (key === ' ') {
    if (!bnuy.isJumping) {
      bnuy.vy = -15;         // jump strength
      bnuy.isJumping = true; // prevent double jump
    }
  }
}


function keyReleased(){
  delete pressedKey[key];
}

function setup() {
  createCanvas(WIDTH, HEIGHT);
  bnuy = new Sprite(walk, 0, 260, 0.1);
  for (let i = 0; i < foodNumber; i++) {
    foods.push(new Food());
  }
}

function draw() {
  background(bg);
  bnuy.draw();
  bnuy.move(2);

  bnuy.y += bnuy.vy;
  bnuy.vy += bnuy.gravity;

  // check ground collision
  if (bnuy.y >= 260) {        // ground level
    bnuy.y = 260;
    bnuy.vy = 0;
    bnuy.isJumping = false;
  }

  for (let i = 0; i < foods.length; i++) {
    foods[i].move();
    foods[i].draw();
  }
}