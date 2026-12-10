document.documentElement.classList.add("dive-ready");

document.addEventListener("DOMContentLoaded", () => {
  const particleBoost = { value: 1 };

  initMobileNav();
  initDepthHud(particleBoost);
  initDescendTransitions(particleBoost);
  initDiveReveal();
  initAbyssParticles(particleBoost);
});

function initMobileNav() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  if (!menuBtn || !drawer) return;

  menuBtn.addEventListener("click", () => {
    const isHidden = drawer.hasAttribute("hidden");
    if (isHidden) {
      drawer.removeAttribute("hidden");
      menuBtn.setAttribute("aria-expanded", "true");
    } else {
      drawer.setAttribute("hidden", "");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      drawer.setAttribute("hidden", "");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

function initDepthHud(particleBoost) {
  const depthEl = document.getElementById("hud-depth-value");
  const zoneLabelEl = document.getElementById("hud-zone-label");
  const rulerMarker = document.getElementById("ruler-you-marker");
  const squares = document.querySelectorAll(".hud-sq");
  const zones = Array.from(document.querySelectorAll(".depth-section"));

  const zoneNames = [
    "ZONE 1 OF 4",
    "ZONE 2 OF 4",
    "ZONE 3 OF 4",
    "ZONE 4 OF 4"
  ];

  let lastScrollY = window.scrollY;

  const update = () => {
    const currentY = window.scrollY;
    const deltaY = Math.abs(currentY - lastScrollY);
    lastScrollY = currentY;

    if (deltaY > 2) {
      particleBoost.value = Math.min(9, Math.max(particleBoost.value, 1 + deltaY * 0.14));
    }

    const scrollMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, currentY / scrollMax));
    const meters = Math.round(ratio * 950);

    if (depthEl) {
      depthEl.textContent = `${meters}m`;
    }

    if (rulerMarker) {
      const topPct = 6 + ratio * 85;
      rulerMarker.style.top = `${topPct.toFixed(1)}%`;
    }

    let activeZone = 0;
    const probeY = currentY + window.innerHeight * 0.4;
    zones.forEach((zone, idx) => {
      if (probeY >= zone.offsetTop) {
        activeZone = idx;
      }
    });

    if (zoneLabelEl && zoneNames[activeZone]) {
      zoneLabelEl.textContent = zoneNames[activeZone];
    }

    squares.forEach((sq, idx) => {
      sq.classList.remove("is-active", "is-passed");
      if (idx < activeZone) {
        sq.classList.add("is-passed");
      } else if (idx === activeZone) {
        sq.classList.add("is-active");
      }
    });
  };

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
}

function initDescendTransitions(particleBoost) {
  let activeAnimation = null;

  const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const diveTo = (targetSelector) => {
    const targetEl = document.querySelector(targetSelector);
    if (!targetEl) return;

    if (activeAnimation) {
      cancelAnimationFrame(activeAnimation);
    }

    const startY = window.scrollY;
    const targetY = Math.max(0, targetEl.getBoundingClientRect().top + startY);
    const distance = targetY - startY;
    const duration = Math.min(1050, Math.max(550, Math.abs(distance) * 0.55));
    const startTime = performance.now();

    document.body.classList.add("is-descending");

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = easeInOutCubic(progress);

      window.scrollTo(0, startY + distance * eased);

      // Peak upward water/particle rush in the middle of the descent
      const diveCurve = Math.sin(progress * Math.PI);
      particleBoost.value = 1 + diveCurve * 13;

      if (progress < 1) {
        activeAnimation = requestAnimationFrame(step);
      } else {
        document.body.classList.remove("is-descending");
        particleBoost.value = 1;
        activeAnimation = null;
      }
    };

    activeAnimation = requestAnimationFrame(step);
  };

  document.querySelectorAll("[data-descend-target]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      const selector = trigger.getAttribute("data-descend-target");
      if (!selector) return;
      e.preventDefault();
      diveTo(selector);
    });
  });
}

function initDiveReveal() {
  const targets = document.querySelectorAll(".dive-reveal");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-in"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  targets.forEach((el) => observer.observe(el));

  // Safety guarantee: reveal any element scrolled past or remaining after initial settle
  window.addEventListener(
    "scroll",
    () => {
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95) {
          el.classList.add("is-in");
        }
      });
    },
    { passive: true }
  );
}

function initAbyssParticles(particleBoost) {
  const canvas = document.getElementById("abyss-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  const specks = [];
  const fish = [];

  const resize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  };

  resize();
  window.addEventListener("resize", resize);

  for (let i = 0; i < 80; i++) {
    const isRed = i % 10 === 0;
    const isCyan = i % 4 === 0 && !isRed;
    specks.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: isRed ? 1.6 : Math.random() * 1.2 + 0.4,
      vy: -(Math.random() * 0.28 + 0.1),
      vx: (Math.random() - 0.5) * 0.12,
      alpha: isRed ? 0.6 : Math.random() * 0.35 + 0.12,
      rgb: isRed ? "232, 74, 95" : isCyan ? "92, 225, 230" : "210, 228, 242"
    });
  }

  // Subtle distant deep-sea fish silhouettes
  for (let i = 0; i < 5; i++) {
    const dir = i % 2 === 0 ? 1 : -1;
    fish.push({
      x: Math.random() * width,
      y: height * (0.2 + i * 0.16),
      vx: dir * (Math.random() * 0.25 + 0.12),
      scale: Math.random() * 0.7 + 0.6,
      dir
    });
  }

  const drawFish = (f) => {
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.scale(f.dir * f.scale, f.scale);
    ctx.fillStyle = "rgba(0, 0, 0, 0.26)";
    ctx.beginPath();
    ctx.ellipse(0, 0, 22, 6, 0, 0, Math.PI * 2);
    ctx.moveTo(-18, 0);
    ctx.lineTo(-30, -8);
    ctx.lineTo(-27, 0);
    ctx.lineTo(-30, 8);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  const frame = () => {
    ctx.clearRect(0, 0, width, height);

    // Decay particle boost smoothly back to 1
    particleBoost.value += (1 - particleBoost.value) * 0.08;
    const boost = particleBoost.value;

    for (const f of fish) {
      f.x += f.vx;
      f.y += (boost - 1) * -0.45;
      if (f.x > width + 60) f.x = -60;
      if (f.x < -60) f.x = width + 60;
      if (f.y < -40) f.y = height + 40;
      drawFish(f);
    }

    for (const s of specks) {
      s.x += s.vx;
      s.y += s.vy * boost;

      if (s.y < -12) {
        s.y = height + 12;
        s.x = Math.random() * width;
      }
      if (s.x < -10) s.x = width + 10;
      if (s.x > width + 10) s.x = -10;

      // During rapid descent, draw subtle vertical streak trails
      if (boost > 2.2) {
        ctx.strokeStyle = `rgba(${s.rgb}, ${Math.min(0.75, s.alpha * 1.4)})`;
        ctx.lineWidth = s.r;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x, s.y + boost * 1.8);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.rgb}, ${s.alpha})`;
        ctx.fill();
      }
    }

    requestAnimationFrame(frame);
  };

  frame();
}
