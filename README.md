# Ahmad Sabili — Portfolio (Next.js + Tailwind)

Hasil migrasi dari HTML/CSS/jQuery+GSAP ke **Next.js (App Router) + React + Tailwind CSS**.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Build production

```bash
npm run build
npm start
```

## Struktur

- `app/` — root layout, global CSS, halaman utama (`page.js` merender `PageShell`)
- `components/` — semua komponen UI (Sidebar, Navbar, Timeline, ChatWidget, dst.)
- `components/pages/` — 4 "halaman" tab: About, Resume, Portfolio, Contact
- `lib/data.js` — semua teks (ID/EN), data proyek, dan data pengalaman kerja
- `lib/ThemeProvider.jsx` / `lib/LangProvider.jsx` — context untuk dark/light mode & bahasa
- `hooks/` — custom hook kecil (scroll listener untuk progress bar timeline)
- `public/images/`, `public/cv/` — aset gambar & CV (disalin dari proyek asli)

## Catatan migrasi

- Animasi GSAP + ScrollTrigger diganti dengan `IntersectionObserver` + CSS transition (`RevealEl`, `StatCounter`, `Timeline`).
- `typed.js` diganti custom hook typewriter kecil (`TypedRoles.jsx`) — tanpa dependency tambahan.
- jQuery dihapus total; semua interaksi (tema, bahasa, filter proyek, form, chat) memakai React state.
- Endpoint chatbot (`CHAT_API_URL` di `lib/data.js`) tetap memanggil backend yang sama seperti versi lama.
- Form kontak tetap membuka `mailto:` seperti aslinya (belum terhubung ke backend email).
- Breakpoint mobile memakai arbitrary Tailwind variant `max-[980px]:` supaya persis dengan breakpoint situs lama (980px).

## Yang mungkin ingin kamu lanjutkan

- Ganti form kontak dari `mailto:` ke API route Next.js (`app/api/contact/route.js`) + provider email (Resend/Nodemailer) kalau mau submit langsung tanpa membuka aplikasi email.
- Tambahkan `next/image` remote pattern kalau nanti gambar proyek di-hosting eksternal.
