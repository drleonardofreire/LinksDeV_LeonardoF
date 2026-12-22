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
});
