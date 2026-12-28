const $ = (id) => document.getElementById(id);

// Soft floating hearts in the background.
const heartLayer = $("floatingHearts");
function makeHeart(x = Math.random() * 100) {
  const heart = document.createElement("span");
  heart.className = "float-heart";
  heart.textContent = ["♡", "♥", "✧"][Math.floor(Math.random() * 3)];
  heart.style.left = `${x}%`;
  heart.style.fontSize = `${10 + Math.random() * 18}px`;
  heart.style.animationDuration = `${7 + Math.random() * 6}s`;
  heartLayer.appendChild(heart);
  setTimeout(() => heart.remove(), 14000);
}
setInterval(() => makeHeart(), 850);
$("replayBtn").addEventListener("click", () => {
  for (let i = 0; i < 28; i++) setTimeout(() => makeHeart(15 + Math.random() * 70), i * 65);
});

// Birthday cake surprise.
$("wishBtn").addEventListener("click", () => {
  $("flame").style.opacity = "0";
  $("flame").style.transform = "translateY(-18px) scale(.2)";
  $("cakePrompt").textContent = "Wish made, Baala! ♡";
  $("wishResult").classList.add("show");
  $("wishBtn").textContent = "Wish sent with love ✓";
  $("wishBtn").disabled = true;
  for (let i = 0; i < 18; i++) setTimeout(() => makeHeart(35 + Math.random() * 30), i * 90);
});

// Love letter envelope and modal.
const envelope = $("envelope");
const modal = $("letterModal");
envelope.addEventListener("click", () => {
  envelope.classList.add("open");
  $("envelopeHint").textContent = "Your letter is open ♡";
  setTimeout(() => { modal.hidden = false; $("closeLetter").focus(); }, 550);
});
function closeLetter() {
  modal.hidden = true;
  envelope.classList.remove("open");
  $("envelopeHint").textContent = "Tap the envelope to open your letter";
}
$("closeLetter").addEventListener("click", closeLetter);
modal.addEventListener("click", (event) => { if (event.target === modal) closeLetter(); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape" && !modal.hidden) closeLetter(); });

// Reasons reveal.
document.querySelectorAll(".reason-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".reason-card").forEach((item) => item.classList.remove("active"));
    card.classList.add("active");
    $("reasonReveal").textContent = card.dataset.message;
  });
});

// Background music. Browsers require a user gesture before audio can play.
const music = $("bgMusic");
const musicToggle = $("musicToggle");
musicToggle.addEventListener("click", async () => {
  try {
    if (music.paused) {
      await music.play();
      musicToggle.classList.add("playing");
      $("musicLabel").textContent = "Pause our song";
      musicToggle.setAttribute("aria-label", "Pause background music");
    } else {
      music.pause();
      musicToggle.classList.remove("playing");
      $("musicLabel").textContent = "Play our song";
      musicToggle.setAttribute("aria-label", "Play background music");
    }
  } catch {
    $("musicLabel").textContent = "Add our-song.mp3";
    alert("Add your chosen MP3 as assets/our-song.mp3, then try again.");
  }
});

// Local photo previews. These previews are temporary until the files are added to assets.
$("photoUpload").addEventListener("change", (event) => {
  const files = [...event.target.files].filter(file => file.type.startsWith("image/")).slice(0, 12);
  if (!files.length) return;
  const grid = $("memoryGrid");
  grid.innerHTML = "";
  files.forEach((file, index) => {
    const url = URL.createObjectURL(file);
    const card = document.createElement("article");
    card.className = "memory-card";
    const photo = document.createElement("div");
    photo.className = "memory-photo";
    photo.style.background = `center / cover no-repeat url("${url}")`;
    photo.style.minHeight = "260px";
    const caption = document.createElement("p");
    caption.textContent = ["A moment with you ♡", "One for the memories ✧", "My favourite person ♥"][index % 3];
    card.append(photo, caption);
    grid.appendChild(card);
  });
});
