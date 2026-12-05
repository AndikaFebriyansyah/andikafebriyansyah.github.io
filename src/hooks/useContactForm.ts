import { useState, type FormEvent } from "react";
import { site } from "../data/links";

export function useContactForm(notify: (message: string) => void) {
  const [invalid, setInvalid] = useState<ReadonlySet<string>>(new Set());
  const [sending, setSending] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget; // simpan sebelum await, nilainya hilang setelahnya

    const bad = new Set<string>();
    form
      .querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("[required]")
      .forEach((field) => {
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