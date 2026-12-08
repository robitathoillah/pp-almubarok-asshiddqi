const U="https://lh3.googleusercontent.com/aida-public/";
const PANO=U+"AB6AXuATkHBbUO65hK6My-AIQH8Na9Yys7y2rrH5WgXjtE0qQzvMOHTA2UfvOVl1vosy2tHf9oBkgU3ToQyRGcyHv3yZgM-rJeZPCHOHpiHiV0pz9b1PF5ZlYwsSfFNgiXEP5d5SxsUYzVsJtfsoYoI7NC8H4dpektX4DNPGSODeT1nxX9fmD669fmZ4RhVqnvfssBcI2LwufowXbz2_Z31qE-JUxMxg3tci-vuWaji_SJWU";
const TABS=[["all","apps","Semua Dokumentasi"],["fasilitas","apartment","Fasilitas & Lanskap Kampus"],["kbm","menu_book","KBM & Halaqah Ilmu"],["ekskul","sports_kabaddi","Ragam Ekstrakurikuler"],["prestasi","workspace_premium","Prestasi & Wisuda"]];
// [kategori, gambar, badge, jumlah foto, subjudul, judul, deskripsi]
const GALERI=[
["fasilitas",U+"AB6AXuCht7y_eCcoWCuF_QDv04ibcmOMnFMRzMFa0leNriSURbZTz7bUxB0BRXntSCJn2hvJ9mfG7Jber-tXmxf6pNuSk5GQUIYz1XzC3osVBcBWesYq_mtTjzeKD0z2tiR70JgcHxqeguAvE3UWGUkxnpyU4ocTtX3mX4Jqq_G3_t7snkXYvIZaGVciSbvbQY7DYPOOJEd0Y-2cn9eiZ4LVWul6ARmT2yIYlk-7htZaXy62","Pusat Ubudiyah & I'tikaf",12,"Subuh Berjamaah & Dzikir Pagi","Masjid Jami' Al-Ma'had saat Fajar","Suasana khusyuk ribuan santri mengumandangkan wirid dan menyambut terbitnya fajar di serambi masjid utama yang berhawa sejuk."],
["kbm",U+"AB6AXuCw_A1hDuUwbmPB5zIZzgnCAA-8zbsUtCUGCiPalY4I37cjR1K4dDtnT_CeLDTLIHTiGuI7UxvhbItFIW0wWV21I3wZ3aSeDNk8-M5T_1y9J-rVKPuqbZzZzV73xXZqShJanwy91OH3niKtCHDw1D0Weu_8i94PwvWG8sB1thKRgWAACSZr8L9Oj91UnEvsa4oOraMSwTXGPr6fuUNkP-P5C3mZw0i739w8qscvlU-Y","Takhossus Al-Qur'an",24,"Setoran Ziyadah & Muraja'ah Harian","Halaqah Tahfidz Al-Qur'an 30 Juz","Metode talaqqi sanad muttashil bersama asatidz penghafal Qur'an dengan standarisasi tajwid riwayah Hafsh 'an 'Ashim."],
["kbm",U+"AB6AXuBPt2dn7bZDPhK3aLYuS6utFo5V95HCPVSa_Ju_3hubrHNLAvGkH4usxRNQZnTTJ9aTMhG09iGhVcwrmaTYekc4SdwCGzhFhD9dGrAItnFV49Ra0hyi9yG6Lpc2gkGlhaLkmofL372HHFUwzMnaPTCt5gOSHpH3TInAapil-X_7kzwkOlTpgmLiPhjyWCsIZjc_LZ7iX0YENja812B05adhDWKRUAjK9na-yBKjbPQ2","Integrasi Sains & Islam",18,"Praktikum Terpadu & Robotika","Laboratorium Sains & STEM Modern","Penyelarasan ayat kauniyah dan sains empiris melalui sarana penelitian mikrobiologi, kimia analitik, dan perakitan robotik."],
["kbm",U+"AB6AXuA0ftw6Ap95S-hm42TJ2z-1tseEZC9ljqTZG7uTyYvp2CNPQDEnNgeqF5HF-0-N4FXG22sQDZXGSoQ0ZP2LrQXxRZ476g7lf3dA2R79xYDidsoM385v2KxM_SOXLlpA1fg5jLDS2gys0KGNXVQlwQbrCQK2YM9YjihqCAS7U0M_0RY51ORkHTwRfqs8XsN2OcUuGSnTFNUNBG8gZ28GO1LoTY2EUC1bQFhiwkf34gYx","Khazanah Salafiyah",15,"Madrasah Diniyah Ulya","Sorogan Kitab Kuning Turats","Ketelitian gramatika nahwu-shorof serta telaah mendalam kitab Fathul Qorib dan Ihya' Ulumiddin di hadapan pengasuh ma'had."],
["fasilitas",U+"AB6AXuBQ_7HKVf4mLBbAzCnzyrC94MHdwC2Y_JDYYwCDi_xq25_x4UdV_KicoI_w26MAzFMSYLmkh-gwAOxdF810doFVGnToyIUseSBY-rpBtBKL6EqfNGwR-ef0eqG5ES5ulUAgdH3cDVmbu7gIwDimvKfh9LTLjet8-f5FbZvo9Udw6F1HkrTn6TKwjIANglBFZY_smdLRiTv7UXWTGMEqMkyj_gT2MQ1GETKEIis5Za65","Tarbiyah Asrama",20,"Kehidupan Berasrama & Khidmat","Asrama & Gazebo Diskusi Ilmiah","Membangun ikatan ukhuwah islamiyah dan kemandirian hidup harian melalui interaksi asrama yang tertata, bersih, dan berakhlak."],
["ekskul",U+"AB6AXuDKVwrbkJhfziao_f3MNA5r1Rx2nCCz5iquDZMGNCMhsZ8C3UUFRAt-UzOKBlmpV9uNH32HWx4uURsTvKq3IpcrlZRlHw4pCHUIlfWF5Mh7fuSCDQaLJ8hPz22Av-CDjjqd95zDbDRfJX8ZR9PJhlmCYI8kDJNLtGW1wtXH6z9jzXiN2-luNBzAekW2INmOs-Xf2lh4k_ePREOHg-DWJ2PNRvVoSOmwQRvPcbnIQaTi","Olahraga Nabawi & Bela Diri",16,"Latihan Rutin Akhir Pekan","Panahan Sunnah & Tapak Suci","Menempa ketangkasan fisik, fokus konsentrasi, serta ketahanan mental sesuai sunnah Rasulullah ﷺ dan warisan persilatan nusantara."]];
// yt: isi dengan ID video YouTube (mis. "dQw4w9WgXcQ") agar video langsung diputar di dalam situs

const VIDEOS = [
  {
    yt: "LKgw8BGXc3E",
    img: "https://i.ytimg.com/vi/LKgw8BGXc3E/hqdefault.jpg",
    tag: "Video YouTube",
    meta: "Channel Resmi PP Al Mubarok Ash Shiddiqi",
    t: "Video Pilihan 1",
    d: "Dokumentasi video dari channel YouTube resmi PP Al Mubarok Ash Shiddiqi.",
    btn: "Tonton Video"
  },
  {
    yt: "u-ssxQqocqE",
    img: "https://i.ytimg.com/vi/u-ssxQqocqE/hqdefault.jpg",
    tag: "Video YouTube",
    meta: "Channel Resmi PP Al Mubarok Ash Shiddiqi",
    t: "Video Pilihan 2",
    d: "Dokumentasi video dari channel YouTube resmi PP Al Mubarok Ash Shiddiqi.",
    btn: "Tonton Video"
  },
  {
    yt: "9lI5akiCM08",
    img: "https://i.ytimg.com/vi/9lI5akiCM08/hqdefault.jpg",
    tag: "Video YouTube",
    meta: "Channel Resmi PP Al Mubarok Ash Shiddiqi",
    t: "Video Pilihan 3",
    d: "Dokumentasi video dari channel YouTube resmi PP Al Mubarok Ash Shiddiqi.",
    btn: "Tonton Video"
  },
  {
    yt: "1YcxTnZ4AmY",
    img: "https://i.ytimg.com/vi/1YcxTnZ4AmY/hqdefault.jpg",
    tag: "Video YouTube",
    meta: "Channel Resmi PP Al Mubarok Ash Shiddiqi",
    t: "Video Pilihan 4",
    d: "Dokumentasi video dari channel YouTube resmi PP Al Mubarok Ash Shiddiqi.",
    btn: "Tonton Video"
  },
  {
    yt: "s39oTw4M9mw",
    img: "https://i.ytimg.com/vi/s39oTw4M9mw/hqdefault.jpg",
    tag: "Video YouTube",
    meta: "Channel Resmi PP Al Mubarok Ash Shiddiqi",
    t: "Video Pilihan 5",
    d: "Dokumentasi video dari channel YouTube resmi PP Al Mubarok Ash Shiddiqi.",
    btn: "Tonton Video"
  }
];

const $=(id)=>document.getElementById(id);
$("featured-img").src=PANO;$("featured-img").onerror=function(){this.style.display="none"};

// ---- Filter pill ----
const ON="bg-emerald-900 text-white border-emerald-900 shadow-sm",OFF="bg-slate-100 text-slate-600 border-transparent hover:bg-slate-200";
$("gallery-filters").innerHTML=TABS.map((t,i)=>`<button type="button" role="tab" data-filter="${t[0]}" class="filter-tab inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${i?OFF:ON}"><span class="material-symbols-outlined text-[18px]">${t[1]}</span>${t[2]}</button>`).join("");

// ---- Kartu galeri ----
$("gallery-grid").innerHTML=GALERI.map((g,i)=>`<article data-i="${i}" data-category="${g[0]}" tabindex="0" class="gallery-item group rounded-2xl bg-white overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col cursor-pointer"><div class="relative w-full aspect-[16/10] overflow-hidden bg-slate-200"><img src="${g[1]}" alt="${g[5]}" loading="lazy" onerror="this.style.display='none'" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"><span class="absolute top-3 left-3 inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-emerald-900/70 backdrop-blur-md text-emerald-50 border border-emerald-400/30">${g[2]}</span><span class="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-sm text-white text-[11px] font-semibold flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">photo_camera</span>${g[3]} Foto</span></div>
<div class="p-6 flex flex-col flex-1 justify-between gap-4"><div class="flex flex-col gap-2"><div class="flex items-center gap-2 text-slate-500 text-[11px] font-semibold"><span class="material-symbols-outlined text-[15px]">event</span>${g[4]}</div><h3 class="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">${g[5]}</h3><p class="text-xs sm:text-sm text-slate-600 line-clamp-2">${g[6]}</p></div><div class="pt-3 flex items-center justify-between text-emerald-700 text-xs font-bold"><span class="inline-flex items-center gap-1">Lihat Album Penuh<span class="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">arrow_forward</span></span><span class="text-slate-400 font-medium">HD 4K</span></div></div></article>`).join("");


 // ---- Video YouTube ----
$("video-grid").innerHTML = VIDEOS.map((v, i) => `
  <div class="video-card group rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
    <div class="relative w-full aspect-[16/9] overflow-hidden bg-slate-900">
      <img
        src="${v.img}"
        alt="${v.t}"
        loading="lazy"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      >

      <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

      <div class="absolute inset-0 flex items-center justify-center">
        <button
          type="button"
          data-v="${i}"
          aria-label="Putar ${v.t}"
          class="play-btn w-16 h-16 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shadow-lg transition-transform group-hover:scale-110 active:scale-95"
        >
          <span class="material-symbols-outlined text-4xl ml-1"
            style="font-variation-settings:'FILL' 1">
            play_arrow
          </span>
        </button>
      </div>

      <span class="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 text-emerald-700 text-[11px] font-bold uppercase tracking-wider">
        ${v.tag}
      </span>
    </div>

    <div class="p-6 sm:p-8 flex flex-col justify-between flex-1 gap-5">
      <div class="flex flex-col gap-2.5">
        <span class="text-[11px] font-semibold text-slate-500">
          ${v.meta}
        </span>

        <h3 class="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
          ${v.t}
        </h3>

        <p class="text-sm text-slate-600 leading-relaxed">
          ${v.d}
        </p>
      </div>

      <div>
        <button
          type="button"
          data-v="${i}"
          class="play-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm font-bold transition-all shadow-sm"
        >
          <span class="material-symbols-outlined text-[18px]">play_circle</span>
          ${v.btn}
        </button>
      </div>
    </div>
  </div>
`).join("");
// ---- Navigasi Carousel Video ----

const videoGrid = $("video-grid");

// Tombol navigasi
videoGrid.insertAdjacentHTML("beforebegin", `
  <div id="video-carousel-controls"
       class="flex justify-end items-center gap-2 mb-3">

    <button id="video-prev"
      type="button"
      aria-label="Video sebelumnya"
      class="w-10 h-10 rounded-full bg-white border border-slate-200
      text-emerald-800 hover:bg-emerald-700 hover:text-white
      flex items-center justify-center shadow-sm transition-all">

      <span class="material-symbols-outlined">
        chevron_left
      </span>
    </button>

    <button id="video-next"
      type="button"
      aria-label="Video berikutnya"
      class="w-10 h-10 rounded-full bg-white border border-slate-200
      text-emerald-800 hover:bg-emerald-700 hover:text-white
      flex items-center justify-center shadow-sm transition-all">

      <span class="material-symbols-outlined">
        chevron_right
      </span>
    </button>

  </div>
`);

// Geser satu kartu setiap tombol ditekan
function moveVideo(direction) {
  const card = videoGrid.querySelector(".video-card");

  if (!card) return;

  const gap = parseFloat(getComputedStyle(videoGrid).gap) || 0;
  const distance = card.offsetWidth + gap;

  videoGrid.scrollBy({
    left: distance * direction,
    behavior: "smooth"
  });
}

$("video-prev").onclick = () => moveVideo(-1);
$("video-next").onclick = () => moveVideo(1);


// ---- Drag menggunakan mouse ----

let isDragging = false;
let startX = 0;
let startScroll = 0;
let hasDragged = false;

videoGrid.addEventListener("pointerdown", (e) => {
  if (e.pointerType !== "mouse" || e.button !== 0) return;

  isDragging = true;
  hasDragged = false;

  startX = e.clientX;
  startScroll = videoGrid.scrollLeft;

  videoGrid.classList.add("dragging");
});

videoGrid.addEventListener("pointermove", (e) => {
  if (!isDragging) return;

  const distance = e.clientX - startX;

  if (Math.abs(distance) > 5) {
    hasDragged = true;
  }

  if (hasDragged) {
    videoGrid.scrollLeft = startScroll - distance;
  }
});

function stopVideoDrag() {
  if (!isDragging) return;

  isDragging = false;
  videoGrid.classList.remove("dragging");
}

window.addEventListener("pointerup", stopVideoDrag);
window.addEventListener("pointercancel", stopVideoDrag);

// Mencegah tombol video terklik ketika pengguna sedang menggeser
videoGrid.addEventListener("click", (e) => {
  if (hasDragged) {
    e.preventDefault();
    e.stopPropagation();
    hasDragged = false;
  }
}, true);


// ---- Status tombol navigasi ----

function updateVideoArrows() {
  const maxScroll =
    videoGrid.scrollWidth - videoGrid.clientWidth;

  $("video-prev").disabled = videoGrid.scrollLeft <= 2;
  $("video-next").disabled =
    videoGrid.scrollLeft >= maxScroll - 2;
}

videoGrid.addEventListener("scroll", updateVideoArrows);
window.addEventListener("resize", updateVideoArrows);

updateVideoArrows();
// ---- Style Carousel Video ----
const videoStyle = document.createElement("style");

videoStyle.textContent = `
  #video-grid {
    display: flex !important;
    flex-wrap: nowrap !important;
    gap: 20px;
    overflow-x: auto;
    overflow-y: hidden;
    scroll-snap-type: x mandatory;
    scroll-behavior: smooth;
    scrollbar-width: none;
    cursor: grab;
    user-select: none;
    -webkit-overflow-scrolling: touch;
    touch-action: pan-x pan-y;
    padding: 5px 2px 18px;
  }

  #video-grid::-webkit-scrollbar {
    display: none;
  }

  #video-grid.dragging {
    cursor: grabbing;
    scroll-snap-type: none;
    scroll-behavior: auto;
  }

  #video-grid .video-card {
    flex: 0 0 calc(50% - 10px);
    min-width: 0;
    scroll-snap-align: start;
  }

  @media (max-width: 640px) {
    #video-grid {
      gap: 12px;
    }

    #video-grid .video-card {
      flex-basis: calc(50% - 6px);
    }
  }

  #video-carousel-controls button:disabled {
    opacity: .35;
    cursor: not-allowed;
  }
`;

document.head.appendChild(videoStyle);
// ---- Lightbox (foto + video) ----
const lb=document.createElement("div");lb.className="fixed inset-0 z-[70] hidden items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md";lb.setAttribute("role","dialog");lb.setAttribute("aria-modal","true");
lb.innerHTML=`<div class="relative bg-white w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-full"><div class="flex items-center justify-between gap-3 px-5 py-3 bg-slate-50 border-b border-slate-200"><span id="lb-title" class="font-bold text-slate-900 truncate"></span><div class="flex items-center gap-2"><span id="lb-count" class="text-xs font-semibold text-slate-500"></span><button id="lb-close" type="button" aria-label="Tutup" class="w-9 h-9 rounded-lg bg-slate-200 hover:bg-slate-300 flex items-center justify-center"><span class="material-symbols-outlined text-[20px]">close</span></button></div></div>
<div id="lb-media" class="relative bg-black aspect-video max-h-[60vh] w-full flex items-center justify-center overflow-hidden"></div>
<div class="p-5 flex items-start justify-between gap-4"><p id="lb-desc" class="text-sm text-slate-600 leading-relaxed"></p><div id="lb-nav" class="flex gap-2 shrink-0"><button id="lb-prev" type="button" aria-label="Sebelumnya" class="w-10 h-10 rounded-full bg-emerald-50 hover:bg-emerald-600 hover:text-white text-emerald-700 flex items-center justify-center transition-colors"><span class="material-symbols-outlined">chevron_left</span></button><button id="lb-next" type="button" aria-label="Berikutnya" class="w-10 h-10 rounded-full bg-emerald-50 hover:bg-emerald-600 hover:text-white text-emerald-700 flex items-center justify-center transition-colors"><span class="material-symbols-outlined">chevron_right</span></button></div></div></div>`;
document.body.appendChild(lb);
let list=[],cur=0;
function show(){
 const it=list[cur];$("lb-title").textContent=it.title;$("lb-desc").textContent=it.desc;
 $("lb-count").textContent=list.length>1?(cur+1)+" / "+list.length:"";$("lb-nav").classList.toggle("hidden",list.length<2);
 $("lb-media").innerHTML=it.embed?`<iframe class="w-full h-full" src="https://www.youtube.com/embed/${it.embed}?autoplay=1" title="${it.title}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`:`<img src="${it.img}" alt="${it.title}" class="w-full h-full object-contain">`;
}
function open(l,i){list=l;cur=i;show();lb.classList.remove("hidden");lb.classList.add("flex");document.body.style.overflow="hidden"}
function close(){lb.classList.add("hidden");lb.classList.remove("flex");document.body.style.overflow="";$("lb-media").innerHTML=""}
const step=(d)=>{if(list.length>1){cur=(cur+d+list.length)%list.length;show()}};
$("lb-close").onclick=close;$("lb-prev").onclick=()=>step(-1);$("lb-next").onclick=()=>step(1);
lb.addEventListener("click",e=>{if(e.target===lb)close()});
document.addEventListener("keydown",e=>{if(lb.classList.contains("hidden"))return;if(e.key==="Escape")close();if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1)});
const visible=()=>[...document.querySelectorAll(".gallery-item:not(.hidden)")].map(c=>{const g=GALERI[c.dataset.i];return{img:g[1],title:g[5],desc:g[6]}});
document.querySelectorAll(".gallery-item").forEach(c=>{const go=()=>{const v=[...document.querySelectorAll(".gallery-item:not(.hidden)")];open(visible(),v.indexOf(c))};c.onclick=go;c.onkeydown=e=>{if(e.key==="Enter")go()}});
$("featured").onclick=()=>open([{img:PANO,title:"Masjid Jami' & Kompleks Ekologi Danau Firdaus",desc:"Arsitektur megah berpadu harmoni alam 18 hektar di kaki bukit Ciburial."}],0);

document.querySelectorAll(".play-btn").forEach(b => {
  b.onclick = (e) => {
    e.stopPropagation();

    const v = VIDEOS[Number(b.dataset.v)];

    open([{
      img: v.img,
      title: v.t,
      desc: v.d,
      embed: v.yt
    }], 0);
  };
});

// ---- Filter ----
function count(){const n=document.querySelectorAll(".gallery-item:not(.hidden)").length;$("g-count").textContent="Menampilkan "+n+" Arsip Pilihan"}
document.querySelectorAll(".filter-tab").forEach(b=>b.onclick=()=>{
 document.querySelectorAll(".filter-tab").forEach(x=>{ON.split(" ").forEach(c=>x.classList.remove(c));OFF.split(" ").forEach(c=>x.classList.add(c))});
 OFF.split(" ").forEach(c=>b.classList.remove(c));ON.split(" ").forEach(c=>b.classList.add(c));
 const f=b.dataset.filter;document.querySelectorAll(".gallery-item").forEach(c=>c.classList.toggle("hidden",!(f==="all"||c.dataset.category===f)));count();
});
count();
