function toggleMode() {
  const html = document.documentElement;
  html.classList.toggle("light");

  const img = document.getElementById("profile-avatar");
  if (!img) return;

  if (html.classList.contains("light")) {
    img.setAttribute("src", "./assets/leo-dia-ok.png");
  } else {
    img.setAttribute("src", "./assets/leo-noite-ok.png");
  }
}

function copyEmail() {
  const email = "lfreire1985@gmail.com";
  const btn = document.getElementById("copyEmailBtn");
  const text = document.getElementById("copyEmailText");

  navigator.clipboard.writeText(email).then(() => {
    btn.classList.add("btn-copied");
    text.textContent = "Copiado! ✓";
    setTimeout(() => {
      btn.classList.remove("btn-copied");
      text.textContent = "Copiar e-mail";
    }, 2200);
  });
}

function initInteractiveBackground() {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let particles = [];

  const mouse = {
    x: null,
    y: null,
    radius: 150,
  };

  function getThemeColors() {
    const isLight = document.documentElement.classList.contains("light");
    return isLight
      ? {
          dot: "rgba(2, 132, 199, 0.45)",
          line: "2, 132, 199",
          glow: "rgba(2, 132, 199, 0.12)",
        }
      : {
          dot: "rgba(34, 211, 238, 0.5)",
          line: "34, 211, 238",
          glow: "rgba(34, 211, 238, 0.12)",
        };
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = Math.min(65, Math.max(28, Math.floor((width * height) / 22000)));
    particles = Array.from({ length: targetCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 1.1,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    const colors = getThemeColors();

    // Brilho suave seguindo o cursor
    if (mouse.x !== null && mouse.y !== null) {
      const gradient = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, mouse.radius * 1.35);
      gradient.addColorStop(0, colors.glow);
      gradient.addColorStop(1, "transparent");
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, mouse.radius * 1.35, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      if (!prefersReducedMotion) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Interação suave com o mouse (atração leve + desvio próximo ao centro)
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.hypot(dx, dy);

          if (dist < mouse.radius && dist > 1) {
            const force = (mouse.radius - dist) / mouse.radius;
            if (dist < 42) {
              p.x -= (dx / dist) * force * 1.4;
              p.y -= (dy / dist) * force * 1.4;
            } else {
              p.x += (dx / dist) * force * 0.35;
              p.y += (dy / dist) * force * 0.35;
            }
          }
        }
      }

      // Desenha partícula
      ctx.fillStyle = colors.dot;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();

      // Conexões entre partículas próximas
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < 120) {
          const alpha = (1 - dist / 120) * 0.22;
          ctx.strokeStyle = `rgba(${colors.line}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }

      // Conexões com o cursor do mouse
      if (mouse.x !== null && mouse.y !== null) {
        const mDist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (mDist < mouse.radius) {
          const alpha = (1 - mDist / mouse.radius) * 0.42;
          ctx.strokeStyle = `rgba(${colors.line}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
    }

    if (!prefersReducedMotion) {
      requestAnimationFrame(draw);
    }
  }

  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
  });
  window.addEventListener("mouseleave", () => {
    mouse.x = null;
    mouse.y = null;
  });

  resize();
  draw();
}

document.addEventListener("DOMContentLoaded", () => {
  const switchEl = document.getElementById("switch");
  if (switchEl) {
    switchEl.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleMode();
      }
    });
  }

  initInteractiveBackground();
});
