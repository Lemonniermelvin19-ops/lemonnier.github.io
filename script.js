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

// ===== Petit agent IA du portfolio : répond aux questions des visiteurs =====
(function () {
  const wrap = document.createElement("div");
  wrap.id = "ai-agent";
  wrap.innerHTML = `
    <div id="ai-panel" hidden>
      <div class="ai-head">
        <span class="ai-dot"></span>
        <strong>Agent du portfolio</strong>
        <button id="ai-close" aria-label="Fermer">×</button>
      </div>
      <div id="ai-messages">
        <p class="ai-msg ai-bot">Bonjour ! Moi, c'est le petit agent IA de Melvin, un peu comme son assistant personnel. Je connais son portfolio par cœur : pose-moi une question sur son stage, son alternance, ses compétences ou ses projets !</p>
      </div>
      <div class="ai-chips">
        <button type="button">Il cherche quoi ?</button>
        <button type="button">Ses compétences ?</button>
        <button type="button">Ses projets ?</button>
        <button type="button">Comment le contacter ?</button>
      </div>
      <form id="ai-form">
        <input id="ai-input" type="text" placeholder="Pose ta question..." autocomplete="off" />
        <button type="submit" aria-label="Envoyer">➤</button>
      </form>
    </div>
    <button id="ai-button" aria-label="Ouvrir l'agent du portfolio">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <line x1="50" y1="14" x2="50" y2="28" stroke="#7dd3fc" stroke-width="5" stroke-linecap="round"/>
        <circle class="ai-antenna" cx="50" cy="11" r="6" fill="#38bdf8"/>
        <rect x="18" y="28" width="64" height="50" rx="16" fill="#16223d" stroke="#38bdf8" stroke-width="3"/>
        <circle class="ai-eye" cx="38" cy="50" r="6" fill="#38bdf8"/>
        <circle class="ai-eye" cx="62" cy="50" r="6" fill="#38bdf8"/>
        <path d="M38 66c7 5 17 5 24 0" fill="none" stroke="#7dd3fc" stroke-width="4" stroke-linecap="round"/>
        <rect x="8" y="44" width="8" height="20" rx="4" fill="#38bdf8"/>
        <rect x="84" y="44" width="8" height="20" rx="4" fill="#38bdf8"/>
      </svg>
      <span class="ai-badge">IA</span><span id="ai-hint">Clique sur moi pour des infos !</span>
    </button>`;
  document.body.appendChild(wrap);

  const panel = wrap.querySelector("#ai-panel");
  const messages = wrap.querySelector("#ai-messages");
  const input = wrap.querySelector("#ai-input");
  wrap.querySelector("#ai-button").addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    const hint = wrap.querySelector("#ai-hint"); if (hint) hint.remove();
    if (!panel.hidden) input.focus();
  });
  wrap.querySelector("#ai-close").addEventListener("click", () => { panel.hidden = true; });

  const answers = [
    [/stage|cherche|recherche|alternance|entreprise/, "Melvin cherche un stage de 5 semaines consécutives en administration système et sécurité réseau, à terminer avant fin avril. Ensuite, une alternance dès septembre, au rythme de 3 jours en entreprise / 2 jours en CFA. Il est situé à Villenoy (77) et ses alentours."],
    [/comp[ée]tence|technique|outil|sait faire/, "Ses compétences : réseaux (IP, DHCP, DNS, VLAN, routage, pare-feux), systèmes (Windows Server 2022, Active Directory, Linux), outils (GLPI, pfSense, Proxmox, VirtualBox, Raspberry Pi) et cybersécurité (Wireshark, Nmap, Packet Tracer)."],
    [/projet|e6|novatech|[ée]cole/, "Deux projets d'école : NovaTech, des lunettes intelligentes innovantes en groupe, et son projet E6, une infrastructure réseau complète avec Windows Server 2022, GLPI, VPN OpenVPN sur pfSense, VLAN sur Proxmox et schéma Draw.io."],
    [/gefor|exp[ée]rience|parcours|stages/, "Ses stages : GEFOR à Paris (gestion de parc GLPI, Active Directory, Raspberry Pi, support niveau 1), L'AS Motors (maintenance Mac/PC/tablettes) et EFFA à Provins (réseaux, fibre optique, maison connectée)."],
    [/contact|mail|t[ée]l[ée]phone|joindre|appeler/, "Tu peux contacter Melvin par e-mail : lemonniermelvin19@gmail.com, ou par téléphone au 07 83 61 57 90. La page Contact du site regroupe tout."],
    [/cv|lettre|motivation/, "Son CV et sa lettre de motivation sont accessibles depuis l'accueil, avec les boutons « Mon CV » et « Lettre de motivation ». Tu peux aussi les télécharger en PDF."],
    [/veille|actualit|nis2|5g|cyber/, "Sa veille technologique suit les réseaux, la cybersécurité, le cloud et l'IA, avec BFM Business (Tech & Co) et Micode. Sujets récents : la loi NIS2 en France, les data centers IA et la 5G optimisée par l'IA."],
    [/formation|bts|sio|sisr|imcp|[ée]tude/, "Melvin est en 2e année de BTS SIO, option SISR, au CFA IMCP. SISR, c'est l'administration des systèmes, des réseaux et la cybersécurité."],
    [/zone|où|ville|d[ée]placement|habite/, "Melvin est situé dans le 77, à Villenoy et ses alentours."],
    [/bonjour|salut|hello|coucou/, "Bonjour ! Pose-moi une question sur Melvin : son stage, son alternance, ses compétences, ses projets ou comment le contacter."],
    [/merci/, "Avec plaisir ! N'hésite pas si tu as une autre question sur le portfolio de Melvin."],

    [/pourquoi|choisi|passion/, "Melvin a choisi l'option SISR parce qu'il s'intéresse aux réseaux, aux systèmes et à la sécurité informatique. Son objectif : administrer et protéger les infrastructures informatiques des entreprises."],
    [/qualit|point fort|personnalit/, "Ses points forts : curieux, rigoureux, esprit d'équipe et adaptable. Il aime aussi la course de fond, le football, la musique et organiser des événements."],
    [/anglais|langue/, "Melvin a un niveau d'anglais B1, suffisant pour lire de la documentation technique et échanger simplement."],
    [/disponib|quand|date/, "Pour le stage : 5 semaines consécutives, à terminer avant fin avril. Pour l'alternance : début en septembre, rythme 3 jours en entreprise / 2 jours en CFA."],
    [/github|lien/, "Tu es déjà sur son portfolio ! Tu peux aussi voir son GitHub : github.com/Lemonniermelvin19-ops."],
    [/aide|que sais|tu peux/, "Je peux te parler de Melvin : sa formation, ses compétences, ses projets NovaTech et E6, ses stages, sa veille, son CV, sa lettre de motivation, et ce qu'il recherche. Pose-moi ta question !"],
    [/au revoir|bye/, "Au revoir ! Merci de ta visite sur le portfolio de Melvin. Si tu as une opportunité de stage ou d'alternance, la page Contact est là pour ça."],
    [/salaire|prix/, "Pour les questions de rémunération ou de convention de stage, le mieux est de contacter directement Melvin : lemonniermelvin19@gmail.com ou 07 83 61 57 90."],
    [/permis|voiture|transport/, "Melvin est situé à Villenoy (77) et ses alentours. Pour les détails de déplacement, contacte-le directement au 07 83 61 57 90."],
    [/qui|melvin|pr[ée]sente/, "Melvin Lemonnier est étudiant en BTS SIO option SISR au CFA IMCP. Il se forme aux systèmes, réseaux et à la cybersécurité, et ce portfolio présente ses projets, stages, compétences et sa veille technologique."]
  ];
  function reply(question) {
    const q = question.toLowerCase();
    for (const [pattern, text] of answers) if (pattern.test(q)) return text;
    return "Bonne question ! Je peux te renseigner sur son stage, son alternance, ses compétences, ses projets, ses stages, sa veille, son CV ou comment le contacter. Essaie par exemple : « Il cherche quoi ? »";
  }
  function addMessage(text, who) {
    const p = document.createElement("p");
    p.className = "ai-msg " + who;
    p.textContent = text;
    messages.appendChild(p);
    messages.scrollTop = messages.scrollHeight;
    return p;
  }
  function ask(question) {
    if (!question.trim()) return;
    addMessage(question, "ai-user");
    const typing = addMessage("...", "ai-bot");
    setTimeout(() => { typing.textContent = reply(question); messages.scrollTop = messages.scrollHeight; }, 550);
  }
  wrap.querySelector("#ai-form").addEventListener("submit", (event) => {
    event.preventDefault();
    ask(input.value);
    input.value = "";
  });
  wrap.querySelectorAll(".ai-chips button").forEach((chip) =>
    chip.addEventListener("click", () => ask(chip.textContent))
  );
})();
