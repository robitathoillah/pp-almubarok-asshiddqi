/* Render konten berulang dari data.js */
(function () {
  const $ = (id) => document.getElementById(id);
  const put = (id, h, pos) => {
    const e = $(id);
    if (e) e.insertAdjacentHTML(pos || "beforeend", h);
  };
  if ($("hero-img")) $("hero-img").src = IMG.hero;
  if ($("mudir-img"))
    $("mudir-img").src =
      $("mudir-img").dataset.src === "2" ? IMG.mudir2 : IMG.mudir;
  if ($("hero-bg-img")) $("hero-bg-img").src = IMG.lab;
  put(
    "shortcuts",
    SHORTCUTS.map(
      (s) =>
        `<a href="${s[2]}" class="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.75rem)] lg:w-40 group bg-white/95 backdrop-blur rounded-2xl p-4 sm:p-3 flex flex-col items-center ... shadow-lg shadow-slate-900/10 border border-slate-100 hover:-translate-y-1 hover:border-emerald-500 transition-all"><div class="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-2 group-hover:scale-110 group-hover:rotate-3 transition-transform"><span class="material-symbols-outlined text-xl">${s[0]}</span></div><span class="text-xs font-bold tracking-wide text-slate-800 uppercase group-hover:text-emerald-700">${s[1]}</span></a>`,
    ).join(""),
  );
  put(
    "panca-grid",
    PANCA.map(
      (p, i) =>
        `<div class="${i == 4 ? "sm:col-span-2 " : ""}p-4 bg-white rounded-xl border border-slate-200 shadow-sm hover:border-emerald-300 hover:-translate-y-0.5 hover:shadow-md transition-all"><div class="flex items-center gap-2 mb-2"><span class="w-6 h-6 rounded-md bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center">${p[0]}</span><h5 class="text-sm font-bold text-slate-900">${p[1]}</h5></div><p class="text-xs text-slate-600 leading-relaxed">${p[2]}</p></div>`,
    ).join(""),
  );
  put(
    "fasilitas-grid",
    FASILITAS.map(
      (f) =>
        `<div class="${f[5]} ${f[6]} bg-slate-900 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-end relative group border border-slate-200"><img src="${f[0]}" alt="${f[3]}" loading="lazy" class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-75"><div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent"></div><div class="relative z-10 p-6 sm:p-7 text-white"><span class="inline-block px-2.5 py-1 rounded ${f[2] == "a" ? "bg-amber-400 text-slate-950" : "bg-emerald-500 text-white"} text-[10px] font-bold uppercase tracking-wider mb-2">${f[1]}</span><h3 class="text-xl sm:text-1xl font-bold">${f[3]}</h3><p class="text-xs sm:text-sm text-slate-200 mt-1 max-w-lg leading-relaxed">${f[4]}</p></div></div>`,
    ).join(""),
  );
  const NUM = {
    e: "bg-emerald-600 text-white",
    s: "bg-slate-200 text-slate-700",
  };
  const TAG = {
    e: "bg-emerald-50 text-emerald-800 border-emerald-100",
    s: "bg-slate-100 text-slate-700 border-slate-200",
    a: "bg-amber-50 text-amber-800 border-amber-200",
  };
  const NOTE = {
    e: "text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full",
    a: "text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full",
    s: "text-[11px] font-bold text-slate-700 bg-slate-100 border border-slate-300 px-2 py-0.5 rounded-full",
    n: "text-xs text-slate-500 font-medium",
  };
  put(
    "jadwal-list",
    JADWAL.map((r, i) => {
      const k = r[5];
      return `<div class="sched-row grid grid-cols-12 p-4 sm:p-5 items-center hover:bg-slate-50/80 transition-colors gap-3" data-time="${r[0]}"><div class="col-span-4 sm:col-span-3 lg:col-span-2 flex items-center gap-2.5"><span class="w-7 h-7 rounded-lg ${NUM[k[0]]} flex items-center justify-center font-bold text-xs shrink-0">${String(i + 1).padStart(2, "0")}</span><span class="font-bold text-sm text-slate-900">${r[0]}</span></div><div class="col-span-8 sm:col-span-5 flex flex-col"><span class="font-bold text-sm text-slate-900">${r[1]}<span class="now-badge hidden ml-2 align-middle text-[10px] font-bold uppercase tracking-wider bg-emerald-600 text-white px-2 py-0.5 rounded-full">● Sedang berlangsung</span></span><span class="text-xs text-slate-500 mt-0.5">${r[2]}</span></div><div class="col-span-7 sm:col-span-2 lg:col-span-3"><span class="px-2.5 py-1 rounded-md border text-[11px] font-semibold ${TAG[k[1]]}">${r[3]}</span></div><div class="col-span-5 sm:col-span-2 text-right"><span class="${NOTE[k[2]]}">${r[4]}</span></div></div>`;
    }).join(""),
  );
  put(
    "ekskul-grid",
    EKSKUL.map(
      (e) =>
        `<div class="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 hover:border-emerald-400 transition-all duration-300 group"><div class="relative w-full h-52 overflow-hidden bg-slate-100"><img src="${e[0]}" alt="${e[2]}" loading="lazy" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"><div class="absolute top-3 left-3 px-3 py-1 rounded-md bg-white/95 backdrop-blur text-xs font-bold text-emerald-800">${e[1]}</div></div><div class="p-6 flex flex-col gap-3 flex-1 justify-between"><div><div class="flex items-center justify-between mb-2"><h3 class="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">${e[2]}</h3><span class="material-symbols-outlined text-amber-500">${e[3]}</span></div><p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${e[4]}</p></div><div class="pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-600 font-medium"><span class="material-symbols-outlined text-base text-emerald-600">${e[5]}</span>${e[6]}</div></div></div>`,
    ).join(""),
    "afterbegin",
  );
})();
