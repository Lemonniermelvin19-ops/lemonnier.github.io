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

// ===== Petit robot BB-8 discret, infos utiles, sur toutes les pages =====
(function () {
  const bb8SVG = `<svg class="bb8" viewBox="0 0 200 200" role="img" aria-label="Petit robot BB-8">
  <g class="bb8-body">
    <circle cx="100" cy="122" r="62" fill="#f8fafc"/>
    <circle cx="100" cy="122" r="62" fill="none" stroke="#cbd5e1" stroke-width="3"/>
    <circle cx="72" cy="104" r="17" fill="none" stroke="#f97316" stroke-width="7"/>
    <circle cx="132" cy="140" r="20" fill="none" stroke="#f97316" stroke-width="7"/>
    <circle cx="100" cy="122" r="10" fill="#f97316"/>
    <path d="M44 142c34 18 78 18 112 0" fill="none" stroke="#94a3b8" stroke-width="4"/>
    <path d="M52 88c28-16 68-16 96 0" fill="none" stroke="#94a3b8" stroke-width="4"/>
  </g>
  <g class="bb8-head">
    <path d="M58 72c4-24 22-38 42-38s38 14 42 38c-26 8-58 8-84 0z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/>
    <path d="M58 72c26 8 58 8 84 0l-2 8c-24 7-56 7-80 0z" fill="#f97316"/>
    <circle cx="92" cy="54" r="11" fill="#111827"/>
    <circle class="bb8-pupil" cx="95" cy="50" r="3.5" fill="#ffffff"/>
    <circle cx="118" cy="58" r="6" fill="#111827"/>
    <circle cx="120" cy="56" r="2" fill="#ffffff"/>
    <circle cx="76" cy="62" r="4" fill="#f43f5e"/>
    <path d="M112 36V14M126 38l8-18" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="112" cy="12" r="4" fill="#f97316"/>
  </g>
</svg>`;
  const assistant = document.createElement("div");
  assistant.id = "dog-assistant";
  assistant.title = "Clique-moi !";
  assistant.innerHTML = bb8SVG;
  const bubble = document.createElement("div");
  bubble.id = "dog-bubble";
  document.body.append(bubble, assistant);
  const phrases = [
    "Bip bip ! Melvin cherche un stage de 5 semaines.",
    "Son alternance commence en septembre, 3 jours entreprise / 2 jours CFA.",
    "Il est à Villenoy (77) et alentours.",
    "Regarde son projet E6 : pfSense, Proxmox, GLPI !",
    "Son CV et sa lettre sont en haut de l'accueil.",
    "Pour le contacter : page Contact !",
    "Bip ! Sa veille parle de NIS2, 5G et IA."
  ];
  let phraseIndex = 0, bubbleTimer;
  function say(text) {
    bubble.textContent = text;
    bubble.classList.add("show");
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => bubble.classList.remove("show"), 4200);
  }
  setTimeout(() => say(phrases[0]), 1200);
  setInterval(() => { phraseIndex = (phraseIndex + 1) % phrases.length; say(phrases[phraseIndex]); }, 16000);
  assistant.addEventListener("click", () => {
    phraseIndex = (phraseIndex + 1) % phrases.length;
    say(phrases[phraseIndex]);
    assistant.animate(
      [{ transform: "translateX(0) rotate(0deg)" },
       { transform: "translateX(-16px) rotate(-8deg)" },
       { transform: "translateX(10px) rotate(6deg)" },
       { transform: "translateX(0) rotate(0deg)" }],
      { duration: 700, easing: "ease-out" }
    );
  });
  let targetX = 0, currentX = 0, lastPointer = 0;
  window.addEventListener("pointermove", (event) => {
    lastPointer = Date.now();
    const rect = assistant.getBoundingClientRect();
    targetX = Math.max(-1, Math.min(1, (event.clientX - (rect.left + rect.width / 2)) / 340));
  }, { passive: true });
  (function animateBB8(now) {
    if (Date.now() - lastPointer > 2000) targetX = Math.sin((now || 0) / 1400) * 0.7;
    currentX += (targetX - currentX) * 0.08;
    const head = assistant.querySelector(".bb8-head");
    if (head) head.style.transform = `translateX(${(currentX * 7).toFixed(2)}px) rotate(${(currentX * 7).toFixed(2)}deg)`;
    requestAnimationFrame(animateBB8);
  })();
})();
