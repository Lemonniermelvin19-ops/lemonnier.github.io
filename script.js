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
    const eyeX = (currentX * 6).toFixed(2);
    const eyeY = (currentY * 4.5).toFixed(2);
    eyes.forEach((eye) => {
      eye.style.setProperty("--eye-move", `translate(${eyeX}px, ${eyeY}px)`);
      if (!cat.classList.contains("blink")) {
        eye.style.transform = `translate(${eyeX}px, ${eyeY}px)`;
      }
    });
    head.style.transform = `translate(${(currentX * 5).toFixed(2)}px, ${(currentY * 3.5).toFixed(2)}px) rotate(${(currentX * 6).toFixed(2)}deg)`;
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
