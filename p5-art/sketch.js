function setup() {
  createCanvas(600, 600);
  noLoop();
}

function draw() {
  const bengalOrange = color(251, 79, 20);
  const bengalBlack = color(0);
  const bengalWhite = color(255);

  background(bengalBlack);

  const resolution = 15;
  const tileSize = width / resolution;

  // Makes the random pattern stay the same each time it runs
  randomSeed(8);

  for (let col = 0; col < resolution; col++) {
    for (let row = 0; row < resolution; row++) {
      const x = col * tileSize;
      const y = row * tileSize;
      const isOrange = random() < 0.5;

      // Draw one orange or white tile
      fill(isOrange ? bengalOrange : bengalWhite);
      stroke(bengalBlack);
      strokeWeight(3);
      rect(x, y, tileSize, tileSize);

      // Add black stripes to some tiles
      if (random() < 0.6) {
        stroke(bengalBlack);
        strokeWeight(4);

        for (let stripe = -1; stripe <= 1; stripe++) {
          const stripeX = x + tileSize / 2 + stripe * 8;
          line(stripeX, y + 3, stripeX, y + tileSize - 3);
        }
      }

      // Add a white dot to some orange tiles
      if (isOrange && random() < 0.25) {
        noStroke();
        fill(bengalWhite);
        circle(x + tileSize / 2, y + tileSize / 2, 12);
      }
    }
  }
}