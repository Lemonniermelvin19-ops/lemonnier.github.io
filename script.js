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

// ===== Petit chiot qui dort, présent sur toutes les pages =====
(function () {
  const puppySVG = `<svg class="puppy" viewBox="0 0 200 200" role="img" aria-label="Petit chiot qui dort">
  <defs><linearGradient id="pupg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38bdf8"/><stop offset="1" stop-color="#818cf8"/></linearGradient></defs>
  <circle cx="100" cy="100" r="96" fill="#0f172a"/>
  <circle cx="100" cy="100" r="96" fill="none" stroke="url(#pupg)" stroke-width="5"/>
  <g class="puppy-branch">
    <path d="M18 176c46-12 104-14 164-6" fill="none" stroke="#7c4a21" stroke-width="13" stroke-linecap="round"/>
    <path d="M18 173c46-12 104-14 164-6" fill="none" stroke="#9a6535" stroke-width="5" stroke-linecap="round"/>
    <path d="M150 166c8-12 22-16 34-12-4 12-16 19-34 12z" fill="#34d399"/>
    <path d="M34 170c-8-10-20-13-30-9 4 10 14 16 30 9z" fill="#34d399"/>
    <circle cx="176" cy="150" r="6" fill="#6ee7b7"/><circle cx="22" cy="156" r="5" fill="#6ee7b7"/>
  </g>
  <g class="puppy-body">
    <path class="puppy-tail" d="M152 148c18-2 28-14 27-30" fill="none" stroke="#b07a45" stroke-width="11" stroke-linecap="round"/>
    <ellipse cx="104" cy="146" rx="52" ry="30" fill="#e8b07d"/>
    <ellipse cx="118" cy="152" rx="34" ry="20" fill="#f4c894"/>
    <ellipse cx="66" cy="166" rx="17" ry="9" fill="#e8b07d"/>
    <ellipse cx="140" cy="166" rx="17" ry="9" fill="#e8b07d"/>
    <g class="puppy-head">
      <ellipse class="puppy-ear puppy-ear-left" cx="44" cy="108" rx="15" ry="32" fill="#8a5a33"/>
      <ellipse class="puppy-ear puppy-ear-right" cx="122" cy="104" rx="15" ry="30" fill="#8a5a33"/>
      <ellipse cx="82" cy="112" rx="46" ry="40" fill="#e8b07d"/>
      <ellipse cx="66" cy="92" rx="24" ry="17" fill="#f4c894"/>
      <ellipse cx="92" cy="130" rx="27" ry="19" fill="#fff3e2"/>
      <path class="puppy-eye-closed" d="M52 112c5 5 12 5 17 0M92 112c5 5 12 5 17 0" fill="none" stroke="#1f2937" stroke-width="4" stroke-linecap="round"/>
      <g class="puppy-eye-open" opacity="0"><circle cx="60" cy="110" r="6" fill="#1f2937"/><circle cx="100" cy="110" r="6" fill="#1f2937"/><circle cx="62" cy="108" r="2" fill="#fff"/><circle cx="102" cy="108" r="2" fill="#fff"/></g>
      <ellipse cx="48" cy="126" rx="7" ry="4.5" fill="#f9a8d4" opacity=".85"/>
      <ellipse cx="92" cy="124" rx="11" ry="8" fill="#1f2937"/>
      <path d="M92 132v5M92 137c-3 5-10 6-14 2M92 137c3 5 10 6 14 2" fill="none" stroke="#1f2937" stroke-width="3" stroke-linecap="round"/>
    </g>
  </g>
  <text class="zzz z1" x="128" y="66" font-size="22" font-weight="bold" fill="#7dd3fc" font-family="system-ui">Z</text>
  <text class="zzz z2" x="146" y="48" font-size="17" font-weight="bold" fill="#a5b4fc" font-family="system-ui">Z</text>
  <text class="zzz z3" x="160" y="34" font-size="13" font-weight="bold" fill="#c4b5fd" font-family="system-ui">Z</text>
</svg>`;
  const assistant = document.createElement("div");
  assistant.id = "dog-assistant";
  assistant.title = "Chut... il dort. Clique pour le réveiller !";
  assistant.innerHTML = puppySVG;
  const bubble = document.createElement("div");
  bubble.id = "dog-bubble";
  document.body.append(bubble, assistant);
  let bubbleTimer, wakeTimer;
  function say(text, ms) {
    bubble.textContent = text;
    bubble.classList.add("show");
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => bubble.classList.remove("show"), ms || 3000);
  }
  setTimeout(() => say("Zzz... Pixel dort.", 3200), 1000);
  assistant.addEventListener("click", () => {
    assistant.classList.add("awake");
    say("Ouaf ?! Ah, c'est toi ! Je retourne dormir...", 3200);
    assistant.animate(
      [{ transform: "translateY(0)" }, { transform: "translateY(-14px) rotate(-3deg)" }, { transform: "translateY(0)" }],
      { duration: 500, easing: "ease-out" }
    );
    clearTimeout(wakeTimer);
    wakeTimer = setTimeout(() => assistant.classList.remove("awake"), 3200);
  });
})();
