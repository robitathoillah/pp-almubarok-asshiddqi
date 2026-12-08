/* ===== DATA BIDANG KEPENGURUSAN — edit di sini; dipakai halaman Organisasi & Detail Bidang =====
   Per bidang: slug (jangan diubah, dipakai di link), ikon, nama, ringkas (teks kartu), detail (teks halaman detail),
   program: [[judul, deskripsi], ...]  (3 item)
   Opsional: ketua:"Nama", anggota:["Nama 1","Nama 2"], foto:"assets/img/xxx.jpg",
             kegiatan:[[judul, deskripsi, "assets/img/foto.jpg"], ...]
   Teks bertanda [..] / deskripsi umum = DRAFT, mohon disesuaikan dengan ketentuan pondok. */
const BIDANG=[
{slug:"pendidikan",ikon:"menu_book",nama:"Pendidikan",ringkas:"Mengelola program pembelajaran madrasah diniyah, tahfidz, dan kajian kitab kuning.",
 detail:"Mengelola, mengawasi, dan mengembangkan seluruh program pembelajaran madrasah diniyah, tahfidzul Qur'an, serta kajian kitab kuning bagi seluruh santri PP Al Mubarok Ash Shiddiqi Balung.",
 program:[["Penjadwalan & Kurikulum Madrasah Diniyah","Menyusun kalender akademik, silabus pembelajaran, serta penempatan kelas santri."],["Evaluasi & Ujian Semester Santri","Melaksanakan ujian tengah semester, ujian akhir, dan pelaporan hasil belajar (rapor)."],["Bimbingan Kitab Kuning & Musyawarah","Mengkoordinasikan sorogan, bandongan, dan forum bahtsul masail santri tingkat lanjut."]],
 kegiatan:[["Kegiatan Pembelajaran & Madrasah","Proses belajar mengajar madrasah diniyah berjenjang dari tingkat ula, wustha, hingga ulya setiap sore dan malam hari.",""],["Evaluasi Belajar Santri","Pelaksanaan imtihan atau ujian semester secara tertulis dan lisan untuk mengukur pemahaman keilmuan setiap santri.",""],["Bimbingan Kitab Kuning","Pembinaan metode baca kitab kuning (sorogan dan bandongan) bersama para asatidz untuk memperkuat sanad keilmuan.",""]]},
{slug:"ubudiyah",ikon:"mosque",nama:"Ubudiyah",ringkas:"Membina pelaksanaan ibadah harian santri dan kegiatan keagamaan pondok.",
 detail:"Membina dan mengawasi pelaksanaan ibadah harian santri, mulai dari shalat berjamaah, dzikir, hingga kegiatan keagamaan di lingkungan pondok.",
 program:[["Jamaah Shalat Lima Waktu","Mengatur jadwal imam dan muadzin serta mengawasi kedisiplinan jamaah santri."],["Dzikir, Wirid & Pembacaan Rutin","Memimpin dzikir dan pembacaan rutin sesuai jadwal yang ditetapkan pondok."],["Peringatan Hari Besar Islam","Menyusun kepanitiaan dan acara peringatan hari besar Islam bersama pengasuh."]]},
{slug:"keamanan",ikon:"shield_person",nama:"Keamanan",ringkas:"Menjaga ketertiban, kedisiplinan, dan keamanan lingkungan pondok.",
 detail:"Menjaga ketertiban, kedisiplinan, dan keamanan seluruh lingkungan pondok pesantren dengan pendekatan yang mendidik dan berakhlak.",
 program:[["Piket & Pengawasan Keamanan","Mengatur jadwal ronda dan pengawasan area pondok setiap hari."],["Penegakan Tata Tertib","Membina santri yang melanggar tata tertib dengan cara yang mendidik."],["Pengelolaan Perizinan Santri","Mencatat dan mengatur izin keluar-masuk serta izin pulang santri."]]},
{slug:"bendahara",ikon:"payments",nama:"Bendahara",ringkas:"Mengelola keuangan pondok secara amanah dan transparan.",
 detail:"Mengelola administrasi keuangan kepengurusan dan pondok secara amanah, tertib, dan transparan sesuai arahan pengasuh.",
 program:[["Pencatatan Pemasukan & Pengeluaran","Mencatat seluruh arus keuangan pengurus secara rapi dan terdokumentasi."],["Penerimaan Syahriah Santri","Menerima, mencatat, dan merekap pembayaran syahriah santri."],["Laporan Keuangan Berkala","Menyusun laporan keuangan untuk disampaikan kepada pengasuh dan pengurus."]]},
{slug:"sekretaris",ikon:"edit_note",nama:"Sekretaris",ringkas:"Mengelola administrasi, arsip, dan surat-menyurat kepengurusan.",
 detail:"Mengelola administrasi kepengurusan, kearsipan, serta surat-menyurat agar seluruh kegiatan pondok tercatat dengan baik.",
 program:[["Surat-Menyurat & Kearsipan","Menyusun, mencatat, dan mengarsipkan surat masuk maupun keluar."],["Notulensi Rapat Pengurus","Mencatat hasil musyawarah dan tindak lanjut rapat pengurus."],["Pendataan Santri","Memelihara data santri dan struktur kepengurusan secara berkala."]]},
{slug:"kebersihan",ikon:"cleaning_services",nama:"Kebersihan",ringkas:"Menjaga kebersihan dan kerapian lingkungan pondok.",
 detail:"Menjaga kebersihan, kerapian, dan kenyamanan lingkungan asrama, masjid, serta seluruh area pondok pesantren.",
 program:[["Jadwal Piket Kebersihan","Menyusun dan mengawasi jadwal piket kebersihan kamar dan lingkungan."],["Kerja Bakti Rutin","Menggerakkan santri dalam kerja bakti membersihkan area pondok."],["Pengelolaan Sampah & Sanitasi","Mengatur pembuangan sampah dan menjaga kebersihan sarana sanitasi."]]},
{slug:"kesehatan",ikon:"health_and_safety",nama:"Kesehatan",ringkas:"Menjaga kesehatan santri dan mengelola layanan kesehatan dasar.",
 detail:"Menjaga kesehatan santri dan memberikan layanan kesehatan dasar serta pertolongan pertama di lingkungan pondok.",
 program:[["Pertolongan Pertama & Pendataan Santri Sakit","Menangani keluhan ringan dan mencatat santri yang sakit."],["Pengelolaan Obat & P3K","Menyediakan dan mengelola kotak P3K serta obat-obatan dasar."],["Koordinasi dengan Tenaga Medis","Menghubungkan santri dengan puskesmas atau tenaga medis bila diperlukan."]]},
{slug:"perlengkapan",ikon:"inventory_2",nama:"Perlengkapan",ringkas:"Mengelola sarana, prasarana, dan inventaris pondok.",
 detail:"Mengelola, merawat, dan mendata sarana, prasarana, serta inventaris pondok agar selalu siap digunakan.",
 program:[["Pendataan Inventaris","Mencatat seluruh barang dan perlengkapan milik pondok."],["Perawatan Sarana & Prasarana","Mengawasi kondisi fasilitas dan melaporkan kebutuhan perbaikan."],["Peminjaman & Pengadaan Barang","Mengatur peminjaman barang dan mengusulkan pengadaan baru."]]},
{slug:"media",ikon:"campaign",nama:"Media",ringkas:"Mengelola dokumentasi, publikasi, dan media sosial pondok.",
 detail:"Mengelola dokumentasi kegiatan, publikasi informasi, dan media sosial resmi pesantren secara kreatif dan bertanggung jawab.",
 program:[["Dokumentasi Foto & Video","Mendokumentasikan seluruh kegiatan penting pondok."],["Pengelolaan Media Sosial & Website","Mengelola konten dan informasi di kanal resmi pesantren."],["Penyusunan Konten Dakwah & Informasi","Membuat konten edukatif, dakwah, dan pengumuman resmi."]]}
];
BIDANG.forEach(b=>{b.ketua=b.ketua||"[Nama Ketua Bidang]";b.anggota=b.anggota||["[Nama Anggota 1]","[Nama Anggota 2]"];b.foto=b.foto||"";b.kegiatan=b.kegiatan||b.program.map(p=>[p[0],"",""])});
const linkBidang=(b)=>"bidang.html?b="+b.slug;
/* Foto atau kotak pengganti bila foto belum ada */
function fotoSlot(src,icon,label){return src?`<img src="${src}" alt="${label}" loading="lazy" onerror="this.remove()" class="w-full h-full object-cover">`:`<div class="w-full h-full flex flex-col items-center justify-center gap-1 text-emerald-700 bg-emerald-50"><span class="material-symbols-outlined text-4xl">${icon||"image"}</span><span class="text-[11px] font-semibold px-3 text-center">${label}</span></div>`}
