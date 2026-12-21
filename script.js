const canvas = document.getElementById("confetti");
const context = canvas.getContext("2d");
let particles = [];
let animationFrame = 0;

function resizeCanvas() {
  const scale = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * scale;
  canvas.height = window.innerHeight * scale;
  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";
  context.setTransform(scale, 0, 0, scale, 0, 0);
}

function launchConfetti() {
  cancelAnimationFrame(animationFrame);
  resizeCanvas();

  const colors = ["#8f245c", "#d7a84a", "#f28db4", "#ffffff", "#7655a5", "#81c995"];
  particles = Array.from({ length: 160 }, () => ({
    x: Math.random() * window.innerWidth,
    y: -20 - Math.random() * window.innerHeight * 0.35,
    size: 6 + Math.random() * 8,
    speed: 2 + Math.random() * 4,
    drift: -1.5 + Math.random() * 3,
    rotation: Math.random() * Math.PI,
    rotationSpeed: -0.12 + Math.random() * 0.24,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  function animate() {
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles.forEach(particle => {
      particle.y += particle.speed;
      particle.x += particle.drift;
      particle.rotation += particle.rotationSpeed;

      context.save();
      context.translate(particle.x, particle.y);
      context.rotate(particle.rotation);
      context.fillStyle = particle.color;
      context.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size * 0.65);
      context.restore();
    });

    particles = particles.filter(particle => particle.y < window.innerHeight + 30);
    if (particles.length) {
      animationFrame = requestAnimationFrame(animate);
    } else {
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  animate();
}

document.getElementById("celebration-button").addEventListener("click", launchConfetti);
window.addEventListener("resize", resizeCanvas);
resizeCanvas();
window.addEventListener("load", launchConfetti);
