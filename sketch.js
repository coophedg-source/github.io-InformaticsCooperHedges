let circleSize = 10;
let mouseX= 200
let mouseY= 200

function setup() {
  createCanvas(400, 400);
  noStroke();
}

function draw() {
  background(230, 100, 0);
  circle(250,200,0);
  
  // Draw a circle centered at the mouse position
  fill(mouseX, mouseY, 200);
  circle(mouseX, mouseY, circleSize);
  
  // Grow the circle size over time, resetting if it gets too big
  circleSize = circleSize + 1;
  if (circleSize > 400) {
    circleSize = 10;
  }
}