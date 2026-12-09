# 🎂 Her Special Day — Birthday Website Template

Website ucapan ulang tahun bergaya "starry night" seperti di video:
countdown → surat diketik → foto polaroid → video → birthday wishes → **Your Special Day**.

Dibuat dengan **React + TypeScript + Vite**. Tidak perlu database — semuanya statis.

## Cara menjalankan

```bash
npm install
npm run dev      # buka http://localhost:5173
npm run build    # versi produksi di folder dist/
```

## ✏️ Cara mengedit konten (PALING PENTING)

**Semua teks, tanggal, dan daftar foto ada di SATU file: `src/content.ts`**
Ganti tulisannya di situ, tidak perlu menyentuh komponen lain.

1. **Tanggal & jam ultah** → `birthday: "2026-12-10T00:00:00"`
   (countdown & tombol "OPEN HER GIFT" otomatis aktif saat waktu ini lewat)
2. **Ucapan surat** → `letter.paragraphs` (tiap elemen = 1 paragraf)
3. **Foto-foto** → taruh foto asli ke `public/photos/` dengan nama yang sama
   (`photo1.jpg` … `photo7.jpg`) atau ganti nama & jumlah di `gallery.photos`.
   Boleh lebih/kurang dari 7 — tinggal tambah/hapus baris `{ src, caption, tilt }`.
4. **Video kejutan** → timpa `public/videos/message.mp4` (atau kosongkan `video.src` jadi `""` untuk mematikan layar video)

## Struktur proyek

```
src/
  content.ts        ← SEMUA konten di sini
  App.tsx           ← alur halaman (countdown → letter → gallery → video → special)
  index.css         ← warna, font, gaya (warna utama di :root)
  components/
    StarField.tsx   ← langit berbintang animasi
    Countdown.tsx   ← layar hitung mundur
    Letter.tsx      ← surat efek diketik
    Gallery.tsx     ← polaroid
    VideoScreen.tsx ← pesan video
    SpecialDay.tsx  ← "Your Special Day" + buka hadiah
public/
  photos/           ← taruh fotomu di sini
  videos/           ← taruh videomu di sini
```

Catatan: `tsconfig` di set strict — kalau `npm run build` protes tipe, cukup
ikuti pesan errornya (biasanya typo di `content.ts`).
