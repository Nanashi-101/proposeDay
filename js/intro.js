function startExperience() {
  // Guard so it runs only once
  if (window.__experienceStarted) return;
  window.__experienceStarted = true;

  // 🔒 SAFE audio start (won’t crash UI)
  if (typeof playIntroMusic === "function") {
    playIntroMusic();
  } else {
    console.warn("playIntroMusic not available yet");
  }

  // Hide gate ALWAYS
  const gate = document.getElementById("music-gate");
  if (gate) {
    gate.classList.add("hidden");
    setTimeout(() => gate.remove(), 900);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const heartsContainer = document.querySelector(".hearts");

  if (heartsContainer) {
    function createHeart() {
      const heart = document.createElement("span");
      heart.innerText = ["❤️", "💖", "💗", "💞"][Math.floor(Math.random() * 4)];
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.animationDuration = 4 + Math.random() * 4 + "s";
      heart.style.fontSize = 14 + Math.random() * 20 + "px";
      heartsContainer.appendChild(heart);

      setTimeout(() => heart.remove(), 8000);
    }

    setInterval(createHeart, 350);
  }

  const btn = document.querySelector(".pink-glass-btn");

  btn.addEventListener("mouseenter", () => {
    for (let i = 0; i < 5; i++) {
      const heart = document.createElement("span");
      heart.classList.add("btn-heart");
      heart.innerText = ["💗", "💖", "💕"][Math.floor(Math.random() * 3)];

      heart.style.left = Math.random() * 80 + 10 + "%";
      heart.style.bottom = "6px";
      heart.style.animationDelay = `${Math.random() * 0.4}s`;

      btn.appendChild(heart);

      setTimeout(() => heart.remove(), 1600);
    }
  });

  const link = document.getElementById("continueBtn");

  link.addEventListener("click", function (e) {
    e.preventDefault();
    document.body.classList.add("fade-out");

    setTimeout(() => {
      window.location.href = this.href;
    }, 800);
  });
});
