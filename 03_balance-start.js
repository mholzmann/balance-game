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
  
  // Challenge 1: Verringere die Steigung, wenn auf den rechten Pfeil gedrückt wird


  // Challenge 2: Bewege den Ball bei positiver Steigung nach links


  // Challenge 3: Bewege den Ball bei negativer Steigung nach rechts
  

  line(0, y(0), 500, y(500));
  circle(ballX, y(ballX) - 25, 50);

}