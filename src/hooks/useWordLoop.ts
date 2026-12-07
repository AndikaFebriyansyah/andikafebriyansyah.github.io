import { useEffect, type RefObject } from "react";
import { prefersReducedMotion } from "../animations/motion";
import type { FocusWord } from "../types";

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

/**
 * Kata fokus diketik dan dihapus bergantian. Mulai setelah animasi sapuan
 * pembuka selesai. Jika "kurangi gerakan" aktif, kata pertama tampil diam.
 */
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
    if (prefersReducedMotion()) return;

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
