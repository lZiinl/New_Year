// 눈과 별의 설정 ---------------------------------------------------------
// 화면이 넓을수록 개수를 늘리되, 큰 화면에서도 최대 개수를 넘지 않게 한다.
const MAX_PARTICLES = 180;
const STAR_INTERVAL = 8; // 눈과 별을 합쳐 8개 중 1개를 별로 그린다.
const FALL_SPEED = 12; // 크기가 1인 눈송이가 1초 동안 내려가는 거리(px)
const SWAY_DISTANCE = 14; // 눈송이가 좌우로 흔들리는 최대 거리(px)

const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");

let particles = [];
let animationFrame;

// 눈과 별의 시작 위치와 크기는 화면 크기가 바뀔 때만 다시 정한다.
function createParticles() {
  const count = Math.floor(Math.min(MAX_PARTICLES, canvas.width / 7 + 30));
  const items = [];

  for (let index = 0; index < count; index++) {
    items.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: 0.55 + Math.random() * 1.45,
      isStar: index % STAR_INTERVAL === 0,
    });
  }

  return items;
}

// 눈송이와 별 그리기 -----------------------------------------------------
function drawSnowflake(flake, seconds) {
  // 시작 높이를 흔들림에 더해 눈송이마다 좌우로 움직이는 시점을 다르게 한다.
  const sway = SWAY_DISTANCE * Math.sin(flake.y + seconds * 0.55);
  const x = flake.x + sway;

  // 큰 눈송이일수록 빨리 내려간다. 화면 아래를 지나면 위에서 다시 시작한다.
  const distance = seconds * flake.size * FALL_SPEED;
  const y = (flake.y + distance) % canvas.height;

  ctx.fillStyle = "white";
  ctx.beginPath();
  ctx.arc(x, y, flake.size, 0, Math.PI * 2);
  ctx.fill();
}

function drawStar(star) {
  ctx.fillStyle = "#ffe4ac";
  ctx.beginPath();

  // 45도씩 돌며 바깥 점과 안쪽 점을 번갈아 찍어 네 갈래 별을 만든다.
  for (let point = 0; point < 8; point++) {
    const angle = (point * Math.PI) / 4;
    const isOuterPoint = point % 2 === 0;
    const radius = star.size * (isOuterPoint ? 3.5 : 0.7);
    const x = star.x + radius * Math.cos(angle);
    const y = star.y + radius * Math.sin(angle);
    ctx.lineTo(x, y);
  }

  ctx.fill();
}

// 애니메이션 -------------------------------------------------------------
function drawFrame(milliseconds) {
  const seconds = milliseconds / 1000;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const particle of particles) {
    // 크기와 시작 위치에 따라 반짝이는 속도와 시점을 다르게 한다.
    const brightness = Math.sin(seconds * particle.size + particle.x);
    ctx.globalAlpha = 0.45 + 0.35 * brightness;

    if (particle.isStar) {
      drawStar(particle);
    } else {
      drawSnowflake(particle, seconds);
    }
  }

  // 기기에서 동작 줄이기를 켰다면 첫 장면만 그린다.
  if (!motionPreference.matches) {
    animationFrame = requestAnimationFrame(drawFrame);
  }
}

function resetScene() {
  // 창 크기를 바꿀 때 이전 애니메이션과 새 애니메이션이 겹치지 않게 한다.
  cancelAnimationFrame(animationFrame);
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  particles = createParticles();
  drawFrame(performance.now());
}

window.addEventListener("resize", resetScene);
motionPreference.addEventListener("change", resetScene);
resetScene();
