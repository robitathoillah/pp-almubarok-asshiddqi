/* Interaksi global: reveal, progress bar, header, parallax, FAB, jadwal "sedang berlangsung", tombol unduh */
(function(){
const reduce=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);
const $=(s)=>document.querySelector(s);

// 1) Progress bar scroll
const bar=document.createElement("div");bar.className="fixed top-0 left-0 h-1 bg-amber-400 z-[60]";bar.style.width="0";document.body.appendChild(bar);

// 2) Tombol melayang (WhatsApp + kembali ke atas)
const fab=document.createElement("div");fab.className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-40 flex flex-col items-end gap-3";
fab.innerHTML=`<button id="to-top" aria-label="Kembali ke atas" class="w-11 h-11 rounded-full bg-white text-emerald-700 border border-slate-200 shadow-lg flex items-center justify-center opacity-0 pointer-events-none translate-y-2 transition-all hover:bg-emerald-600 hover:text-white"><span class="material-symbols-outlined">keyboard_arrow_up</span></button>
<a href="https://wa.me/6285196606988?text=Assalamu%27alaikum%20Wr.%20Wb.%2C%20saya%20ingin%20bertanya%20mengenai%20informasi%20PP%20Al%20Mubarok%20Ash%20Shiddiqi%20Balung." target="_blank" rel="noopener" class="flex items-center gap-2 px-4 h-12 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-700/30 transition-all active:scale-95"><span class="material-symbols-outlined">chat</span><span class="hidden sm:inline">Tanya Panitia</span></a>`;
document.body.appendChild(fab);
const top=document.getElementById("to-top");top.onclick=()=>scrollTo({top:0,behavior:reduce?"auto":"smooth"});

// 3) Scroll handler (header mengecil, parallax, progress)
const hdr=$("#site-header header"),hin=hdr&&hdr.firstElementChild,par=document.querySelectorAll("[data-parallax]");
let tick=false;
function onScroll(){
 const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
 bar.style.width=(h>0?y/h*100:0)+"%";
 if(hdr){const s=y>20;hdr.classList.toggle("shadow-md",s);hin.classList.toggle("h-20",!s);hin.classList.toggle("h-16",s)}
 const show=y>500;top.classList.toggle("opacity-0",!show);top.classList.toggle("pointer-events-none",!show);top.classList.toggle("translate-y-2",!show);
 if(!reduce)par.forEach(e=>{e.style.transform=`translateY(${Math.min(y,900)*0.25}px) scale(1.08)`});
 tick=false;
}
addEventListener("scroll",()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();

// 4) Muncul halus saat di-scroll
const targets=[...document.querySelectorAll("[data-reveal],main section h1,main section h2")];
document.querySelectorAll("[data-stagger]").forEach(c=>[...c.children].forEach((el,i)=>{el.style.setProperty("--d",Math.min(i,6)*80+"ms");targets.push(el)}));
if("IntersectionObserver" in window&&!reduce){
 const io=new IntersectionObserver((es)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -40px 0px"});
 targets.forEach(el=>{el.classList.add("reveal");io.observe(el)});
}

// 5) Jadwal 24 jam: sorot kegiatan yang sedang berlangsung (waktu WIB sesuai jam perangkat)
const rows=document.querySelectorAll(".sched-row");
function mark(){
 const d=new Date(),now=d.getHours()*60+d.getMinutes();
 rows.forEach(r=>{
  const m=r.dataset.time.match(/(\d+)\.(\d+)\D+(\d+)\.(\d+)/);if(!m)return;
  const a=+m[1]*60+ +m[2],b=+m[3]*60+ +m[4];
  const on=a<=b?(now>=a&&now<b):(now>=a||now<b);
  r.classList.toggle("sched-now",on);r.querySelector(".now-badge").classList.toggle("hidden",!on);
 });
}
if(rows.length){mark();setInterval(mark,60000)}

// 6) Tombol unduh silabus (demo) - ganti dengan link PDF asli
const dl=document.getElementById("downloadBrochureBtn");
if(dl)dl.onclick=()=>{const o=dl.innerHTML;dl.innerHTML='<span class="material-symbols-outlined animate-spin text-lg">progress_activity</span><span>Menyiapkan Berkas PDF...</span>';dl.disabled=true;setTimeout(()=>{dl.innerHTML='<span class="material-symbols-outlined text-lg">check_circle</span><span>Silabus Berhasil Diunduh!</span>';setTimeout(()=>{dl.innerHTML=o;dl.disabled=false},3000)},1200)};
})();
