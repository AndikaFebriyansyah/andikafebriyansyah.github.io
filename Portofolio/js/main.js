(() => {
  const $ = (s) => document.querySelector(s),
    $$ = (s) => [...document.querySelectorAll(s)];
  $("#year").textContent = new Date().getFullYear();

  // Mobile menu
  const menu = $("#menu"),
    burger = $("#burger");
  burger.onclick = () =>
    burger.setAttribute("aria-expanded", menu.classList.toggle("open"));
  menu.onclick = (e) => {
    if (e.target.tagName === "A") {
      menu.classList.remove("open");
      burger.setAttribute("aria-expanded", false);
    }
  };

  // Active nav link
  // Menu aktif berdasarkan posisi gulir
  const links = $$("#menu a");
  const secs = $$("main section:not(.profile)");
  const setActive = () => {
    let cur = $(".profile").id;
    secs.forEach((s) => {
      if (s.getBoundingClientRect().top <= innerHeight * 0.5) cur = s.id;
    });
    links.forEach((a) => a.classList.toggle("active", a.hash === "#" + cur));
  };
  addEventListener("scroll", setActive, { passive: true });
  setActive();
  // Skill tabs: tab yang bertanda "on" di HTML menjadi kategori awal
  const filter = (cat) =>
    $$(".pill").forEach((p) =>
      p.classList.toggle("hide", p.dataset.cat !== cat),
    );
  $$(".tabs button").forEach(
    (b) =>
      (b.onclick = () => {
        $$(".tabs button").forEach((x) => {
          x.classList.toggle("on", x === b);
          x.setAttribute("aria-pressed", x === b);
        });
        filter(b.dataset.cat);
      }),
  );
  filter($(".tabs .on")?.dataset.cat ?? "hardware");

  // Toast + contact form
  const toast = $("#toast");
  const say = (m) => {
    toast.textContent = m;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3500);
  };
  $("#form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target;
    let ok = true;
    f.querySelectorAll("[required]").forEach((i) => {
      const bad = !i.checkValidity();
      i.classList.toggle("bad", bad);
      if (bad) ok = false;
    });
    if (!ok) return say("Lengkapi semua kolom dengan benar.");
    try {
      const r = await fetch(f.action, {
        method: "POST",
        body: new FormData(f),
        headers: { Accept: "application/json" },
      });
      if (!r.ok) throw 0;
      f.reset();
      say("Pesan terkirim. Terima kasih!");
    } catch {
      say("Pesan gagal terkirim. Coba lagi atau kirim lewat email.");
    }
  });
  // Profile jadi buram saat digulir
  const prof = $(".profile");
  const wide = matchMedia("(min-width: 901px) and (min-height: 640px)");
  let ticking = false;
  const blurProfile = () => {
    const p = wide.matches ? Math.min(scrollY / (innerHeight * 0.5), 1) : 0;
    prof.style.setProperty("--blur", p * 17 + "px");
    prof.style.setProperty("--dim", 1 - p * 0.8);
    prof.style.setProperty("--zoom", 1 + p * 0.05);
    ticking = false;
  };
  addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(blurProfile);
      }
    },
    { passive: true },
  );
  blurProfile();
  // Link ke Profile = kembali ke paling atas (elemen sticky tidak bisa jadi target scroll)
  $$('a[href="#profile"], a[href="#home"]').forEach((a) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      scrollTo({ top: 0, behavior: "smooth" });
    }),
  );
  // Latar navbar muncul setelah profile, plus garis progres gulir
  const nav = $("#nav");
  let navTicking = false;
  const updateNav = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle("is-scrolled", scrollY > innerHeight * 0.5);
    nav.style.setProperty("--progress", max > 0 ? scrollY / max : 0);
    navTicking = false;
  };
  addEventListener(
    "scroll",
    () => {
      if (!navTicking) {
        navTicking = true;
        requestAnimationFrame(updateNav);
      }
    },
    { passive: true },
  );
  updateNav();
})();
