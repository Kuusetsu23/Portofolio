// ============================================================
//  DATA PORTOFOLIO — Edit file ini untuk update kontenmu
//  Semua teks, project, skill, dan kontak ada di sini.
// ============================================================

export const profile = {
  name: "Moh Fiqhi",
  // Headline utama di hero section
  role: "Fullstack Developer",
  // Sub-spesialisasi sebagai pembeda
  specialty: "AR/VR & Interactive Tech",
  // Tagline 1 kalimat
  tagline:
    "Membangun aplikasi web fullstack dan pengalaman interaktif AR/VR — dari REST API yang rapi sampai dunia virtual yang imersif.",
  // Paragraf about (boleh kamu ganti dengan cerita versimu sendiri)
  about: [
    "Saya seorang Fullstack Developer yang senang membangun produk digital dari hulu ke hilir — mulai dari merancang API, mengelola database, sampai membuat antarmuka yang nyaman dipakai.",
    "Selain web, saya punya ketertarikan khusus di bidang AR/VR dan teknologi interaktif menggunakan Unity & C#. Saya juga aktif mengasah kemampuan di bidang cybersecurity melalui platform seperti TryHackMe.",
    "Saya selalu antusias mempelajari teknologi baru dan mencari tantangan untuk menyelesaikan masalah nyata lewat kode.",
  ],
  location: "Indonesia",
  avatarUrl: "https://github.com/Kuusetsu23.png",
  resumeUrl: "", // isi link CV/Resume kalau ada (mis. Google Drive / PDF)
};

export const contact = {
  email: "your-email@example.com", // ← GANTI dengan email aktifmu
  github: "https://github.com/Kuusetsu23",
  linkedin: "https://linkedin.com/in/your-profile", // ← GANTI dengan LinkedIn-mu
  // Opsional, kosongkan ("") kalau tidak mau ditampilkan
  tryhackme: "https://tryhackme.com/p/your-username",
  discord: "",
};

// ── SKILLS ──────────────────────────────────────────────────
// Dikelompokkan per kategori. Icon pakai nama dari react-icons.
export const skillGroups = [
  {
    category: "Frontend",
    skills: [
      { name: "JavaScript", icon: "SiJavascript", color: "#F7DF1E" },
      { name: "TypeScript", icon: "SiTypescript", color: "#3178C6" },
      { name: "React", icon: "SiReact", color: "#61DAFB" },
      { name: "Next.js", icon: "SiNextdotjs", color: "#ffffff" },
      { name: "HTML5", icon: "SiHtml5", color: "#E34F26" },
      { name: "CSS3", icon: "SiCss", color: "#1572B6" },
      { name: "Tailwind CSS", icon: "SiTailwindcss", color: "#06B6D4" },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", icon: "SiNodedotjs", color: "#5FA04E" },
      { name: "TypeScript", icon: "SiTypescript", color: "#3178C6" },
      { name: "Go", icon: "SiGo", color: "#00ADD8" },
      { name: "Laravel", icon: "SiLaravel", color: "#FF2D20" },
      { name: "PHP", icon: "SiPhp", color: "#777BB4" },
    ],
  },
  {
    category: "Mobile & Desktop",
    skills: [
      { name: "Java", icon: "FaJava", color: "#f89820" },
      { name: "C#", icon: "TbBrandCSharp", color: "#239120" },
      { name: "C++", icon: "SiCplusplus", color: "#00599C" },
    ],
  },
  {
    category: "AR/VR & Game",
    skills: [
      { name: "Unity", icon: "SiUnity", color: "#ffffff" },
      { name: "C#", icon: "TbBrandCSharp", color: "#239120" },
    ],
  },
  {
    category: "Tools & Lainnya",
    skills: [
      { name: "Git", icon: "SiGit", color: "#F05032" },
      { name: "GitHub", icon: "SiGithub", color: "#ffffff" },
      { name: "Docker", icon: "SiDocker", color: "#2496ED" },
      { name: "Cybersecurity", icon: "SiTryhackme", color: "#212C42" },
    ],
  },
];

// ── PROJECTS ────────────────────────────────────────────────
// featured: true → tampil menonjol di atas
export type Project = {
  title: string;
  description: string;
  tags: string[];
  category: "Web" | "Backend" | "AR/VR" | "Mobile";
  repo: string;
  demo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "Taskflow API",
    description:
      "REST API untuk manajemen tugas (task management) dibangun dengan TypeScript. Mencakup autentikasi, CRUD task, dan arsitektur backend yang rapi.",
    tags: ["TypeScript", "Node.js", "REST API"],
    category: "Backend",
    repo: "https://github.com/Kuusetsu23/Taskflow-API",
    featured: true,
  },
  {
    title: "360 Video AR/VR",
    description:
      "Pengalaman menonton video 360° secara imersif menggunakan Unity & C#. Mengeksplorasi teknologi virtual reality untuk konten interaktif.",
    tags: ["C#", "Unity", "VR", "360 Video"],
    category: "AR/VR",
    repo: "https://github.com/Kuusetsu23/360-Video-AR-VR",
    featured: true,
  },
  {
    title: "AR Virtual Ball Balance",
    description:
      "Game/simulasi keseimbangan bola berbasis Augmented Reality dengan Unity. Memanfaatkan interaksi fisika real-time di dunia AR.",
    tags: ["C#", "Unity", "AR", "Physics"],
    category: "AR/VR",
    repo: "https://github.com/Kuusetsu23/ARVirtualBallBalance",
    featured: true,
  },
  {
    title: "Weather Dashboard",
    description:
      "Dashboard cuaca interaktif yang menampilkan data real-time dari API cuaca. Dibangun dengan JavaScript dengan UI yang clean dan responsif.",
    tags: ["JavaScript", "API", "Dashboard"],
    category: "Web",
    repo: "https://github.com/Kuusetsu23/Weather-Dashboard",
  },
  {
    title: "UTS Web (Laravel)",
    description:
      "Aplikasi web fullstack menggunakan Laravel & Blade. Proyek yang mendemonstrasikan kemampuan membangun aplikasi server-side rendering.",
    tags: ["Laravel", "PHP", "Blade", "MySQL"],
    category: "Web",
    repo: "https://github.com/Kuusetsu23/UTS_WEB",
  },
  {
    title: "Todo List App",
    description:
      "Aplikasi pencatat tugas dengan JavaScript. Fitur tambah, hapus, dan tandai selesai dengan penyimpanan lokal.",
    tags: ["JavaScript", "LocalStorage", "DOM"],
    category: "Web",
    repo: "https://github.com/Kuusetsu23/TodoList",
  },
];

// Daftar nav links
export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
