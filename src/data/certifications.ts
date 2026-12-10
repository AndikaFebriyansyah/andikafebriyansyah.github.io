import type { Certification } from "../types";

// Gambar (WebP) ada di public/images/certifications/. Satu objek per gambar.
// kind "certificate": dokumen sertifikat. Yang landscape tampil di baris pertama,
//   yang portrait (tinggi > lebar) tampil di kolom kanan setinggi dua baris.
// kind "badge": lencana kecil di baris kedua (mis. Credly). Isi "url" agar bisa diklik.
// width dan height = ukuran asli gambar dalam piksel.
export const certifications: Certification[] = [
  {
    title: "Microprocessor-based Systems Practicum Assistant (UPNVJ)",
    label: "Microprocessor-based Systems Practicum Assistant (UPNVJ)",
    image: "images/certifications/certification-aslab.webp",
    width: 1400,
    height: 990,
    kind: "certificate",
  },
  {
    title: "3rd Place Hackathon 2024 (United Tractors)",
    label: "3rd Place Hackathon 2024 (United Tractors)",
    image: "images/certifications/award-ut.webp",
    width: 800,
    height: 565,
    kind: "certificate",
    award: true,
  },
  {
    title: "Finalist Robotics Tournament 2024 (PRSI)",
    label: "Finalist Robotics Tournament 2024 (PRSI)",
    image: "images/certifications/award-prsi.webp",
    width: 800,
    height: 565,
    kind: "certificate",
    award: true,
  },
  {
    title: "Solar Panel Installation Training (BBPVP Bekasi)",
    label: "Solar Panel Installation Training (BBPVP Bekasi)",
    image: "images/certifications/certification-plts.webp",
    width: 1240,
    height: 1754,
    kind: "certificate",
  },

  // Lencana Credly: simpan gambar lencana sebagai WebP di folder yang sama, lalu hapus tanda "//".
  {
    title: "Computer Hardware Basics (Cisco)",
    image: "images/certifications/computer-hardware-basics.webp",
    width: 680,
    height: 680,
    kind: "badge",
    url: "https://www.credly.com/badges/aecc31b7-ae9e-45f6-9aad-7cba114c2a7b",
  },
  {
    title: "IT Support Basics (Cisco)",
    image: "images/certifications/it-support-basics.webp",
    width: 680,
    height: 680,
    kind: "badge",
    url: "https://www.credly.com/badges/d3ffbbe6-7e62-4574-bc6d-54ad2e45d109",
  },
  {
    title: "Operating Systems Basics (Cisco)",
    image: "images/certifications/operating-systems-basics.webp",
    width: 680,
    height: 680,
    kind: "badge",
    url: "https://www.credly.com/badges/5c5ba2d4-5b74-4b29-b336-03885c3fd720",
  },
];
