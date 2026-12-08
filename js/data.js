const IMG = {
  hero: "assets/img/hero-pondok.jpeg",
  mudir: "assets/img/pengasuh-pondok.jpeg",
  mudir2: "assets/img/pengasuh-pondok.jpeg",
  masjid: "assets/img/buka_puasa.jpeg",
  maktabah: "assets/img/roan.jpeg",
  lab: "assets/img/doa.jpeg",
  olahraga: "assets/img/ngaji.jpeg",
  panahan:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAG2Eg--HqOxPR2ZGElm859LyfSb8p5Nfpk5g1mE5Y657BfB5Lb-lCM8xhAY-eIdjal3A9RBNv2zLkglinCX4Ow0TxMAFjExn15URd24l8CZi4zl78xjPShMaenzfx-PgJh13qywfczaNnIQ9lfpbnmFcL3BQaq6J4AQmp1nAgO7evCcCodVUPkJg18sbTy1KVu_0nZjIT0KZ6E9CjNOBPG4bClm7zyREQbDlhylGev",
  kaligrafi:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDvUXBLm0O7nWim-yKOP8g1YBq8Z7Cy1b-GCUoyALK6gZwuIrxdbhnDqyOGhFnwcXf6Ancvi3nCiHi2i9ymqiJo90g3Xr7SwqNTkeo2qdQe73ujVYt3qin1RffpjqzLD9ithq_izjkt9-9uGNickkAdDV1npJf38xWawB0YjpyVvzXiONTRnOTqo1szO-UVMlJuYzAiQTx1ZAZuGf0ke0umm75KlVeQLRu48QqLlbao",
  silat:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBO4UuZdEcW84T3y6jT6u78DUmfnraWSJtND4zcAs_Obhk_98EChk6NuCUNXtMk94ZBe7ITz-35d4oy-X_-SQzd1J2aYYNf0iYaRixIyz9vd8cWwN5lwbnM6YhimJI5a9U-JeQvWY_uKi3T3fkIWv7aUwZ8TQvb0IrMSjzrA9T44Wd5n1XifDltob9vpNtS2aRX7NI3PSeF36fmQUV8xjp_llQipb6egqnDTLKA2YHq",
  hadroh:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDfi5Av-vB2kd8-axiWFVckYHpwHDUEq7hVFJINE1EPN02oniihv5tzsaEfMMKchuyWbjYw0s9OpoDHuan72lAqQw14KxYsfNTZ4ARY8s7oyj17a9ie2yaxay_yuWufXi0eh44Jv191-TEtMCzg_-zeSbegAIPYldr2bmprqIyTIcJwDs9spCThB1NtkAJlvHPn4z8OD-Rz3KIigts11xqocIJs5my3pcs_1lXnE82E",
  media:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDVK3n0g4i0NhEF8C9glaQZrARK2xj67dxPpxzx4MIi4a_FvFU2wjo-1RrEt3KQFg_W8lx_32m5koh6YmXV0r3L1q-dDP53QCfs3JCrMCTe721a-WG9PPQQ5Yeki-_bHcZ-8dvJAwaQxD8bOAbxKO5ENmXgtAe2DwHNV1lt-qoeRqQtsw2PNxByvisfXZywjOiBJhlF9cYVipduiQbByXYUS8WIlNVt8tmnwKpOFRzi",
};
const SHORTCUTS=[["hub","Program","pendidikan.html#jadwal"],["groups","Organisasi","organisasi.html"],["emoji_events","Kegiatan Santri","pendidikan.html#ekskul"],["payments","Biaya Studi","biaya.html"]];
const PANCA = [
  [
    "01",
    "Keikhlasan",
    "Beramal lillahi ta'ala semata, tanpa pamrih keduniawian, menumbuhkan jiwa ketulusan dalam menuntut maupun mengajarkan ilmu.",
  ],
  [
    "02",
    "Kesederhanaan",
    "Bukan berarti kemiskinan, melainkan kekuatan batin, ketabahan, dan kepatutan dalam bersikap tanpa terbuai gaya konsumtif.",
  ],
  [
    "03",
    "Berdikari",
    "Kemampuan mengurus diri sendiri, melatih mental pantang bergantung, serta inisiatif dalam memecahkan masalah pribadi maupun umat.",
  ],
  [
    "04",
    "Ukhuwah Islamiyah",
    "Persaudaraan sejati lintas suku dan daerah, disatukan oleh ikatan aqidah, adab santri, dan rasa senasib sepenanggungan.",
  ],
  [
    "05",
    "Kebebasan Berpikir Terbimbing",
    "Kemerdekaan intelektual dalam merespons sains dan realitas zaman, dengan kendali kokoh aqidah Ahlussunnah wal Jama'ah dan bimbingan para asatidz.",
  ],
];
// [gambar, tag, warna-tag(a/e), judul, deskripsi, kolom, tinggi]
const FASILITAS = [
  [
    IMG.masjid,
    "Sentra Ruhiyah",
    "a",
    "Masjid Jami' Al-Ma'had",
    "Pusat peribadatan shalat berjamaah 5 waktu, majelis tahsin tahfidz ba'da Shubuh, serta muhadharah akbar dengan kapasitas hingga 3.000 jamaah.",
    "md:col-span-7",
    "min-h-[340px]",
  ],
  [
    IMG.maktabah,
    "Khazanah Intelektual",
    "a",
    "Maktabah Darul Hadits",
    "Koleksi 15.000+ jilid kitab kuning klasik, jurnal ilmiah internasional, dan stasiun e-library digital.",
    "md:col-span-5",
    "min-h-[340px]",
  ],
  [
    IMG.lab,
    "Eksplorasi Empiris",
    "e",
    "Laboratorium Sains & STEM",
    "Fasilitas riset Fisika, Biologi, Kimia, serta lab komputer multimedia untuk persiapan olimpiade sains.",
    "md:col-span-5",
    "min-h-[300px]",
  ],
  [
    IMG.olahraga,
    "Kebugaran Jasmani",
    "e",
    "Arena Olahraga Sunnah & Lapangan",
    "Lapangan panahan standar, arena bela diri Tapak Suci, lapangan futsal, dan sarana olahraga santri.",
    "md:col-span-7",
    "min-h-[300px]",
  ],
];
// [jam, judul, deskripsi, tag, catatan, kode(nomor,tag,catatan)]  e=hijau s=abu a=amber n=teks biasa
const JADWAL = [
  [
    "03.30 – 05.00",
    "Qiyamul Lail, Sahur Sunnah & Subuh Berjamaah",
    "Dzikir pagi Al-Ma'tsurat dan tadabbur ayat pilihan di Masjid Jami'",
    "Spiritual & Ibadah",
    "Wajib Seluruh Santri",
    "eea",
  ],
  [
    "05.00 – 06.30",
    "Halaqah Tahfidz & Muroja'ah Pagi",
    "Setoran hafalan baru (ziyadah) dan penguatan tajwid makhorijul huruf",
    "Tahfidz Qur'an",
    "Halaqah (1:10)",
    "eee",
  ],
  [
    "06.30 – 07.15",
    "Sarapan Pagi, Piket Mandiri & Persiapan KBM",
    "Makan bergizi di Ruang Makan Pusat, apel pagi seragam madrasah rapi",
    "Kemandirian",
    "Rotasi Santri",
    "ssn",
  ],
  [
    "07.15 – 12.00",
    "KBM Formal Madrasah Sesi Pagi",
    "Matematika, IPA, Kimia/Biologi, Bahasa Inggris Cambridge, Nahwu & Sharaf",
    "Akademik Nasional & Cambridge",
    "Kelas & Lab Sains",
    "eee",
  ],
  [
    "12.00 – 13.45",
    "Shalat Dhuhur Berjamaah, Makan Siang & Qailulah",
    "Tidur siang sunnah (30-45 menit) guna mengembalikan stamina santri",
    "Kesehatan Sunnah",
    "Tertib Asrama",
    "ssn",
  ],
  [
    "13.45 – 15.15",
    "KBM Sesi Siang: Dirasah Islamiyah & Bahasa Aktif",
    "Praktik lab komputer, percakapan Arab Fusha & Inggris harian",
    "Pengayaan Kurikulum",
    "Terjadwal",
    "eee",
  ],
  [
    "15.30 – 17.00",
    "Shalat Ashar & Ekstrakurikuler / Olahraga Sunnah",
    "Panahan, tapak suci, berkuda, kaligrafi, robotik, dan futsal terpadu",
    "Bakat & Raga",
    "Minat Santri",
    "saa",
  ],
  [
    "18.00 – 19.30",
    "Maghrib Berjamaah & Sorogan Kitab Kuning (Turats)",
    "Kajian kitab Fathul Qorib, Jurumiyyah, Ta'limul Muta'allim bersama Kyai",
    "Tradisi Salafush Shalih",
    "Serambi Masjid",
    "eee",
  ],
  [
    "19.30 – 21.30",
    "Isya, Makan Malam & Belajar Mandiri Terbimbing (Muajjahah)",
    "Pengerjaan tugas madrasah dan review materi dipandu wali kamar",
    "Muajjahah Terpadu",
    "Wajib Belajar",
    "esn",
  ],
  [
    "22.00 – 03.30",
    "Istirahat Malam Tertib & Adab Tidur Nabawi",
    "Lampu dipadamkan, berwudhu, dzikir tidur, pengawasan ronda asrama",
    "Pemulihan Jasmani",
    "Jam Tenang",
    "sss",
  ],
];
// [gambar, label, judul, ikon, deskripsi, ikon-bawah, info]
const EKSKUL = [
  [
    IMG.panahan,
    "Sunnah Riyaadhah",
    "Panahan Tradisional (Archery)",
    "adjust",
    "Melatih ketenangan batin, ketepatan fokus (tarkiz), serta kebugaran otot bahu dan punggung sesuai anjuran Rasulullah SAW.",
    "military_tech",
    "Juara Kejurda Panahan Tradisional Jabar",
  ],
  [
    IMG.kaligrafi,
    "Seni Islam Luhur",
    "Seni Kaligrafi Islam (Khat)",
    "edit_note",
    "Pendalaman kaidah khat Naskhi, Tsuluts, Riq'ah, Diwani hingga seni dekorasi mushaf dan lukis kaligrafi kontemporer bersertifikat.",
    "palette",
    "Bimbingan Khaththath Berijazah Sanad IRCICA",
  ],
  [
    IMG.silat,
    "Bela Diri Tradisi",
    "Pencak Silat Tapak Suci",
    "sports_kabaddi",
    "Menempa ketangguhan fisik, disiplin mental pejuang, serta kesiapan bela diri dengan prinsip iman dan akhlak yang kuat.",
    "emoji_events",
    "Reguler Mengikuti Kejuaraan Nasional & O2SN",
  ],
  [
    IMG.hadroh,
    "Mahabbah Rasul",
    "Majelis Hadroh & Sholawat",
    "music_note",
    "Pembelajaran seni rebana klasik (Banjari & Habsyi), pengasahan vokal qasidah Arab, serta penanaman mahabbah kepada Nabi SAW.",
    "group",
    "Tampil Rutin di Peringatan PHBI Nasional",
  ],
  [
    IMG.media,
    "Literasi Digital",
    "Multimedia & Jurnalistik Santri",
    "videocam",
    "Produksi video dakwah kreatif, videografi, fotografi jurnalistik, pengelolaan buletin kampus, podcast, dan manajemen media sosial dakwah.",
    "devices",
    "Studio Mac & Kamera Mirrorless Lengkap",
  ],
];
