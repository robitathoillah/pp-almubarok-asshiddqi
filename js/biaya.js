/* ===== DATA BIAYA — isi nominal & keterangan di sini =====
   Cara isi: tulis nama komponen persis seperti di KOMPONEN, nilainya [nominal, keterangan]
   Contoh:  "Uang Pangkal / Pengembangan Pesantren":[5000000,"Dibayar sekali saat daftar ulang"]
   Nominal berupa angka otomatis tampil "Rp 5.000.000". Yang belum diisi tampil sebagai [Nominal Resmi]. */
const HARGA={
 // "Formulir & Administrasi Pendaftaran":[0,""],
};
const PDF="assets/pdf/biaya-resmi.pdf";   // letakkan file PDF resmi di sini. Kosongkan ("") untuk mengarahkan tombol ke WhatsApp.
const JUDUL="Rincian Biaya Pendidikan (MTs / SMP)";
const KOMPONEN=["Formulir & Administrasi Pendaftaran","Uang Pangkal / Pengembangan Pesantren","Masa Ta'aruf Santri & Orientasi","Syahriah Pendidikan Formal & Diniyah","Biaya Asrama & Konsumsi Santri","Seragam Sekolah & Atribut Pesantren","Kitab, Buku Pelajaran & Modul","Perlengkapan Asrama & Kasur"];
// [ikon, judul, deskripsi, label kotak, isi kotak]
const BAYAR=[["event_note","Jadwal & Ketentuan Pembayaran","Wali santri dimohon memperhatikan tenggat waktu pelunasan biaya masuk serta jadwal pembayaran syahriah bulanan sesuai kalender akademik pondok.","Ketentuan Berlaku:","[Jadwal & Ketentuan Pembayaran Resmi]"]];
const FAQ=[["Apakah biaya pendaftaran dan uang pangkal dapat diangsur?","[Penjelasan Resmi sesuai ketentuan PP Al Mubarok Ash Shiddiqi]"],["Apa saja yang sudah termasuk dalam biaya syahriah bulanan?","[Penjelasan Resmi sesuai ketentuan PP Al Mubarok Ash Shiddiqi]"],["Apakah tersedia program keringanan atau beasiswa bagi santri?","[Penjelasan Resmi sesuai ketentuan PP Al Mubarok Ash Shiddiqi]"],["Bagaimana cara melakukan konfirmasi setelah melakukan transfer pembayaran?","[Penjelasan Resmi sesuai ketentuan PP Al Mubarok Ash Shiddiqi]"]];

const WA=(window.SITE&&SITE.wa)||"6285196606988";
const $=(id)=>document.getElementById(id);
const rp=(v)=>typeof v==="number"?"Rp "+new Intl.NumberFormat("id-ID").format(v):v;
const th="py-3.5 px-6 font-label-md text-label-md text-on-surface-variant";

// Tabel rincian biaya (satu tabel)
$("tab-content").innerHTML=`<div class="bg-surface-container-lowest rounded-xl border border-outline-variant/60 overflow-hidden shadow-sm"><div class="px-6 py-4 bg-primary-fixed/25 border-b border-outline-variant/60 flex items-center gap-3"><span class="material-symbols-outlined text-primary">receipt_long</span><h3 class="font-headline-sm text-headline-sm text-on-surface">${JUDUL}</h3></div><div class="overflow-x-auto"><table class="w-full text-left border-collapse min-w-[560px]"><thead><tr class="border-b border-outline-variant/60 bg-surface-container-low/50"><th class="${th} w-2/5">Komponen Biaya</th><th class="${th} w-1/4">Nominal</th><th class="${th}">Keterangan</th></tr></thead><tbody class="divide-y divide-outline-variant/40">${KOMPONEN.map(r=>{const h=HARGA[r]||[];return `<tr class="hover:bg-surface-container-low/30 transition-colors"><td class="py-4 px-6 font-body-md text-body-md font-medium text-on-surface">${r}</td><td class="py-4 px-6 font-label-md text-label-md text-primary">${h[0]!==undefined?rp(h[0]):"[Nominal Resmi]"}</td><td class="py-4 px-6 font-body-sm text-body-sm text-on-surface-variant">${h[1]||"[Keterangan Resmi sesuai ketentuan pondok]"}</td></tr>`}).join("")}</tbody></table></div></div>`;

// Tombol Unduh PDF
const pdf=$("pdf-btn");
if(PDF){pdf.href=PDF;pdf.setAttribute("download","")}
else{pdf.removeAttribute("download");pdf.target="_blank";pdf.rel="noopener";pdf.href="https://wa.me/"+WA+"?text="+encodeURIComponent("Assalamu'alaikum, mohon dikirimkan PDF rincian biaya studi resmi.")}

// Informasi pembayaran (satu kartu)
$("bayar").innerHTML=BAYAR.map(b=>`<div class="bg-surface-container-lowest rounded-xl border border-outline-variant/60 p-6 md:p-8 shadow-sm"><div class="w-12 h-12 rounded-xl bg-secondary-fixed/60 text-secondary flex items-center justify-center mb-5"><span class="material-symbols-outlined">${b[0]}</span></div><h3 class="font-headline-md text-headline-md text-on-surface mb-3">${b[1]}</h3><p class="font-body-md text-body-md text-on-surface-variant mb-5">${b[2]}</p><div class="p-4 rounded-xl bg-surface-container-low border border-outline-variant/50"><p class="font-label-md text-label-md text-on-surface mb-1">${b[3]}</p><p class="font-body-sm text-body-sm text-secondary font-semibold">${b[4]}</p></div></div>`).join("");

// FAQ
$("faq").innerHTML=FAQ.map(f=>`<div class="bg-surface-container-lowest rounded-xl border border-outline-variant/60 overflow-hidden"><button type="button" aria-expanded="false" class="faq-trigger w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-surface-container-low/40 transition-colors"><span class="font-label-md text-label-md text-on-surface">${f[0]}</span><span class="material-symbols-outlined text-primary transition-transform duration-200 shrink-0">expand_more</span></button><div class="hidden px-6 pb-5 pt-1 font-body-md text-body-md text-on-surface-variant border-t border-outline-variant/30">${f[1]}</div></div>`).join("");
document.querySelectorAll(".faq-trigger").forEach(b=>b.onclick=()=>{const c=b.nextElementSibling,open=b.getAttribute("aria-expanded")==="true";b.setAttribute("aria-expanded",String(!open));c.classList.toggle("hidden");b.lastElementChild.style.transform=open?"rotate(0deg)":"rotate(180deg)"});

// Tombol WhatsApp panitia
$("wa-btn").href="https://wa.me/"+WA+"?text="+encodeURIComponent("Assalamu'alaikum, saya ingin menanyakan informasi biaya studi dan prosedur pendaftaran santri baru.");
$("wa-num").textContent=(window.SITE&&SITE.telp)||"+"+WA;
