export type ProjectStatus =
  "FREELANCE" | "INTERNSHIP" | "RESEARCH" | "WORKSHOP" | "UNDERGRADUATE THESIS" | "COMPETITION";

export interface ProjectImage {
  src: string;
  /** Jarak dari atas panggung galeri, mis. "10%" (boleh negatif, mis. "-5%") */
  top?: string;
  /** Jarak dari kiri panggung galeri, mis. "36%" */
  left?: string;
  /** Lebar foto sebagai persen panggung, mis. "60%" */
  width?: string;
  /** Opsional: tinggi foto sebagai persen panggung, mis. "50%" (jika kosong mengikuti rasio) */
  height?: string;
  /** Rasio foto bila tinggi tidak diisi, mis. "9 / 10" atau "16 / 9" */
  ratio?: string;
  /** Urutan tumpuk: angka lebih besar berada di depan. Bawaan: foto belakang 0, foto depan 1 */
  z?: number;
}

export interface Project {
  id: string;
  status: ProjectStatus;
  statusColor: string;
  year: string;
  org: string;
  /** Opsional: ukuran baris "tahun | organisasi" di kartu */
  orgSize?: string;
  /** Satu elemen = satu baris judul */
  title: string[];
  /** Opsional: ukuran judul khusus (mis. judul skripsi yang panjang) */
  titleSize?: string;
  labelY?: string;
  summary: string;
  banner: string;
  /** aspect = rasio lebar / tinggi panggung galeri, mis. "4 / 5" (bawaan) atau "1 / 1" */
  gallery?: { aspect?: string; back: ProjectImage; front?: ProjectImage };
  detail: {
    title: string;
    responsibilities: string;
    techStack: string[];
    githubUrl: string;
    period?: string;
    overview?: string;
    features?: string[];
    problem?: string;
    approach?: string;
    outcome?: string;
  };
}

export type TimelineIcon = "team" | "work" | "education";

export interface TimelineEntry {
  id: string;
  icon: TimelineIcon;
  role: string;
  org: string;
  badges: [type: string, status: string];
  /** Format "YYYY-MM" */
  start: string;
  end: string;
  description: string;
  achievements: string[];
  image?: { src: string; alt: string };
  link?: { href: string; label: string };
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
