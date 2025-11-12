let particles = [];
let colors = [ "#ffffba", "#EFAED8", "#D6F9FF", "#ffffff"]
let bg
let pony

function setup() {
  createCanvas(1489, 2204);
  bg = loadImage("ponebg.png")
  pony = loadImage('pone.png')

  for (let i = 0; i < 100; i++) {
    particles.push(new Particle(random(width), random(height)));
  }
}

function draw() {
  image (bg,0,0)



  for (let particle of particles) {
    particle.update();
    particle.display();
  }
  image (pony,0,0)
}





class Particle {
  constructor(x, y) {
    this.position = createVector(x, y);
    this.velocity = p5.Vector.random2D();
    this.acceleration = createVector(0, 0);
    this.size = random(5, 15);
    this.color = random(colors); 
    this.speed = random(1, 3); 
  }

  update() {
    this.velocity.add(this.acceleration);
    this.position.add(this.velocity);


    if (this.position.x < 0 || this.position.x > width) {
      this.velocity.x *= -1;
    }
    if (this.position.y < 0 || this.position.y > height) {
      this.velocity.y *= -1;
    }
  }

  display() {
    noStroke();
    fill(this.color);
    

    drawingContext.shadowColor = this.color;
    drawingContext.shadowBlur = 20;
    
    ellipse(this.position.x, this.position.y, this.size);
  }


}