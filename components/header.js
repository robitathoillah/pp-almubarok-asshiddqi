/* Header global. Edit menu/logo cukup di sini. */
(function () {
  const page = document.body.dataset.page;
  const NAV = [
    ["beranda", "Beranda", "index.html"],
    ["profil", "Profil", "profil.html"],
    ["pendidikan", "Pendidikan", "pendidikan.html"],
    ["galeri", "Galeri", "galeri.html"],
    ["kontak", "Kontak", "kontak.html"],
  ];
  const links = (c) =>
    NAV.map(
      (n) =>
        `<a href="${n[2]}" ${n[0] === page ? 'aria-current="page"' : ""} class="${c} px-4 py-2 rounded-lg text-sm transition-colors ${n[0] === page ? "font-semibold bg-emerald-50 text-emerald-700" : "font-medium text-slate-600 hover:text-emerald-700 hover:bg-slate-50"}">${n[1]}</a>`,
    ).join("");
  const m = document.getElementById("site-header");
  if (!m) return;
  m.innerHTML = `<header class="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm transition-shadow">
<div class="h-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-all duration-300">
<a href="index.html" class="flex items-center gap-3.5"><div class="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-600 to-green-700 flex items-center justify-center shadow-md shadow-emerald-700/20 text-white">
<div class="w-11 h-11 rounded-xl overflow-hidden flex items-center justify-center">
  <img
  src="assets/img/logo-pondok.png"
  alt="Logo PP Al Mubarok Ash Shiddiqi"
  class="h-16 w-auto object-contain"
/>
</div></div>
<div class="flex flex-col"><span class="text-xl font-bold tracking-tight text-slate-900 leading-tight">AL MUBAROK ASH-SHIDDQI</span><span class="text-[11px] font-semibold tracking-wider text-emerald-700 uppercase">Balung-Jember</span></div></a>
<nav class="hidden lg:flex items-center gap-1">${links("")}</nav>
<div class="flex items-center gap-2"><a href="index.html#psb" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition-all shadow-sm hover:shadow-md active:scale-95"><span class="material-symbols-outlined text-[19px]">how_to_reg</span>Daftar</a>
<button id="menu-btn" class="lg:hidden p-2 text-slate-700" aria-label="Menu" aria-expanded="false"><span class="material-symbols-outlined">menu</span></button></div></div>
<nav id="mobile-nav" class="hidden lg:hidden flex-col gap-1 px-4 pb-4 border-t border-slate-100 pt-2">${links("block")}</nav></header>`;
  const b = document.getElementById("menu-btn"),
    n = document.getElementById("mobile-nav");
  b.onclick = () => {
    const o = n.classList.toggle("hidden");
    n.classList.toggle("flex", !o);
    b.setAttribute("aria-expanded", String(!o));
  };
})();
