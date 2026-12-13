function setup() {
  let canvas = createCanvas(400, 400);
  canvas.parent('about-sketch-holder');
  background(245);
  strokeWeight(10);
  line(190, 100, 40, 200); 
  line(40, 200, 190, 250);
  fill("#4927F5");
  circle(190, 100, 200); 
  fill("#D58936");
  circle(40, 200, 80);
  fill("#69140E");
  circle(190, 250, 70);
}
