playStoryMusic();

/* =========================
   Scroll Reveal for Scenes
========================= */
const scenes = document.querySelectorAll(".fade-up");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.3 },
);

scenes.forEach((scene) => revealObserver.observe(scene));

/* =========================
   Bunny Walk + Zig-Zag
========================= */
const bunny = document.getElementById("bunny");

if (bunny) {
  let lastScroll = window.scrollY;
  let walkPhase = 0;
  let lastPaw = 0;

  // target positions
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    const delta = scrollY - lastScroll;
    lastScroll = scrollY;

    walkPhase += Math.abs(delta) * 0.02;

    targetX = Math.sin(walkPhase) * 40;
    targetY = Math.abs(Math.sin(walkPhase)) * -8;

    const now = Date.now();
    if (now - lastPaw > 600) {
      lastPaw = now;
      dropPaw();
    }
  });

  function animateBunny() {
    currentX = lerp(currentX, targetX, 0.08);
    currentY = lerp(currentY, targetY, 0.08);

    bunny.style.transform = `
      translate(${currentX}px, ${currentY}px)
      rotate(${Math.sin(walkPhase) * 6}deg)
    `;

    requestAnimationFrame(animateBunny);
  }

  animateBunny();

  function dropPaw() {
    const paw = document.createElement("div");
    paw.className = "paw";
    paw.innerText = "🐾";

    const rect = bunny.getBoundingClientRect();
    paw.style.left = rect.left + 30 + "px";
    paw.style.top = rect.top + 70 + "px";

    document.body.appendChild(paw);
    setTimeout(() => paw.remove(), 1800);
  }
}
/* =========================
   Final Scene Bunny Reaction
========================= */
const finalScene = document.getElementById("final-scene");

if (finalScene && bunny) {
  const finalObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          triggerBunnyJump();
        }
      });
    },
    { threshold: 0.4 },
  );

  finalObserver.observe(finalScene);
}

function triggerBunnyJump() {
  if (!bunny.classList.contains("excited")) {
    bunny.classList.add("excited");

    let jumps = 0;
    const baseTransform = bunny.style.transform || "";

    const jumpInterval = setInterval(() => {
      bunny.style.transform = baseTransform + " translateY(-18px)";

      setTimeout(() => {
        bunny.style.transform = baseTransform;
      }, 250);

      jumps++;
      if (jumps === 4) clearInterval(jumpInterval);
    }, 500);
  }
}

let heartInterval = null;

if (finalScene && bunny) {
  const finalObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !heartInterval) {
          startHeartTrail();
        }
      });
    },
    { threshold: 0.4 },
  );

  finalObserver.observe(finalScene);
}

function startHeartTrail() {
  heartInterval = setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart-trail";
    heart.innerText = ["💗", "💖", "💕"][Math.floor(Math.random() * 3)];

    const rect = bunny.getBoundingClientRect();
    heart.style.left = rect.left + 32 + "px";
    heart.style.top = rect.top + 60 + "px";

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 2000);
  }, 500);
}

function goToProposal() {
  const page = document.getElementById("page");
  page.classList.add("fade-out");

  setTimeout(() => {
    window.location.href = "propose.html";
  }, 600);
}
