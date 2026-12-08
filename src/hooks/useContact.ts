import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { site } from "../data/links";

/* ==========================================================
   Hook untuk section Contact: pesan toast dan pengiriman form
   ========================================================== */

/* ----- useToast: pesan kecil di pojok layar ----- */

const DURATION_MS = 3500;

export function useToast() {
  const [message, setMessage] = useState("");
  const [visible, setVisible] = useState(false);
  const timer = useRef<number>(0);

  const say = useCallback((text: string) => {
    clearTimeout(timer.current);
    setMessage(text);
    setVisible(true);
    timer.current = window.setTimeout(() => setVisible(false), DURATION_MS);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  return { message, visible, say };
}

/* ----- useContactForm: validasi dan pengiriman form ----- */

export function useContactForm(notify: (message: string) => void) {
  const [invalid, setInvalid] = useState<ReadonlySet<string>>(new Set());
  const [sending, setSending] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget; // simpan sebelum await, nilainya hilang setelahnya

    const bad = new Set<string>();
    form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("[required]").forEach((field) => {
      if (!field.checkValidity()) bad.add(field.name);
    });
    setInvalid(bad);
    if (bad.size > 0) return notify("Lengkapi semua kolom dengan benar.");

    if (site.formEndpoint.includes("YOUR_FORM_ID")) {
      return notify("Form belum dikonfigurasi. Kirim lewat email dulu.");
    }

    setSending(true);
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      notify("Pesan terkirim. Terima kasih!");
    } catch {
      notify("Pesan gagal terkirim. Coba lagi atau kirim lewat email.");
    } finally {
      setSending(false);
    }
  };

  return { invalid, sending, onSubmit };
}
