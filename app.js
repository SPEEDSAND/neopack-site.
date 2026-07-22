// MATRIX RAIN
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const fontSize = 14;
const binaryChars = '01';

let columns = canvas.width / fontSize;
let drops = Array(Math.floor(columns)).fill(1);

const nameText = 'TOM FICK';
let nameState = {
  active: false,
  y: 0,
  xPx: 0
};

// Espaçamento da montagem “fila indiana” (letra por letra).
// Diagonal desativada: manter mesma coluna (X) e espaçar só no Y.
const nameDxPx = 0;
const nameDyPx = fontSize * 0.95;

let nextNameAt = 0;

function spawnName() {
  nameState.active = true;
  nameState.y = -2;

  // Letras em uma única coluna (mesmo X), para não ficar diagonal.
  const textWidth = ctx.measureText(nameText).width;
  const maxX = Math.max(1, canvas.width - textWidth);
  nameState.xPx = Math.random() * maxX;
}

function drawMatrix() {
  ctx.fillStyle = 'rgba(10, 10, 10, 0.08)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.font = `${fontSize}px monospace`;

  // Make the name fall in purple (with a cooldown so it doesn't flicker).
  if (!nameState.active && Date.now() >= nextNameAt) {
    spawnName();
    nextNameAt = Date.now() + (2000 + Math.floor(Math.random() * 3000));
  }

  if (nameState.active) {
    ctx.fillStyle = '#b000ff';
    const baseY = nameState.y * fontSize;
    for (let idx = 0; idx < nameText.length; idx++) {
      const ch = nameText[idx];
      if (ch === ' ') continue;
      const x = nameState.xPx;
      const y = baseY + idx * nameDyPx;
      ctx.fillText(ch, x, y);
    }

    nameState.y++;
    const lastY = nameState.y * fontSize + (nameText.length - 1) * nameDyPx;
    if (lastY > canvas.height + fontSize * 2) {
      nameState.active = false;
    }
  }

  for (let i = 0; i < drops.length; i++) {
    const text = binaryChars[Math.floor(Math.random() * binaryChars.length)];
    ctx.fillStyle = Math.random() > 0.96 ? '#00ff41' : 'rgba(0, 255, 65, 0.55)';
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);

    if (drops[i] * fontSize > canvas.height && Math.random() > 0.985) {
      drops[i] = 0;
    }
    drops[i]++;
  }
}

setInterval(drawMatrix, 80);
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  columns = canvas.width / fontSize;
  drops = Array(Math.floor(columns)).fill(1);
});

// FAQ ACCORDION
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isActive = item.classList.contains('active');
    document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('active'));
    if (!isActive) item.classList.add('active');
  });
});
