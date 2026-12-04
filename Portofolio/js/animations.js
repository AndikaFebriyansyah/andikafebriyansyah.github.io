// Efek fade-in berulang.
// Elemen .reveal dan .project-gallery memudar masuk tiap kali muncul di layar
// (gulir turun maupun naik) dan memudar keluar saat meninggalkan layar.
// Kalau JavaScript gagal atau pengguna mematikan animasi, semua tetap tampil.
(() => {
  if (!("IntersectionObserver" in window)) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const THRESHOLD = 0.2; // efek mulai saat 20% elemen terlihat

  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) =>
        entry.target.classList.toggle("is-visible", entry.isIntersecting),
      ),
    { threshold: THRESHOLD },
  );

  document.querySelectorAll(".reveal, .project-gallery").forEach((el) => {
    el.classList.add("fade-ready");
    observer.observe(el);
  });
})();

// Timeline pengalaman: garis terisi mengikuti gulir, dan kartu muncul saat
// penanda (tengah layar) melewati ikon. Berlaku dua arah (gulir turun dan naik).
(() => {
  const timelines = document.querySelectorAll("[data-timeline]");
  if (!timelines.length) return;

  const MARKER = 0.5; // posisi penanda di layar: 0 = atas, 0.5 = tengah, 1 = bawah

  // Tanpa animasi: semua kartu langsung tampil dan garis terisi penuh.
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    timelines.forEach((timeline) => {
      timeline.style.setProperty("--timeline-progress", "100%");
      timeline
        .querySelectorAll(".timeline-item")
        .forEach((item) => item.classList.add("is-passed"));
    });
    return;
  }

  timelines.forEach((timeline) => timeline.classList.add("timeline-ready"));

  const update = () => {
    const markerY = innerHeight * MARKER;
    timelines.forEach((timeline) => {
      const { top, height } = timeline.getBoundingClientRect();
      const progress = Math.min(Math.max(markerY - top, 0), height);
      timeline.style.setProperty("--timeline-progress", `${progress}px`);

      timeline.querySelectorAll(".timeline-item").forEach((item) => {
        const node = item
          .querySelector(".timeline-node")
          .getBoundingClientRect();
        item.classList.toggle(
          "is-passed",
          node.top + node.height / 2 <= markerY,
        );
      });
    });
  };

  let ticking = false;
  addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    },
    { passive: true },
  );
  addEventListener("resize", update);
  update();
})();

// Kata fokus di profile: diketik dan dihapus bergantian.
// Mulai setelah sapuan pembuka selesai. Tanpa animasi (pengaturan Windows),
// kata pertama tampil diam.
(() => {
  const focusEl = document.querySelector(".profile-focus");
  const wordEl = document.querySelector(".profile-word");
  if (!focusEl || !wordEl) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Kata dan kuncinya (kunci dipakai CSS untuk warna: data-word="...")
  const WORDS = [
    { key: "embedded", text: "Embedded System" },
    { key: "iot", text: "Internet of Things" },
    { key: "automation", text: "Automation" },
    { key: "control", text: "Control System" },
  ];
  const TYPE_MS = 90; // kecepatan mengetik per huruf
  const DELETE_MS = 50; // kecepatan menghapus per huruf
  const HOLD_MS = 2000; // lama kata tampil sebelum diganti
  const PAUSE_MS = 350; // jeda setelah kata terhapus

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  async function loop() {
    let index = 0;
    while (true) {
      await wait(HOLD_MS);
      while (wordEl.textContent.length > 0) {
        wordEl.textContent = wordEl.textContent.slice(0, -1);
        await wait(DELETE_MS);
      }
      index = (index + 1) % WORDS.length;
      focusEl.dataset.word = WORDS[index].key;
      await wait(PAUSE_MS);
      for (const char of WORDS[index].text) {
        wordEl.textContent += char;
        await wait(TYPE_MS);
      }
    }
  }

  focusEl.addEventListener(
    "animationend",
    () => {
      focusEl.classList.add("is-intro-done");
      loop();
    },
    { once: true },
  );
})();
// Efek ketik berulang untuk elemen [data-typewriter]: teks diketik saat elemen
// masuk area tengah layar dan dihapus saat keluar (gulir turun maupun naik).
(() => {
  const headings = document.querySelectorAll("[data-typewriter]");
  if (!headings.length || !("IntersectionObserver" in window)) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Area "dalam layar" disempitkan 20% di atas dan bawah, supaya proses
  // menghapus terlihat sebelum judul benar-benar hilang dari layar.
  const VIEW_AREA = "-20% 0px -20% 0px";

  headings.forEach((heading) => {
    const textEl = heading.querySelector("[data-typewriter-text]");
    if (!textEl) return;

    const fullText = textEl.textContent.trim();
    const typeMs = Number(heading.dataset.typeSpeed) || 90;
    const deleteMs = Number(heading.dataset.deleteSpeed) || 45;
    let shown = 0;
    let timer = 0;

    const animate = (direction) => {
      const target = direction > 0 ? fullText.length : 0;
      const delay = direction > 0 ? typeMs : deleteMs;
      const step = () => {
        if (shown === target) return;
        shown += direction;
        textEl.textContent = fullText.slice(0, shown);
        timer = setTimeout(step, delay);
      };
      clearTimeout(timer);
      timer = setTimeout(step, delay);
    };

    textEl.textContent = "";
    new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        animate(entry.isIntersecting ? 1 : -1);
      },
      { rootMargin: VIEW_AREA },
    ).observe(heading);
  });
})();
