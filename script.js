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

// ===== Serviette animée, présente sur toutes les pages =====
(function () {
  const towelSVG = `<svg class="towelie" viewBox="0 0 200 200" role="img" aria-label="Serviette, le personnage serviette animé">
  <circle cx="100" cy="100" r="94" fill="#0f172a"/>
  <circle cx="100" cy="100" r="94" fill="none" stroke="#38bdf8" stroke-width="4"/>
  <g class="towelie-body">
    <!-- jambes -->
    <path d="M78 158v20M122 158v20" stroke="#7dd3fc" stroke-width="9" stroke-linecap="round"/>
    <ellipse cx="72" cy="182" rx="13" ry="6" fill="#111827"/>
    <ellipse cx="128" cy="182" rx="13" ry="6" fill="#111827"/>
    <!-- bras -->
    <path class="towelie-arm towelie-arm-left" d="M52 104c-16 4-26 14-28 28" fill="none" stroke="#7dd3fc" stroke-width="9" stroke-linecap="round"/>
    <path class="towelie-arm towelie-arm-right" d="M148 104c16 4 26 14 28 28" fill="none" stroke="#7dd3fc" stroke-width="9" stroke-linecap="round"/>
    <!-- corps serviette -->
    <path d="M52 34c16-8 80-8 96 0l6 124c-34 10-74 10-108 0z" fill="#38bdf8"/>
    <path d="M52 34c16-8 80-8 96 0l2 34c-32-8-68-8-100 0z" fill="#7dd3fc"/>
    <path d="M48 132c34 9 70 9 104 0l2 26c-34 10-74 10-108 0z" fill="#0284c7"/>
    <path d="M60 48v96M140 48v96" stroke="#0284c7" stroke-width="3" opacity=".45"/>
    <!-- yeux -->
    <circle cx="80" cy="88" r="15" fill="#ffffff"/>
    <circle cx="120" cy="88" r="15" fill="#ffffff"/>
    <circle class="towelie-pupil" cx="80" cy="90" r="6" fill="#111827"/>
    <circle class="towelie-pupil" cx="120" cy="90" r="6" fill="#111827"/>
    <circle cx="82" cy="87" r="2" fill="#ffffff"/>
    <circle cx="122" cy="87" r="2" fill="#ffffff"/>
    <!-- bouche -->
    <path class="towelie-mouth" d="M84 122c8 7 24 7 32 0" fill="none" stroke="#111827" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="62" cy="112" rx="8" ry="5" fill="#f9a8d4" opacity=".75"/>
    <ellipse cx="138" cy="112" rx="8" ry="5" fill="#f9a8d4" opacity=".75"/>
  </g>
</svg>`;
  const assistant = document.createElement("div");
  assistant.id = "dog-assistant";
  assistant.title = "Clique-moi !";
  assistant.innerHTML = towelSVG;
  const bubble = document.createElement("div");
  bubble.id = "dog-bubble";
  document.body.append(bubble, assistant);
  const phrases = [
    "Salut, moi c'est Serviette !",
    "N'oublie pas d'apporter une serviette !",
    "Je reste avec toi sur toutes les pages !",
    "Tu cherches un stage ? Va voir « Je recherche » !",
    "Clique sur Contact pour écrire à Melvin !",
    "Super portfolio, non ?"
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
      [{ transform: "translateY(0) rotate(0deg)" },
       { transform: "translateY(-18px) rotate(-6deg)" },
       { transform: "translateY(0) rotate(6deg)" },
       { transform: "translateY(0) rotate(0deg)" }],
      { duration: 600, easing: "ease-out" }
    );
  });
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
  (function animateTowel(now) {
    if (Date.now() - lastPointer > 1800) {
      const t = (now || 0) / 1000;
      targetX = Math.sin(t * 0.9) * 0.85;
      targetY = Math.sin(t * 1.7) * 0.45;
    }
    currentX += (targetX - currentX) * 0.1;
    currentY += (targetY - currentY) * 0.1;
    assistant.querySelectorAll(".towelie-pupil").forEach((pupil) => {
      pupil.style.transform = `translate(${(currentX * 6).toFixed(2)}px, ${(currentY * 5).toFixed(2)}px)`;
    });
    requestAnimationFrame(animateTowel);
  })();
})();
