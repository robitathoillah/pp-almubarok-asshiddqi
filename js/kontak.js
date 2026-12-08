const WA="6281222334455";
const FAQ=[["Kapan jadwal kunjungan wali santri dan survei calon santri baru?","Survei pengenalan kampus untuk calon santri baru dibuka setiap hari <strong class='text-slate-900'>Sabtu dan Ahad pukul 08.30 – 15.30 WIB</strong> dengan melakukan reservasi formulir atau WhatsApp H-1 terlebih dahulu. Untuk wali santri aktif, jadwal sambangan (ziarah santri) diatur bergiliran per angkatan setiap 2 pekan sekali demi kenyamanan konsentrasi belajar santri."],
["Bagaimana tata tertib busana islami saat bertamu ke ma'had?","Sebagai wujud penghormatan terhadap lingkungan thalabul 'ilmi nabawi, setiap tamu dimohon mengenakan pakaian syar'i, sopan, dan rapi: <strong class='text-slate-900'>Ikhwan (Pria)</strong> memakai kemeja/baju koko berkerah dan celana panjang bukan jeans robek (dianjurkan berpeci), serta <strong class='text-slate-900'>Akhwat (Wanita)</strong> memakai busana muslimah longgar tidak transparan beserta jilbab rapi."],
["Berkas apa saja yang perlu dibawa saat kunjungan survei & konsultasi PSB?","Untuk kunjungan survei awal, Anda cukup membawa kartu identitas wali dan catatan pertanyaan. Namun, bila berencana langsung memproses pendaftaran on-site, silakan sertakan: <strong class='text-slate-900'>Fotokopi Akta Kelahiran, Kartu Keluarga (KK), fotokopi rapor 2 semester terakhir</strong>, serta sertifikat hafalan Al-Qur'an (jika mendaftar jalur beasiswa tahfidz)."],
["Apakah calon santri dapat langsung mengikuti tes observasi saat berkunjung?","Bisa. Bagi calon santri yang telah melakukan pra-pendaftaran online di situs resmi dan mengonfirmasi kedatangan dengan panitia PSB minimal 2 hari sebelumnya, sesi <strong class='text-slate-900'>Tes Baca Al-Qur'an (Tahsin), Wawancara Psikologi, dan Pemetaan Minat Bakat</strong> dapat diselenggarakan di hari yang sama saat survei kampus."]];
const $=(id)=>document.getElementById(id);

// FAQ accordion (animasi tinggi halus, satu terbuka sekaligus)
$("faq-container").innerHTML=FAQ.map((f,i)=>`<div class="faq-item rounded-2xl bg-white border border-slate-100 shadow-sm overflow-hidden"><button type="button" aria-expanded="false" class="faq-trigger w-full px-6 py-5 flex items-center justify-between text-left gap-4 hover:bg-slate-50 transition-colors"><span class="font-bold text-slate-900 text-base sm:text-lg">${f[0]}</span><span class="faq-icon w-8 h-8 rounded-full bg-slate-100 text-emerald-700 flex items-center justify-center shrink-0 transition-all duration-300"><span class="material-symbols-outlined text-[20px]">add</span></span></button><div class="faq-content max-h-0 overflow-hidden transition-all duration-300 px-6"><p class="pb-6 text-sm sm:text-base text-slate-600 leading-relaxed">${f[1]}</p></div></div>`).join("");
document.querySelectorAll(".faq-trigger").forEach(b=>b.onclick=()=>{
 const c=b.nextElementSibling,wasOpen=b.getAttribute("aria-expanded")==="true";
 document.querySelectorAll(".faq-trigger").forEach(x=>{x.setAttribute("aria-expanded","false");x.nextElementSibling.style.maxHeight="0px";const i=x.querySelector(".faq-icon");i.classList.remove("bg-emerald-700","text-white","rotate-180");i.classList.add("bg-slate-100","text-emerald-700");i.firstChild.textContent="add"});
 if(!wasOpen){b.setAttribute("aria-expanded","true");c.style.maxHeight=c.scrollHeight+"px";const i=b.querySelector(".faq-icon");i.classList.remove("bg-slate-100","text-emerald-700");i.classList.add("bg-emerald-700","text-white","rotate-180");i.firstChild.textContent="close"}
});

// Status "Sedang Buka / Tutup" (waktu WIB)
(function(){
 const wib=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Jakarta"}));
 const d=wib.getDay(),m=wib.getHours()*60+wib.getMinutes();
 const H={1:[480,930],2:[480,930],3:[480,930],4:[480,930],5:[480,660],6:[510,960],0:[510,960]}[d];
 const open=m>=H[0]&&m<H[1],b=$("open-badge");
 b.textContent=open?"● Sedang Buka":"Tutup Sekarang";
 b.className="px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap "+(open?"bg-emerald-100 text-emerald-700":"bg-slate-100 text-slate-500");
})();

// Form -> validasi + kirim lewat WhatsApp (situs statis tanpa backend)
const form=$("consultation-form");
const rules={"full-name":v=>v.length>=3||"Nama minimal 3 karakter","whatsapp-number":v=>/^[0-9\s-]{8,15}$/.test(v)||"Nomor WhatsApp tidak valid (contoh: 812-3456-7890)","email-address":v=>!v||/^\S+@\S+\.\S+$/.test(v)||"Format email tidak valid"};
function check(id){const el=$(id),r=rules[id](el.value.trim()),e=el.closest(".flex-col").querySelector(".err");el.classList.toggle("bad",r!==true);e.textContent=r===true?"":r;e.classList.toggle("hidden",r===true);return r===true}
Object.keys(rules).forEach(id=>$(id).addEventListener("blur",()=>check(id)));
form.addEventListener("submit",e=>{
 e.preventDefault();
 if(!Object.keys(rules).map(check).every(Boolean))return;
 const v=(id)=>$(id).value.trim();
 const text=`Assalamu'alaikum, saya ${v("full-name")}.\nKategori: ${$("category").value}\nWhatsApp: +62${v("whatsapp-number").replace(/^0/,"")}\n`+(v("email-address")?`Email: ${v("email-address")}\n`:"")+(v("message-content")?`\nPertanyaan:\n${v("message-content")}`:"");
 const btn=$("submit-btn");btn.disabled=true;btn.innerHTML='<span class="material-symbols-outlined animate-spin text-[20px]">progress_activity</span>Membuka WhatsApp...';
 setTimeout(()=>{window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`,"_blank","noopener");
  btn.innerHTML='<span class="material-symbols-outlined text-[20px]">check</span>Terkirim';const s=$("form-success-banner");s.classList.remove("hidden");s.classList.add("flex");form.reset();
  setTimeout(()=>{btn.disabled=false;btn.innerHTML='<span class="material-symbols-outlined text-[20px]">send</span>Kirim Pesan Konsultasi'},3000)},700);
});
