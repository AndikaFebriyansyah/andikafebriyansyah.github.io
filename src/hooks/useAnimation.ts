import { useEffect, useRef, useState, type RefObject } from "react";
import type { FocusWord } from "../types";

/* ==========================================================
   Hook animasi tampilan: muncul saat terlihat dan efek ketik
   ========================================================== */

/* ----- useInView: fade masuk (dipakai Reveal dan galeri proyek) ----- */

/** "off" = tanpa animasi (konten langsung tampil), "hidden" = belum terlihat, "shown" = sudah terlihat */
export type RevealState = "off" | "hidden" | "shown";

/**
 * Mengembalikan ref dan `state`. Pasang data-reveal={state} pada elemen,
 * lalu atur tampilannya dengan varian Tailwind data-[reveal=hidden]:.
 * Efeknya berulang: muncul saat masuk layar, memudar saat keluar.
 */
export function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [animate] = useState(() => typeof IntersectionObserver !== "undefined");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !animate) return;

    const observer = new IntersectionObserver(
      (entries) => setVisible(entries[entries.length - 1].isIntersecting),
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [animate, threshold]);

  const state: RevealState = !animate ? "off" : visible ? "shown" : "hidden";
  return { ref, state };
}

/* ----- useTypewriter: judul section diketik (dipakai SectionHeading) ----- */

// Area "dalam layar" disempitkan 20% atas dan bawah, supaya proses menghapus
// terlihat sebelum judul benar-benar hilang dari layar.
const VIEW_AREA = "-20% 0px -20% 0px";

export function useTypewriter<T extends HTMLElement>(text: string, typeMs = 90, deleteMs = 45) {
  const ref = useRef<T>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let shown = 0;
    let timer = 0;

    const animate = (direction: 1 | -1) => {
      const target = direction > 0 ? text.length : 0;
      const delay = direction > 0 ? typeMs : deleteMs;
      const step = () => {
        if (shown === target) return;
        shown += direction;
        setCount(shown);
        timer = window.setTimeout(step, delay);
      };
      clearTimeout(timer);
      timer = window.setTimeout(step, delay);
    };

    const observer = new IntersectionObserver(
      (entries) => animate(entries[entries.length - 1].isIntersecting ? 1 : -1),
      { rootMargin: VIEW_AREA },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [text, typeMs, deleteMs]);

  return { ref, shown: text.slice(0, count) };
}

/* ----- useWordLoop: kata fokus di hero (dipakai Profile) ----- */

const TYPE_MS = 90; // kecepatan mengetik per huruf
const DELETE_MS = 50; // kecepatan menghapus per huruf
const HOLD_MS = 2000; // lama kata tampil sebelum diganti
const PAUSE_MS = 350; // jeda setelah kata terhapus

function wait(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const id = setTimeout(resolve, ms);
    signal.addEventListener(
      "abort",
      () => {
        clearTimeout(id);
        reject(signal.reason);
      },
      { once: true },
    );
  });
}

/** Kata fokus diketik dan dihapus bergantian. Mulai setelah animasi sapuan pembuka selesai. */
export function useWordLoop(
  focusRef: RefObject<HTMLElement | null>,
  wordRef: RefObject<HTMLElement | null>,
  words: FocusWord[],
) {
  useEffect(() => {
    const focusEl = focusRef.current;
    const wordEl = wordRef.current;
    if (!focusEl || !wordEl) return;

    // Tampilkan kata pertama
    wordEl.textContent = words[0].text;
    focusEl.dataset.word = words[0].key;

    const controller = new AbortController();
    const { signal } = controller;

    async function loop() {
      let index = 0;
      try {
        while (true) {
          await wait(HOLD_MS, signal);
          while (wordEl!.textContent!.length > 0) {
            wordEl!.textContent = wordEl!.textContent!.slice(0, -1);
            await wait(DELETE_MS, signal);
          }
          index = (index + 1) % words.length;
          focusEl!.dataset.word = words[index].key;
          await wait(PAUSE_MS, signal);
          for (const char of words[index].text) {
            wordEl!.textContent += char;
            await wait(TYPE_MS, signal);
          }
        }
      } catch {
        // dibatalkan saat komponen dilepas: abaikan
      }
    }

    const start = () => {
      focusEl.setAttribute("data-intro-done", "");
      void loop();
    };

    const onAnimationEnd = (e: AnimationEvent) => {
      if (e.target === focusEl) start();
    };

    if (focusEl.hasAttribute("data-intro-done")) {
      start(); // mis. setelah hot reload, sapuan sudah selesai
    } else {
      focusEl.addEventListener("animationend", onAnimationEnd, { once: true });
    }

    return () => {
      controller.abort();
      focusEl.removeEventListener("animationend", onAnimationEnd);
    };
  }, [focusRef, wordRef, words]);
}
