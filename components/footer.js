/* Footer global. Semua data pesantren ada di blok SITE. */
window.SITE={
 nama:"AL MUBAROK ASH-SHIDDIQI",
 sub:"BALUNG-JEMBER",
 deskripsi:"ISI: profil singkat pesantren 1-2 kalimat.",
 alamat:"ISI: alamat lengkap, Balung, Jember, Jawa Timur",
 telp:"+62 851-9660-69882",       // cek lagi, saya ambil dari screenshot link WhatsApp kamu
 email:"ISI: email@pesantren.sch.id",
 wa:"62851966069882",             // format 62..., tanpa + dan tanpa 0 di depan
 handle:"@pp.almubarokasshiddiqi",
 sosmed:[                         // URL kosong = ikon otomatis disembunyikan
  ["photo_camera","Instagram","https://www.instagram.com/pp.almubarokasshiddiqi/"],
  ["smart_display","YouTube","https://www.youtube.com/@Pp.Al-MubarokAs-ShiddiqiBalung"],
  ["chat","WhatsApp Channel","https://wa.me/6285196606988"]
 ]
};
(function(){
const m=document.getElementById("site-footer");if(!m)return;
const S=window.SITE;
const fa=document.createElement("link");fa.rel="stylesheet";
fa.href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css";document.head.appendChild(fa);
// Nama ikon logo merek -> Font Awesome. Nama lain (photo_camera, dll) otomatis jadi ikon Material.
const FA={instagram:"fa-instagram",youtube:"fa-youtube",facebook:"fa-facebook-f",tiktok:"fa-tiktok",whatsapp:"fa-whatsapp",x:"fa-x-twitter",telegram:"fa-telegram"};
const icon=(n)=>FA[n]?`<i class="fa-brands ${FA[n]} text-base"></i>`:`<span class="material-symbols-outlined text-base">${n}</span>`;
const soc=S.sosmed.filter(s=>s[2]).map(s=>`<a href="${s[2]}" target="_blank" rel="noopener" title="${s[1]}" aria-label="${s[1]}" class="w-9 h-9 rounded-lg bg-emerald-900/90 flex items-center justify-center text-emerald-200 hover:bg-amber-500 hover:text-slate-950 hover:-translate-y-0.5 transition-all">${icon(s[0])}</a>`).join("");
m.innerHTML=`<footer id="kontak" class="w-full bg-emerald-950 text-white pt-16 pb-28 border-t border-emerald-900"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12 pb-10 border-b border-emerald-900/80">
<div class="flex flex-col gap-3"><div class="flex items-center gap-3 mb-1"><div class="w-10 h-10 rounded-xl bg-emerald-700 flex items-center justify-center shadow-sm"><span class="material-symbols-outlined text-xl">school</span></div><div class="flex flex-col"><span class="text-lg font-bold tracking-tight leading-tight">${S.nama}</span><span class="text-[11px] font-semibold text-emerald-400 tracking-wider uppercase">${S.sub}</span></div></div>
<p class="text-xs text-emerald-200/80 leading-relaxed">${S.deskripsi}</p></div>
<div class="flex flex-col gap-3"><span class="text-sm font-bold uppercase tracking-wider mb-1">Media Sosial Resmi</span><p class="text-xs text-emerald-200/80">Ikuti kanal informasi dan publikasi resmi kami:</p>
<div class="flex items-center gap-2">${soc}</div><span class="text-xs font-semibold text-amber-400 mt-1">${S.handle}</span></div>
<div class="flex flex-col gap-3"><span class="text-sm font-bold uppercase tracking-wider mb-1">Hubungi Kami &amp; Alamat</span><ul class="flex flex-col gap-2.5 text-xs text-emerald-200/80">
<li class="flex items-start gap-2.5"><span class="material-symbols-outlined text-base text-amber-400 shrink-0 mt-0.5">location_on</span>${S.alamat}</li>
<li class="flex items-center gap-2.5"><span class="material-symbols-outlined text-base text-amber-400">call</span><a href="https://wa.me/${S.wa}" class="hover:text-white">${S.telp}</a></li>
<li class="flex items-center gap-2.5"><span class="material-symbols-outlined text-base text-amber-400">mail</span><a href="mailto:${S.email}" class="hover:text-white">${S.email}</a></li></ul></div></div>
<p class="text-center md:text-left text-xs text-emerald-300/70">© ${new Date().getFullYear()} ${S.nama}. Tarbiyah, Da'wah, &amp; Khidmah.</p></div></footer>`;
})();