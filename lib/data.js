// Central content store for the whole site.
// Every user-facing string lives here in both Indonesian (id) and English (en),
// so components just read `dict.section.key` instead of juggling data-i18n attributes.

export const profile = {
  name: "Ahmad Sabili Alghifari",
  email: "ahmadsabili0081@gmail.com",
  instagramHandle: "@ahmdsblii",
  instagramUrl: "https://www.instagram.com/ahmdsblii/",
  githubHandle: "ahmadsabili0081",
  githubUrl: "https://github.com/ahmadsabili0081/",
  linkedinUrl: "https://www.linkedin.com/in/ahmadsabilialghifari/",
  location: "Tangerang, Indonesia",
  cvPath: "/cv/AhmadSabili_CV.pdf",
};

export const typedStrings = {
  id: [
    "Front-End Developer",
    "React",
    "PHP Laravel & CodeIgniter",
    "UI yang hidup & responsif",
  ],
  en: [
    "Front-End Developer",
    "React",
    "PHP Laravel & CodeIgniter",
    "Interfaces that feel alive",
  ],
};

export const dictionary = {
  id: {
    common: {
      title: "Web Developer",
      available: "Tersedia untuk kerja",
      contactInfo: "Info kontak",
      location: "Lokasi",
      downloadCv: "↓ Unduh CV",
      nav: { about: "Tentang", resume: "Resume", portfolio: "Portofolio", contact: "Kontak" },
    },
    about: {
      eyebrow: "// tentang",
      titleHtml: 'Membangun antarmuka yang terasa <span class="grad-text">hidup</span>.',
      introHtml:
        'Aku lulusan baru <strong>Sistem Informasi</strong> dengan pengalaman magang langsung sebagai Front-End Developer. Aku suka mengubah file desain jadi antarmuka yang benar-benar berfungsi sesuai tampilannya — transisi, spacing, sampai detail kecil yang bikin sebuah situs terasa selesai. Berbasis di <strong>Tangerang, Indonesia</strong>, terbuka untuk posisi front-end dan web developer.',
      focus: "Fokus saat ini:",
      doingHeading: "Yang sedang aku kerjakan",
      services: [
        {
          title: "Pengembangan Front-End",
          desc: "Mengubah desain jadi antarmuka yang responsif dan interaktif dengan kode yang rapi dan mudah dirawat.",
        },
        {
          title: "Layout Responsif",
          desc: "Memastikan setiap layout tetap rapi di desktop, tablet, maupun mobile.",
        },
        {
          title: "Motion & Interaksi",
          desc: "Menambahkan transisi dan micro-interaction yang bikin sebuah antarmuka terasa selesai.",
        },
        {
          title: "Integrasi CMS & Backend",
          desc: "Menghubungkan antarmuka ke PHP/CodeIgniter dan MySQL untuk halaman yang dinamis dan berbasis data.",
        },
      ],
      toolsHeading: "Perangkat & teknologi",
      numbersHeading: "Sekilas dalam angka",
      stats: [
        { target: 3, suffix: "+", label: "Tahun pengalaman" },
        { target: 14, suffix: "+", label: "Proyek dibuat" },
        { target: 3, suffix: "", label: "Perusahaan tempat bekerja" },
        { target: 2, suffix: "", label: "Bahasa situs (ID/EN)" },
      ],
    },
    resume: {
      eyebrow: "// resume",
      title: "Tempat aku pernah bekerja",
      intro: "Setiap peran yang pernah aku jalani, dari yang paling baru sampai yang pertama.",
    },
    portfolio: {
      eyebrow: "// portfolio",
      title: "Hal-hal yang pernah aku buat",
      intro: "Proyek yang dibuat selama magang dan sebagai latihan langsung untuk mempelajari konsep baru.",
      filters: { all: "Semua", internship: "Magang", exercise: "Latihan" },
      showMore: "Lihat lebih ↓",
      tags: { internship: "Website Magang", exercise: "Website Latihan" },
      view: "↗ Lihat situs",
    },
    contact: {
      eyebrow: "// contact",
      title: "Yuk, mulai obrolan",
      intro: "Punya proyek atau peluang kerja sama? Kirim pesan dan aku akan segera membalas.",
      form: {
        name: "Nama",
        namePh: "Nama kamu",
        email: "Alamat email",
        message: "Pesan",
        messagePh: "Ceritakan tentang proyekmu...",
        submit: "Kirim pesan →",
      },
    },
    chat: {
      title: "Tanya soal Ahmad",
      subtitle: "Biasanya balas instan",
      greeting: 'Hai! Tanya aja soal pengalaman, skill, atau project Ahmad. Contoh: "Berapa lama pengalaman Laravel?"',
      placeholder: "Ketik pertanyaan...",
      typing: "Mengetik...",
      error: "Maaf, ada gangguan. Coba lagi ya, atau langsung email ke ahmadsabili0081@gmail.com",
      failed: "Gagal terhubung ke server. Coba lagi nanti.",
    },
    duration: { year: "thn", month: "bln", minOneMonth: "1 bln" },
  },
  en: {
    common: {
      title: "Web Developer",
      available: "Available for work",
      contactInfo: "Contact info",
      location: "Location",
      downloadCv: "↓ Download CV",
      nav: { about: "About", resume: "Resume", portfolio: "Portfolio", contact: "Contact" },
    },
    about: {
      eyebrow: "// about",
      titleHtml: 'Building interfaces that feel <span class="grad-text">alive</span>.',
      introHtml:
        "I'm a recent <strong>Information Systems</strong> graduate with hands-on internship experience as a Front-End Developer. I love turning design files into interfaces that truly work the way they look — transitions, spacing, down to the small details that make a site feel finished. Based in <strong>Tangerang, Indonesia</strong>, open to front-end and web developer roles.",
      focus: "Currently focused on:",
      doingHeading: "What I'm currently doing",
      services: [
        {
          title: "Front-End Development",
          desc: "Turning designs into responsive, interactive interfaces with clean, maintainable code.",
        },
        {
          title: "Responsive Layouts",
          desc: "Making sure every layout stays clean across desktop, tablet, and mobile.",
        },
        {
          title: "Motion & Interaction",
          desc: "Adding transitions and micro-interactions that make an interface feel finished.",
        },
        {
          title: "CMS & Backend Integration",
          desc: "Connecting interfaces to PHP/CodeIgniter and MySQL for dynamic, data-driven pages.",
        },
      ],
      toolsHeading: "Tools & technologies",
      numbersHeading: "By the numbers",
      stats: [
        { target: 3, suffix: "+", label: "Years of experience" },
        { target: 14, suffix: "+", label: "Projects built" },
        { target: 3, suffix: "", label: "Companies worked with" },
        { target: 2, suffix: "", label: "Site languages (ID/EN)" },
      ],
    },
    resume: {
      eyebrow: "// resume",
      title: "Places I've worked",
      intro: "Every role I've held, from the most recent to the first.",
    },
    portfolio: {
      eyebrow: "// portfolio",
      title: "Things I've built",
      intro: "Projects made during internships and as hands-on exercises to learn new concepts.",
      filters: { all: "All", internship: "Internship", exercise: "Exercise" },
      showMore: "Show more ↓",
      tags: { internship: "Website Internship", exercise: "Website Exercise" },
      view: "↗ View site",
    },
    contact: {
      eyebrow: "// contact",
      title: "Let's get in touch",
      intro: "Have a project or an opportunity in mind? Send a message and I'll get back to you.",
      form: {
        name: "Name",
        namePh: "Your name",
        email: "Email address",
        message: "Message",
        messagePh: "Tell me about your project...",
        submit: "Send message →",
      },
    },
    chat: {
      title: "Ask about Ahmad",
      subtitle: "Usually replies instantly",
      greeting: 'Hi! Ask anything about Ahmad\u2019s experience, skills, or projects. E.g. "How long has he used Laravel?"',
      placeholder: "Type a question...",
      typing: "Typing...",
      error: "Sorry, something went wrong. Try again, or email ahmadsabili0081@gmail.com directly.",
      failed: "Couldn't connect to the server. Please try again later.",
    },
    duration: { year: "yr", month: "mo", minOneMonth: "1 mo" },
  },
};

// tools shown in the marquee — names are language-independent
export const tools = [
  { name: "JavaScript", img: "/images/js.png" },
  { name: "React", img: "/images/React.webp" },
  { name: "Next.js", icon: "nextjs" },
  { name: "Node.js", icon: "nodejs" },
  { name: "PHP", img: "/images/php.png" },
  { name: "Laravel", icon: "laravel" },
  { name: "CodeIgniter", img: "/images/codegniter.webp" },
  { name: "MySQL", img: "/images/Mysql.png" },
  { name: "Sass", img: "/images/sass.png" },
  { name: "Bootstrap", img: "/images/bs.webp" },
  { name: "VS Code", img: "/images/visual.png" },
  { name: "Git", img: "/images/git.png" },
];

export const experience = [
  {
    dateStart: "Sep 2025",
    dateEnd: "Saat ini 2026",
    dateEndEn: "Present 2026",
    badge: "Kontrak",
    badgeEn: "Contract",
    org: "PT. Jadin Pratama",
    title: "Web Developer",
    list: [
      "Membangun, mengembangkan, memperbaiki error, dan memodifikasi sistem Internal menggunakan PHP (CodeIgniter, Laravel), Node JS, Postgree, JavaScript (jQuery, Ajax), HTML, CSS, Bootstrap, serta database (MySQL, SQL Server).",
      "Berusaha memanfaatkan berbagai pengetahuan, keterampilan, dan pengalaman untuk berkembang menjadi Web Developer.",
    ],
    listEn: [
      "Built, developed, debugged, and maintained internal systems using PHP (CodeIgniter, Laravel), Node.js, PostgreSQL, JavaScript (jQuery, Ajax), HTML, CSS, Bootstrap, and databases (MySQL, SQL Server).",
      "Applying a range of knowledge, skills, and experience to grow as a Web Developer.",
    ],
  },
  {
    dateStart: "Agu 2024",
    dateEnd: "Agu 2025",
    dateEndEn: "Aug 2025",
    dateStartEn: "Aug 2024",
    badge: "Kontrak",
    badgeEn: "Contract",
    org: "PT. Shan Information System",
    title: "Web Developer",
    list: [
      "Membangun, mengembangkan, memperbaiki error, dan memodifikasi sistem ERP dan Akuntansi berbasis website menggunakan PHP (CodeIgniter), JavaScript (jQuery, Ajax), HTML, CSS, Bootstrap, serta database (MySQL, SQL Server).",
      "Berusaha memanfaatkan berbagai pengetahuan, keterampilan, dan pengalaman untuk berkembang menjadi Web Developer.",
      "Menguasai serta berpengalaman dalam membuat query pada MySQL & SQL Server.",
    ],
    listEn: [
      "Built, developed, debugged, and maintained a web-based ERP and Accounting system using PHP (CodeIgniter), JavaScript (jQuery, Ajax), HTML, CSS, Bootstrap, and databases (MySQL, SQL Server).",
      "Applying a range of knowledge, skills, and experience to grow as a Web Developer.",
      "Skilled and experienced writing queries for MySQL & SQL Server.",
    ],
  },
  {
    dateStart: "Des 2023",
    dateEnd: "Feb 2024",
    dateStartEn: "Dec 2023",
    dateEndEn: "Feb 2024",
    badge: "Magang",
    badgeEn: "Internship",
    org: "Reach U Solutions",
    title: "Web Developer",
    list: [
      "Mempelajari HMVC (Hierarchical Model View Controller), memisahkan kontrol ke dalam modul-modul yang rapi",
      "Membangun dan merilis fitur baru pada proyek yang sedang berjalan sesuai arahan mentor",
      "Berlatih menulis kode yang terstruktur dan rapi sesuai bimbingan mentor",
    ],
    listEn: [
      "Learned HMVC (Hierarchical Model View Controller), separating logic into clean, organized modules",
      "Built and shipped new features on an ongoing project under mentor guidance",
      "Practiced writing clean, structured code following mentor guidance",
    ],
  },
  {
    dateStart: "Okt 2021",
    dateEnd: "Des 2021",
    dateStartEn: "Oct 2021",
    dateEndEn: "Dec 2021",
    badge: "Magang",
    badgeEn: "Internship",
    org: "PT. Ardiona Sinergi Kreatif",
    title: "Front-End Developer",
    list: [
      "Mengubah elemen desain UI menjadi antarmuka situs yang berfungsi",
      "Menambahkan animasi dan transisi untuk meningkatkan pengalaman pengguna",
      "Memastikan layout tetap rapi di desktop, tablet, dan mobile",
      "Mempelajari metodologi penulisan CSS BEM (Block-Element-Modifier)",
    ],
    listEn: [
      "Turned UI design elements into a working site interface",
      "Added animations and transitions to improve the user experience",
      "Kept layouts clean across desktop, tablet, and mobile",
      "Learned the BEM (Block-Element-Modifier) CSS methodology",
    ],
  },
  {
    dateStart: "Sep 2021",
    dateEnd: "Okt 2021",
    dateStartEn: "Sep 2021",
    dateEndEn: "Oct 2021",
    badge: "Paruh waktu",
    badgeEn: "Part-time",
    org: "Vaksinasi Merdeka Polda Metro Jaya",
    title: "Entri Data",
    titleEn: "Data Entry",
    list: [
      "Menginput data individu yang sudah divaksin ke sistem P-Care",
      "Melaporkan data ke pihak berwenang pusat untuk keperluan pemantauan",
      "Memastikan semua peralatan yang dibutuhkan selama proses selalu siap dan tersedia",
    ],
    listEn: [
      "Entered vaccinated individuals' data into the P-Care system",
      "Reported data to central authorities for monitoring purposes",
      "Made sure all equipment needed during the process was ready and available",
    ],
  },
  {
    dateStart: "Jul 2018",
    dateEnd: "Des 2021",
    dateStartEn: "Jul 2018",
    dateEndEn: "Dec 2021",
    badge: "Penuh waktu",
    badgeEn: "Full-time",
    org: "Paud Nurul Iman",
    title: "Staf Administrasi",
    titleEn: "Administrative Staff",
    list: [
      "Mengelola data siswa yang masuk dan keluar di aplikasi Dapodik",
      "Menyiapkan surat-menyurat untuk siswa, orang tua, dan kegiatan sekolah",
      "Membantu kepala sekolah menyiapkan anggaran sekolah menggunakan ARKAS",
    ],
    listEn: [
      "Managed enrolled/departed student records in the Dapodik application",
      "Prepared correspondence for students, parents, and school activities",
      "Helped the principal prepare the school budget using ARKAS",
    ],
  },
];

export const projects = [
  { title: "Recipe Website (localStorage)", tag: "exercise", url: "https://ahmadsabili0081.github.io/RecipeApps/", img: "/images/recipeApps.png" },
  { title: "Note App (localStorage)", tag: "exercise", url: "https://ahmadsabili0081.github.io/notesApp/", img: "/images/notesApps.png" },
  { title: "Whack-a-Mole", tag: "exercise", url: "https://ahmadsabili0081.github.io/pukul-tikus/", img: "/images/whack-a-mole.png" },
  { title: "Music Player", tag: "exercise", url: "https://ahmadsabili0081.github.io/MusicAppss/", img: "/images/MusicPlayer.png" },
  { title: "Osiris Landing Website", tag: "exercise", url: "https://ahmadsabili0081.github.io/osirisLanding/", img: "/images/OsirisLanding.png" },
  { title: "Movie List", tag: "exercise", url: "https://ahmadsabili0081.github.io/MovieList/", img: "/images/MovieList.png" },
  { title: "House Landing Website", tag: "exercise", url: "https://ahmadsabili0081.github.io/House/", img: "/images/HouseLandingEdit.png" },
  { title: "Ilo Landing Website", tag: "internship", url: "https://ahmadsabili0081.github.io/Landingpage/", img: "/images/IloLanding.png" },
  { title: "Booking Book (localStorage)", tag: "exercise", url: "https://ahmadsabili0081.github.io/BookingBook/", img: "/images/bookingBook.png" },
  { title: "Quiz Website", tag: "exercise", url: "https://ahmadsabili0081.github.io/quizApps/", img: "/images/quizApp.png" },
  { title: "Adira Landing Website", tag: "internship", url: "https://ahmadsabili0081.github.io/AdiraLandingpage/", img: "/images/AdiraLanding.png" },
  { title: "Migas Landing Website", tag: "internship", url: "https://ahmadsabili0081.github.io/MigasNews/", img: "/images/MigasNews.png" },
  { title: "Memory Game", tag: "exercise", url: "https://ahmadsabili0081.github.io/memoryGame/", img: "/images/memoryGame.png" },
  { title: "Todo Apps", tag: "exercise", url: "https://ahmadsabili0081.github.io/TodoApps/", img: "/images/todoApps.png" },
];

export const CHAT_API_URL = "https://portofolio-chat-backend.vercel.app/api/chat";
