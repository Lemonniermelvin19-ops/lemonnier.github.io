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
    const eyeY = (currentY * 10).toFixed(2);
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

// ===== Chien assistant : présent sur toutes les pages, yeux qui suivent le curseur =====
(function () {
  const dogSVG = `<svg class="dogbot" viewBox="0 0 200 200" role="img" aria-label="Petit chien assistant animé">
  <defs><linearGradient id="dogg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38bdf8"/><stop offset="1" stop-color="#818cf8"/></linearGradient></defs>
  <circle cx="100" cy="100" r="96" fill="#0f172a"/>
  <circle cx="100" cy="100" r="96" fill="none" stroke="url(#dogg)" stroke-width="5"/>
  <g class="dog-tail"><path d="M150 150c22-4 34-20 32-40" fill="none" stroke="#b07a45" stroke-width="13" stroke-linecap="round"/></g>
  <g class="dog-head">
    <ellipse class="dog-ear dog-ear-left" cx="46" cy="92" rx="20" ry="42" fill="#8a5a33" transform="rotate(14 46 92)"/>
    <ellipse class="dog-ear dog-ear-right" cx="154" cy="92" rx="20" ry="42" fill="#8a5a33" transform="rotate(-14 154 92)"/>
    <ellipse cx="100" cy="102" rx="58" ry="54" fill="#e8b07d"/>
    <ellipse cx="100" cy="76" rx="34" ry="24" fill="#f4c894"/>
    <ellipse cx="100" cy="126" rx="34" ry="26" fill="#fff3e2"/>
    <g class="dog-eye"><circle cx="78" cy="96" r="10" fill="#ffffff"/><circle class="dog-pupil" cx="78" cy="97" r="5.5" fill="#1f2937"/><circle cx="80" cy="94" r="2" fill="#ffffff"/></g>
    <g class="dog-eye"><circle cx="122" cy="96" r="10" fill="#ffffff"/><circle class="dog-pupil" cx="122" cy="97" r="5.5" fill="#1f2937"/><circle cx="124" cy="94" r="2" fill="#ffffff"/></g>
    <ellipse cx="62" cy="118" rx="8" ry="5" fill="#f9a8d4" opacity=".8"/>
    <ellipse cx="138" cy="118" rx="8" ry="5" fill="#f9a8d4" opacity=".8"/>
    <ellipse cx="100" cy="118" rx="13" ry="9" fill="#1f2937"/>
    <ellipse cx="96" cy="115" rx="4" ry="2.5" fill="#ffffff" opacity=".7"/>
    <path d="M100 127v8M100 135c-4 6-12 7-17 2M100 135c4 6 12 7 17 2" fill="none" stroke="#1f2937" stroke-width="3.5" stroke-linecap="round"/>
    <path class="dog-tongue" d="M90 142h20c0 12-4 20-10 20s-10-8-10-20z" fill="#f472b6"/>
  </g>
  <path d="M68 162c10-7 20-10 32-10s22 3 32 10l5 20H63z" fill="url(#dogg)"/>
  <circle cx="100" cy="168" r="6" fill="#fbbf24" stroke="#fff" stroke-width="2"/>
  <ellipse cx="58" cy="178" rx="13" ry="9" fill="#e8b07d"/>
  <ellipse cx="142" cy="178" rx="13" ry="9" fill="#e8b07d"/>
</svg>`;
  const assistant = document.createElement("div");
  assistant.id = "dog-assistant";
  assistant.title = "Clique-moi !";
  assistant.innerHTML = dogSVG || "";
  const bubble = document.createElement("div");
  bubble.id = "dog-bubble";
  document.body.append(bubble, assistant);

  const phrases = [
    "Salut, moi c'est Pixel !",
    "Je te suis sur toutes les pages !",
    "Tu cherches un stage ? Va voir « Je recherche » !",
    "Clique sur Contact pour écrire à Melvin !",
    "Ouaf ! Beau portfolio, non ?",
    "N'oublie pas de regarder le CV de Melvin !"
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
       { transform: "translateY(-20px) rotate(-5deg)" },
       { transform: "translateY(0) rotate(4deg)" },
       { transform: "translateY(0) rotate(0deg)" }],
      { duration: 560, easing: "ease-out" }
    );
  });

  // Tous les chiens de la page (accueil + assistant) suivent le curseur
  const dogs = document.querySelectorAll(".dogbot");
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

  (function animateDog(now) {
    if (Date.now() - lastPointer > 1800) {
      const t = (now || 0) / 1000;
      targetX = Math.sin(t * 0.9) * 0.85;
      targetY = Math.sin(t * 1.7) * 0.45;
    }
    currentX += (targetX - currentX) * 0.14;
    currentY += (targetY - currentY) * 0.14;
    const eyeX = (currentX * 14).toFixed(2);
    const eyeY = (currentY * 10).toFixed(2);
    dogs.forEach((dog) => {
      dog.querySelectorAll(".dog-eye").forEach((eye) => {
        eye.style.setProperty("--eye-move", `translate(${eyeX}px, ${eyeY}px)`);
        if (!dog.classList.contains("blink")) eye.style.transform = `translate(${eyeX}px, ${eyeY}px)`;
      });
      const head = dog.querySelector(".dog-head");
      if (head) head.style.transform = `translate(${(currentX * 9).toFixed(2)}px, ${(currentY * 6).toFixed(2)}px) rotate(${(currentX * 9).toFixed(2)}deg)`;
    });
    requestAnimationFrame(animateDog);
  })();

  (function blinkLoop() {
    setTimeout(() => {
      dogs.forEach((d) => d.classList.add("blink"));
      setTimeout(() => dogs.forEach((d) => d.classList.remove("blink")), 240);
      blinkLoop();
    }, 2000 + Math.random() * 2600);
  })();
})();
