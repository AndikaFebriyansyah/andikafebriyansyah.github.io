// Pop up detail proyek.
// - Dibuka dengan tombol [data-open-modal] di kartunya.
// - Ditutup dengan animasi lewat tombol ×, tombol Close, tombol Esc, atau klik di luar kotak.
// - Tombol × dan hubungan judul-dialog (aria-labelledby) dibuat otomatis,
//   jadi kartu baru tidak perlu menulisnya satu per satu.
(() => {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const CLOSE_ICON =
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>';

  function closeModal(modal) {
    if (!modal.open || modal.classList.contains("is-closing")) return;
    if (reducedMotion.matches) {
      modal.close();
      return;
    }
    const onEnd = (event) => {
      if (event.target !== modal) return;
      modal.removeEventListener("animationend", onEnd);
      modal.classList.remove("is-closing");
      modal.close();
    };
    modal.addEventListener("animationend", onEnd);
    modal.classList.add("is-closing");
  }

  document.querySelectorAll(".project-modal").forEach((modal, index) => {
    // Tombol × otomatis (kalau sudah ada di HTML, hanya isinya yang dilengkapi)
    let closeButton = modal.querySelector(".modal-close");
    if (!closeButton) {
      closeButton = document.createElement("button");
      closeButton.type = "button";
      closeButton.className = "modal-close";
      closeButton.setAttribute("aria-label", "Close dialog");
      modal.prepend(closeButton);
    }
    if (!closeButton.firstElementChild) closeButton.innerHTML = CLOSE_ICON;
    closeButton.addEventListener("click", (event) => {
      event.preventDefault();
      closeModal(modal);
    });

    // Judul pop up otomatis terhubung ke dialognya
    const heading = modal.querySelector("h3");
    if (heading) {
      heading.id ||= `modal-title-${index + 1}`;
      modal.setAttribute("aria-labelledby", heading.id);
    }

    // Tombol Close di bagian bawah (form method="dialog")
    modal.querySelectorAll('form[method="dialog"]').forEach((form) =>
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        closeModal(modal);
      }),
    );

    // Tombol Esc
    modal.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeModal(modal);
    });

    // Klik di luar kotak
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal(modal);
    });
  });

  // Tombol View detail
  document.querySelectorAll("[data-open-modal]").forEach((button) => {
    const modal = button.closest(".project").querySelector(".project-modal");
    button.addEventListener("click", () => modal.showModal());
  });
})();
