const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let animationType = 'phrases'; // valor inicial

const phrases = ["Te amo", "Eres todo", "Mi cielo"];
const images = []; // aquí cargarías tus imágenes

function preloadImages(urls) {
  urls.forEach(url => {
    const img = new Image();
    img.src = url;
    images.push(img);
  });
}

// ejemplo: preloadImages(["foto1.jpg", "foto2.jpg", "foto3.jpg"]);

let elements = [];

function randomX() {
  return Math.random() * canvas.width;
}

function createElement(type) {
  return {
    x: randomX(),
    y: Math.random() * canvas.height,
    size: 0.5 + Math.random() * 0.5,
    alpha: 0,
    speed: 0.01 + Math.random() * 0.02,
    dir: Math.random() < 0.5 ? -1 : 1,
    content: type === "phrases"
      ? phrases[Math.floor(Math.random() * phrases.length)]
      : images[Math.floor(Math.random() * images.length)],
    type,
  };
}

function setAnimation(type) {
  animationType = type;
  elements = [];
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (elements.length < 30) {
    elements.push(createElement(animationType));
  }

  elements.forEach((el, i) => {
    el.size += el.speed;
    el.alpha += el.speed / 2;
    el.x += el.dir * el.speed * 20;

    if (el.alpha > 1) el.alpha = 1;

    ctx.save();
    ctx.globalAlpha = el.alpha;
    ctx.translate(el.x, el.y);
    ctx.scale(el.size, el.size);

    if (el.type === "phrases") {
      ctx.fillStyle = `hsl(${280 + el.size * 50}, 100%, 70%)`;
      ctx.font = "bold 40px Arial";
      ctx.fillText(el.content, 0, 0);
    } else {
      ctx.drawImage(el.content, -50, -50, 100, 100);
    }

    ctx.restore();

    if (el.size > 3) elements.splice(i, 1);
  });

  requestAnimationFrame(animate);
}

animate();
