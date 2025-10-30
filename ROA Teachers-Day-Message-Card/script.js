// Select elements
const card = document.getElementById("card");
const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const bgMusic = document.getElementById("bgMusic");
const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Floating particles
let particles = [];
for (let i = 0; i < 60; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 1,
    dx: (Math.random() - 0.5) * 0.8,
    dy: (Math.random() - 0.5) * 0.8
  });
}

// Draw glowing particles and grid
function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#00fff0";
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
    p.x += p.dx;
    p.y += p.dy;
    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
  });

  ctx.strokeStyle = "rgba(0,255,255,0.08)";
  for (let i = 0; i < canvas.width; i += 80) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, canvas.height);
    ctx.stroke();
  }
  for (let j = 0; j < canvas.height; j += 80) {
    ctx.beginPath();
    ctx.moveTo(0, j);
    ctx.lineTo(canvas.width, j);
    ctx.stroke();
  }

  requestAnimationFrame(drawParticles);
}
drawParticles();

// Smooth music fade-in
function fadeInMusic() {
  bgMusic.volume = 0;
  bgMusic.play();
  let volume = 0;
  const fade = setInterval(() => {
    if (volume < 0.5) {
      volume += 0.02;
      bgMusic.volume = volume;
    } else {
      clearInterval(fade);
    }
  }, 200);
}

// Card interactions
openBtn.addEventListener("click", () => {
  card.classList.add("flip");
  fadeInMusic();
});

closeBtn.addEventListener("click", () => {
  card.classList.remove("flip");
  bgMusic.pause();
  bgMusic.currentTime = 0;
});



