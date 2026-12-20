// Année automatique dans le pied de page
document.getElementById("year").textContent = new Date().getFullYear();

// Menu mobile
const btn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");
btn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  btn.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => nav.classList.remove("open"))
);

// Apparition douce des blocs au défilement
const revealItems = document.querySelectorAll(".section, .card, .timeline-item");
revealItems.forEach((el) => el.classList.add("reveal"));
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("visible"), i * 70);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
revealItems.forEach((el) => observer.observe(el));

// Animation machine à écrire sur le titre d'accueil
const heroTitle = document.querySelector(".hero h1");
if (heroTitle && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const fullText = heroTitle.textContent;
  heroTitle.textContent = "";
  heroTitle.classList.add("typing");
  let i = 0;
  const typeTimer = setInterval(() => {
    heroTitle.textContent = fullText.slice(0, ++i);
    if (i >= fullText.length) {
      clearInterval(typeTimer);
      setTimeout(() => heroTitle.classList.remove("typing"), 1600);
    }
  }, 55);
}

// Petit chat robot : les yeux et la tête suivent le curseur
const cat = document.querySelector(".catbot");
if (cat && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const head = cat.querySelector(".cat-head");
  const eyes = cat.querySelectorAll(".cat-eye");
  let targetX = 0, targetY = 0, currentX = 0, currentY = 0, lastPointer = 0;

  window.addEventListener("pointermove", (event) => {
    lastPointer = Date.now();
    const rect = cat.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = event.clientX - cx;
    const dy = event.clientY - cy;
    const dist = Math.hypot(dx, dy) || 1;
    const strength = Math.min(dist / 320, 1);
    targetX = (dx / dist) * strength;
    targetY = (dy / dist) * strength;
  }, { passive: true });

  (function animateCat(now) {
    // Sans souris (mobile ou curseur immobile), le chat regarde autour de lui
    if (Date.now() - lastPointer > 1800) {
      const t = (now || 0) / 1000;
      targetX = Math.sin(t * 0.9) * 0.85;
      targetY = Math.sin(t * 1.7) * 0.45;
    }
    currentX += (targetX - currentX) * 0.12;
    currentY += (targetY - currentY) * 0.12;
    const eyeX = (currentX * 15).toFixed(2);
    const eyeY = (currentY * 6).toFixed(2);
    eyes.forEach((eye) => {
      eye.style.setProperty("--eye-move", `translate(${eyeX}px, ${eyeY}px)`);
      if (!cat.classList.contains("blink")) {
        eye.style.transform = `translate(${eyeX}px, ${eyeY}px)`;
      }
    });
    head.style.transform = `translate(${(currentX * 12).toFixed(2)}px, ${(currentY * 8).toFixed(2)}px) rotate(${(currentX * 15).toFixed(2)}deg)`;
    requestAnimationFrame(animateCat);
  })();

  // Clignement des yeux, comme un vrai petit chat
  (function blinkLoop() {
    setTimeout(() => {
      cat.classList.add("blink");
      setTimeout(() => cat.classList.remove("blink"), 240);
      blinkLoop();
    }, 2200 + Math.random() * 2600);
  })();

  // Petit saut content au clic
  cat.addEventListener("click", () => {
    cat.animate(
      [{ transform: "translateY(0) scale(1)" },
       { transform: "translateY(-16px) scale(1.05) rotate(-3deg)" },
       { transform: "translateY(0) scale(1)" }],
      { duration: 480, easing: "ease-out" }
    );
  });
}

// ===== Petit serpent multicolore enroulé autour du cercle, sur toutes les pages =====
(function () {
  const snakeSVG = `<svg class="snake" viewBox="0 0 200 200" role="img" aria-label="Petit serpent multicolore enroulé autour du cercle">
  <defs>
    <linearGradient id="snakeg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f43f5e"/><stop offset=".25" stop-color="#f59e0b"/>
      <stop offset=".5" stop-color="#22c55e"/><stop offset=".75" stop-color="#06b6d4"/>
      <stop offset="1" stop-color="#a855f7"/>
    </linearGradient>
  </defs>
  <circle cx="100" cy="100" r="82" fill="#0f172a"/>
  <circle cx="100" cy="100" r="82" fill="none" stroke="#1e2b47" stroke-width="3"/>
  <!-- corps enroulé autour du cercle -->
  <g class="snake-body">
    <circle cx="100" cy="100" r="90" fill="none" stroke="url(#snakeg)" stroke-width="17" stroke-linecap="round" stroke-dasharray="505 62" transform="rotate(-38 100 100)"/>
    <circle cx="100" cy="100" r="90" fill="none" stroke="#ffffff" stroke-width="17" stroke-linecap="round" stroke-dasharray="4 26" opacity=".28" transform="rotate(-38 100 100)"/>
  </g>
  <!-- queue -->
  <path class="snake-tail" d="M168 158c14 8 24 6 30-4" fill="none" stroke="url(#snakeg)" stroke-width="11" stroke-linecap="round"/>
  <!-- tête -->
  <g class="snake-head">
    <ellipse cx="142" cy="34" rx="27" ry="21" fill="url(#snakeg)" transform="rotate(24 142 34)"/>
    <ellipse cx="132" cy="42" rx="15" ry="10" fill="#ffffff" opacity=".25" transform="rotate(24 132 42)"/>
    <circle cx="134" cy="27" r="7.5" fill="#ffffff"/>
    <circle cx="156" cy="36" r="7.5" fill="#ffffff"/>
    <circle class="snake-pupil" cx="135" cy="28" r="3.8" fill="#111827"/>
    <circle class="snake-pupil" cx="157" cy="37" r="3.8" fill="#111827"/>
    <circle cx="136.5" cy="26.5" r="1.4" fill="#ffffff"/>
    <circle cx="158.5" cy="35.5" r="1.4" fill="#ffffff"/>
    <ellipse cx="124" cy="40" rx="6" ry="4" fill="#f9a8d4" opacity=".9"/>
    <path d="M150 48c4 3 9 3 13 0" fill="none" stroke="#111827" stroke-width="3" stroke-linecap="round"/>
    <g class="snake-tongue">
      <path d="M164 52c8 3 13 8 15 15M179 67l-7 2M179 67l1 8" fill="none" stroke="#f43f5e" stroke-width="3.5" stroke-linecap="round"/>
    </g>
  </g>
  <!-- étoiles -->
  <text class="snake-star s1" x="58" y="82" font-size="17" fill="#fbbf24" font-family="system-ui">✦</text>
  <text class="snake-star s2" x="118" y="118" font-size="13" fill="#67e8f9" font-family="system-ui">✦</text>
  <text class="snake-star s3" x="76" y="138" font-size="11" fill="#f0abfc" font-family="system-ui">✦</text>
</svg>`;
  const assistant = document.createElement("div");
  assistant.id = "dog-assistant";
  assistant.title = "Clique-moi !";
  assistant.innerHTML = snakeSVG;
  const bubble = document.createElement("div");
  bubble.id = "dog-bubble";
  document.body.append(bubble, assistant);
  const phrases = [
    "Ssssalut, moi c'est Pixel !",
    "Je m'enroule autour de ton portfolio !",
    "Mes couleurs changent tout le temps !",
    "Tu cherches un stage ? Va voir « Je recherche » !",
    "Clique sur Contact pour écrire à Melvin !",
    "Ssssuper portfolio, non ?"
  ];
  let phraseIndex = 0, bubbleTimer;
  function say(text) {
    bubble.textContent = text;
    bubble.classList.add("show");
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => bubble.classList.remove("show"), 3400);
  }
  setTimeout(() => say(phrases[0]), 900);
  setInterval(() => { phraseIndex = (phraseIndex + 1) % phrases.length; say(phrases[phraseIndex]); }, 20000);
  assistant.addEventListener("click", () => {
    phraseIndex = (phraseIndex + 1) % phrases.length;
    say(phrases[phraseIndex]);
    assistant.animate(
      [{ transform: "rotate(0deg) scale(1)" },
       { transform: "rotate(-7deg) scale(1.08)" },
       { transform: "rotate(7deg) scale(1.08)" },
       { transform: "rotate(0deg) scale(1)" }],
      { duration: 620, easing: "ease-out" }
    );
  });
  // Les yeux du serpent suivent le curseur
  let targetX = 0, targetY = 0, currentX = 0, currentY = 0, lastPointer = 0;
  window.addEventListener("pointermove", (event) => {
    lastPointer = Date.now();
    const rect = assistant.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    const dist = Math.hypot(dx, dy) || 1;
    const strength = Math.min(dist / 340, 1);
    targetX = (dx / dist) * strength;
    targetY = (dy / dist) * strength;
  }, { passive: true });
  (function animateSnake(now) {
    if (Date.now() - lastPointer > 1800) {
      const t = (now || 0) / 1000;
      targetX = Math.sin(t * 0.9) * 0.85;
      targetY = Math.sin(t * 1.7) * 0.45;
    }
    currentX += (targetX - currentX) * 0.1;
    currentY += (targetY - currentY) * 0.1;
    assistant.querySelectorAll(".snake-pupil").forEach((pupil) => {
      pupil.style.transform = `translate(${(currentX * 3.2).toFixed(2)}px, ${(currentY * 2.6).toFixed(2)}px)`;
    });
    const head = assistant.querySelector(".snake-head");
    if (head) head.style.transform = `translate(${(currentX * 4).toFixed(2)}px, ${(currentY * 3).toFixed(2)}px) rotate(${(currentX * 6).toFixed(2)}deg)`;
    requestAnimationFrame(animateSnake);
  })();
})();
