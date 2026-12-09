/* ============================================================
   ✦  SEMUA KONTEN WEBSITE DI-EDIT DI FILE INI SAJA  ✦
   ============================================================ */

export const config = {
  /* ---------- 1. WAKTU ---------- */
  // Tanggal & jam ultah (countdown berakhir di sini).
  // Format: "TAHUN-BULAN-TANGGAL jam:menit:detik" (waktu lokal komputer).
  // Contoh di bawah: 10 Desember 2026 jam 00:00 malam.
  birthday: "2026-12-10T00:00:00",

  /* ---------- 2. LAYAR COUNTDOWN ---------- */
  countdown: {
    label: "✦ MENGHITUNG HARI ✦",
    titleLine1: "Your Special Day",
    titleLine2: "is Coming",
    subtitle: "I love u more more ❤",
    units: { days: "HARI", hours: "JAM", minutes: "MENIT", seconds: "DETIK" },
    // Tombol ini otomatis muncul/aktif saat countdown habis.
    // Catatan yang muncul ketika countdown sudah habis.
    note: "Hari ini hari spesialmu ✨",
    openButton: "• OPEN HER GIFT 🎁 •",
    waitingText: "Masih sabar ya... jangan dibuka sebelum waktunya 🤫",
    // SEMENTARA: true = tombol langsung aktif tanpa tunggu countdown (buat cek-cek).
    previewUnlock: true,
  },

  /* ---------- 3. SURAT (EFEK DIKETIK) ---------- */
  letter: {
    heading: "Happy Birthday My Lovee",
    greeting: "HAPPY BIRTHDAY SAYANGKUUU CANTIKKUUU❤",
    // Setiap elemen array = satu paragraf. Ubah/bebas tambah/kurang.
    paragraphs: [
      "Selamat ulang tahun yaa babyy cantikkuu sayangg semogaa dengan bertambahnya umur kamu hal hal baik selalu menyertaii sayangg dan datang terus meneruss dilancarkann juga segala urusannyaa ya cantikkuu",
      "Makinn sayangg sama aku dongg pastinyaa mwah mwahh aku bersyukurr bangett babyy punya kamuu, aku selalu apa apaa kepikiran kamu terus hikss dan pasti kalo ada kamu aku selalu semangatt teruss huhuu aku gas teruss kalo ga ada kamu tu bawaannyaa maless bangett pokoknyaa kyk gini teruss yaa sayangg kamu berartii banget bububb buat akuuu",
      "Makasii banyak yaa sayangg udaa selaluu sabarr ngadepin akuu huhuu aku bikin kamu kesel teruss dan marahh tpi kamuu selaluu balik ke akuu dan sabarr ngadepin hikss makasii bangett pokoknyaa sayanggkuu i lovee uu banyak banyakk mwahh",
      "Maaff yaa belum bisa jadii cowo yang baik sayangg buat kamuu maaff aku banyak kurangnyaa juga yaa cantikkuu hikss pingin cepett suksess biar bisa nyenengin kamu terus terusann huhuu karena aku suka bangett seneng seneng sama kamuu huhuu bawaannyaa funn bgtt hiks",
      "I love you, today, tomorrow, and always. ❤",
    ],
    nextButton: "NEXT →",
  },

  /* ---------- 4. GALERI FOTO POLAROID ---------- */
  gallery: {
    heading: "Tuan Putrikuu",
    subtitle: "✦ Cantikku Gemeskuuu ✦",
    // Taruh foto di folder: public/photos/  lalu tulis nama filenya di sini.
    // "caption" = tulisan kecil di bawah foto polaroid (boleh "" kosong).
    // "tilt" = derajat kemiringan (angka bebas, boleh minus).
    photos: [
      { src: "/photos/photo1.jpeg", caption: "", tilt: -5 },
      { src: "/photos/photo2.jpeg", caption: "", tilt: 4 },
      { src: "/photos/photo3.jpeg", caption: "", tilt: -3 },
      { src: "/photos/photo4.jpeg", caption: "", tilt: 6 },
      { src: "/photos/photo5.jpeg", caption: "", tilt: -6 },
      { src: "/photos/photo6.jpeg", caption: "", tilt: 3 },
      { src: "/photos/photo7.jpeg", caption: "", tilt: -2 },
    ],
    nextButton: "WATCH VIDEO ▶",
  },

  /* ---------- 5. LAYAR VIDEO (opsional) ---------- */
  video: {
    heading: "A Moment For You",
    subtitle: "✦ a special video message ✦",
    // Taruh video di: public/videos/  (kosongkan "" jika tidak ada)
    // VIDEO.MOV (36MB, HEVC 1080p) di-re-encode jadi message.mp4 (H.264 720p) biar ringan.
    src: "/videos/message.mp4",
    nextButton: "BIRTHDAY WISHES →",
  },

  /* ---------- 6. BIRTHDAY WISHES ---------- */
  wishes: {
    heading: "Birthday Wishes",
    small: "Happy Birthday, my love ❤",
    text: "I wish you happiness, good health, success, and endless blessings in this new chapter of your life. May all your dreams come true, your days be filled with joy, and your heart always find peace. Thank you for being such a wonderful part of my life. I hope this year brings you everything you've been wishing for. Stay happy, stay healthy, and keep shining. I love you always. ❤",
    nextButton: "ONE MORE THING →",
  },

  /* ---------- 7. LAYAR AKHIR: YOUR SPECIAL DAY ---------- */
  specialDay: {
    titleLine1: "Your",
    titleLine2: "Special Day",
    subtitle: "klik untuk membuka hadiah terakhirmu 🎁",
    revealButton: "OPEN YOUR GIFT 🎁",
    // Judul besar yang muncul setelah hadiah dibuka.
    giftTitle: "Happy Birthday",
    revealText:
      "Happy birthday! Semoga semua yang kamu impikan tahun ini benar-benar terwujud. Aku sayang kamu cantikkuu sayangg. ❤",
    // Halaman foto kenangan setelah hadiah dibuka.
    // Taruh file foto di folder: public/photos/  (hadiah1.jpg, hadiah2.jpg, ...).
    // Jumlah foto bebas — tinggal tambah/hapus baris { src, caption, tilt }.
    memories: [
      { src: "/photos/photohadiah1.jpeg", caption: "", tilt: -4 },
      { src: "/photos/photohadiah2.jpeg", caption: "", tilt: 3 },
      { src: "/photos/photohadiah3.jpeg", caption: "", tilt: -2 },
      { src: "/photos/photohadiah4.jpeg", caption: "", tilt: 5 },
      { src: "/photos/photohadiah5.jpeg", caption: "", tilt: -5 },
      { src: "/photos/photohadiah6.jpeg", caption: "", tilt: 2 },
      
    ],
  },
};

export type Config = typeof config;
