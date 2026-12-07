function setup() {
  createCanvas(700, 700);
  background("red");
  // move the origin to the center of the canvas
  translate(width/2, height/2);
  // draw a circle in the middle
  circle(0, 50, 250); 
  
  fill("#000000");
  circle(0, 95, 40); // we can draw more circles
  circle(-70, 0, 60);
  circle(30, 0, 60);
}