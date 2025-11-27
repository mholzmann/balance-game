function setup() {
  createCanvas(500, 500);
}

function y(x) {
  return 400 - steigung / 1000 * (x - 250);
}






let ballX = 250;
let steigung = 0;

function draw() {
  background(220);

  if (keyIsDown(LEFT_ARROW)) {
    steigung++;
  } 
  
  if (keyIsDown(RIGHT_ARROW)) {
    steigung--;
  }
  
  if (steigung > 0) {
    ballX--;
  }
  
  if (steigung < 0) {
    ballX++;
  }
  
  line(0, y(0), 500, y(500));
  circle(ballX, y(ballX) - 25, 50);
}