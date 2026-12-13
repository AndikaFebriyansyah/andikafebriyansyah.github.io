export type ProjectStatus = "WORK" | "WORKSHOP" | "THESIS" | "COMPETITION";

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  id: string;
  status: ProjectStatus;
  statusColor: string;
  year: string;
  org: string;
  /** Satu elemen = satu baris judul */
  title: string[];
  /** Opsional: ukuran judul khusus (mis. judul skripsi yang panjang) */
  titleSize?: string;
  labelY?: string;
  summary: string;
  banner: string;
  gallery?: { back: ProjectImage; front: ProjectImage };
  detail: {
    title: string;
    responsibilities: string;
    techStack: string[];
    githubUrl: string;
  };
}

export type TimelineIcon = "team" | "work" | "education";

export interface TimelineEntry {
  id: string;
  icon: TimelineIcon;
  location: string;
  role: string;
  org: string;
  badges: [type: string, status: string];
  /** Format "YYYY-MM" */
  start: string;
  end: string;
  description: string;
  achievements: string[];
  link?: { href: string; label: string };
}

export interface TimelineGroup {
  title: string;
  entries: TimelineEntry[];
}

export interface Skill {
  name: string;
  /** Bentuk ikon: atribut "d" dari SVG 24x24 */
  icon: string;
  /** "brand" = logo merek (terisi, default), "line" = ikon garis sederhana */
  style?: "brand" | "line";
  /** Warna saat disorot (hex) */
  color: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  /** Kalimat singkat di bawah daftar skill */
  description: string;
  items: Skill[];
}

export interface Certification {
  /** Dipakai sebagai teks alternatif gambar */
  title: string;
  /** Teks pendek saat gambar disorot (opsional, default: title) */
  label?: string;
  /** Path di folder public/, mis. "images/certifications/aws.webp" */
  image: string;
  /** Ukuran asli gambar dalam piksel (mencegah halaman bergeser saat gambar dimuat) */
  width: number;
  height: number;
  /** "certificate" = dokumen sertifikat, "badge" = lencana kecil (mis. Credly). Gambar tegak otomatis masuk kolom tinggi di kanan. */
  kind: "badge" | "certificate";
  /** Opsional: tautan saat gambar diklik, mis. halaman verifikasi */
  url?: string;
  /** Penghargaan/kejuaraan (bukan sertifikat pelatihan): garis sorot berwarna emas */
  award?: boolean;
}

/** Kunci dipakai CSS untuk warna: .profile-focus[data-word="..."] */
export type FocusKey = "embedded" | "iot" | "automation" | "control";

export interface FocusWord {
  key: FocusKey;
  text: string;
}

export type ContactId = "email" | "linkedin" | "github" | "instagram" | "whatsapp";

export interface ContactItem {
  id: ContactId;
  label: string;
  /** Teks pendek yang tampil di bawah judul (alamat email, username, nomor) */
  handle: string;
  description: string;
  href: string;
}
