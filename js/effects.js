
// =========================================
// PROJECT VILLAIN
// CINEMATIC VISUAL EFFECTS
// =========================================

document.addEventListener("DOMContentLoaded", () => {

  // =========================================
  // SECTION CONFIGURATION
  // =========================================

  const sections = [

    {
      id: "story",
      number: "01",
      category: "WORLD ARCHIVE"
    },

    {
      id: "characters",
      number: "02",
      category: "CLASSIFIED DATABASE",
      transitionLabel: "SECURITY CLEARANCE",
      transitionTitle: "ACCESS GRANTED"
    },

    {
      id: "relationship",
      number: "03",
      category: "INTELLIGENCE REPORT",
      transitionLabel: "INTELLIGENCE NETWORK",
      transitionTitle: "CONNECTION ESTABLISHED"
    },

    {
      id: "episode",
      number: "04",
      category: "PROLOGUE ARCHIVE"
    },

    {
      id: "credits",
      number: "05",
      category: "PRODUCTION ARCHIVE",
      transitionLabel: "PRODUCTION RECORD",
      transitionTitle: "CREATOR IDENTIFIED"
    }

  ];

  // =========================================
  // SECTION TITLE DESIGN
  // =========================================

  sections.forEach(config => {

    const section =
      document.getElementById(config.id);

    if (!section) return;

    const heading =
      section.querySelector("h2");

    if (!heading) return;

    if (
      section.querySelector(".pv-section-heading")
    ) return;

    const subtitle =
      heading.nextElementSibling;

    const wrapper =
      document.createElement("div");

    wrapper.className =
      "pv-section-heading pv-reveal";

    wrapper.innerHTML = `
      <div class="pv-heading-meta">
        <span class="pv-heading-code">
          SECTION_${config.number} /
          ${config.category}
        </span>

        <span
          class="pv-barcode"
          aria-hidden="true">
        </span>
      </div>

      <span
        class="pv-heading-number"
        aria-hidden="true">
        ${config.number}
      </span>
    `;

    heading.before(wrapper);

    wrapper.appendChild(heading);

    if (
      subtitle &&
      subtitle.tagName === "P"
    ) {
      wrapper.appendChild(subtitle);
    }

    const line =
      document.createElement("div");

    line.className = "pv-heading-line";
    line.setAttribute("aria-hidden", "true");

    wrapper.appendChild(line);

    // セクション間の場面転換

    if (config.transitionTitle) {

      const transition =
        document.createElement("div");

      transition.className =
        "pv-transition";

      transition.innerHTML = `
        <span class="pv-transition-label">
          ${config.transitionLabel}
        </span>

        <strong class="pv-transition-title">
          ${config.transitionTitle}
        </strong>

        <div
          class="pv-transition-decoration"
          aria-hidden="true">
          ◆
        </div>
      `;

      section.before(transition);

    }

  });

  // =========================================
  // SCROLL PROGRESS BAR
  // =========================================

  const header =
    document.querySelector(".header");

  if (header) {

    const progress =
      document.createElement("div");

    progress.className = "pv-progress";

    progress.setAttribute(
      "aria-hidden",
      "true"
    );

    progress.innerHTML =
      '<div class="pv-progress-bar"></div>';

    header.appendChild(progress);

    const bar =
      progress.querySelector(
        ".pv-progress-bar"
      );

    let ticking = false;

    function updateProgress() {

      const root =
        document.documentElement;

      const maxScroll =
        root.scrollHeight -
        root.clientHeight;

      const ratio =
        maxScroll > 0
          ? window.scrollY / maxScroll
          : 0;

      const value =
        Math.min(1, Math.max(0, ratio));

      bar.style.transform =
        `scaleX(${value})`;

      ticking = false;

    }

    function requestProgress() {

      if (!ticking) {

        ticking = true;

        requestAnimationFrame(
          updateProgress
        );

      }

    }

    window.addEventListener(
      "scroll",
      requestProgress,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      requestProgress
    );

    window.addEventListener(
      "load",
      requestProgress
    );

    updateProgress();

  }

  // =========================================
  // SCROLL ANIMATIONS
  // =========================================

  const reducedMotion =
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

  if (
    reducedMotion ||
    !("IntersectionObserver" in window)
  ) {
    return;
  }

  const revealItems = [];

  function registerReveal(
    selector,
    stagger = 0
  ) {

    document.querySelectorAll(
      selector
    ).forEach((element, index) => {

      element.classList.add("pv-reveal");

      element.style.setProperty(
        "--pv-delay",
        `${Math.min(index * stagger, 450)}ms`
      );

      revealItems.push(element);

    });

  }

  registerReveal(".pv-section-heading");

  registerReveal(".db-card", 100);

　registerReveal(".rel-banner");
registerReveal(".rel-visual");
registerReveal(".classified-banner");
registerReveal(".syndicate-brand");
  
  registerReveal(".staff-card", 120);

  registerReveal(".credits-thanks");

  registerReveal(".credits-ending");

  // 相関図の人物を順番に表示

  document.querySelectorAll(
    ".rel-node"
  ).forEach((node, index) => {

    node.style.setProperty(
      "--pv-delay",
      `${150 + index * 120}ms`
    );

  });

  const observer =
    new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add(
              "pv-visible"
            );

            observer.unobserve(
              entry.target
            );

          }

        });

      },
      {
        threshold: 0.08
      }
    );

  revealItems.forEach(element => {

    const rect =
      element.getBoundingClientRect();

    // 既に画面内または通過済みの要素は
    // 非表示にしない

    if (
      rect.top < window.innerHeight &&
      rect.bottom > 0
    ) {

      element.classList.add(
        "pv-visible"
      );

    } else if (rect.bottom <= 0) {

      element.classList.add(
        "pv-visible"
      );

    } else {

      observer.observe(element);

    }

  });

  document.documentElement.classList.add(
    "pv-motion"
  );

});


// =========================================
// CLASSIFIED FILE - ACCESS DENIED SOUND
// =========================================

document.addEventListener("DOMContentLoaded", () => {

  const banner = document.querySelector(
    ".classified-banner"
  );

  if (!banner) return;

  let audioContext;
  let playing = false;

  async function playDeniedSound() {

    if (playing) return;

    playing = true;

    banner.classList.remove("access-denied");
    void banner.offsetWidth;
    banner.classList.add("access-denied");

    try {

      const AudioContext =
        window.AudioContext ||
        window.webkitAudioContext;

      if (!AudioContext) return;

      audioContext =
        audioContext || new AudioContext();

      await audioContext.resume();

      const oscillator =
        audioContext.createOscillator();

      const gain =
        audioContext.createGain();

      const now = audioContext.currentTime;

      oscillator.type = "sawtooth";

      oscillator.frequency.setValueAtTime(
        150, now
      );

      oscillator.frequency.setValueAtTime(
        110, now + 0.15
      );

      gain.gain.setValueAtTime(
        0.001, now
      );

      gain.gain.linearRampToValueAtTime(
        0.12, now + 0.02
      );

      gain.gain.setValueAtTime(
        0.12, now + 0.30
      );

      gain.gain.exponentialRampToValueAtTime(
        0.001, now + 0.45
      );

      oscillator.connect(gain);
      gain.connect(audioContext.destination);

      oscillator.start(now);
      oscillator.stop(now + 0.45);

    } catch (error) {

      console.warn("Audio unavailable", error);

    } finally {

      setTimeout(() => {
        playing = false;
        banner.classList.remove("access-denied");
      }, 500);

    }

  }

  banner.setAttribute("role", "button");
  banner.setAttribute("tabindex", "0");

  banner.setAttribute(
    "aria-label",
    "非公開情報：アクセス制限中"
  );

  banner.addEventListener(
    "click",
    playDeniedSound
  );

  banner.addEventListener("keydown", event => {

    if (
      event.key === "Enter" ||
      event.key === " "
    ) {
      event.preventDefault();
      playDeniedSound();
    }

  });

});
