// =========================
// Story-Based Background Audio
// =========================

const AUDIO_SRC =
  "audio/main.mp3";

const AUDIO_STATE_KEY = "audio_started";

// 🎯 Section timestamps (seconds)
const AUDIO_SECTIONS = {
  intro: 0,
  story: 37,
  proposal: 74,
};

let audio = new Audio(AUDIO_SRC);
audio.loop = false; // IMPORTANT: we control progression
audio.preload = "auto";
audio.volume = 0;

// Smooth fade-in
function fadeIn(targetVolume = 0.45) {
  let v = 0;
  audio.volume = 0;
  audio.play().catch(() => {});
  const fade = setInterval(() => {
    v += 0.01;
    audio.volume = Math.min(v, targetVolume);
    if (v >= targetVolume) clearInterval(fade);
  }, 120);
}

// Core function to jump to section
function playSection(section) {
  const time = AUDIO_SECTIONS[section];

  if (time === undefined) return;

  audio.currentTime = time;
  fadeIn();

  localStorage.setItem(AUDIO_STATE_KEY, "true");
  localStorage.setItem("audio_section", section);
}

// Resume without restarting audio object
function resumeSection(section) {
  if (localStorage.getItem(AUDIO_STATE_KEY) !== "true") return;

  const time = AUDIO_SECTIONS[section];
  if (time === undefined) return;

  // Prevent tiny pause feeling
  audio.currentTime = time;
  audio.play().catch(() => {});
  audio.volume = 0.45;
}

// 🔓 Expose page-specific functions
window.playIntroMusic = () => playSection("intro");
window.playStoryMusic = () => resumeSection("story");
window.playProposalMusic = () => resumeSection("proposal");
