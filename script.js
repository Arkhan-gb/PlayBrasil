/* Play Brasil — lógica compartilhada por todas as páginas */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const page = document.body.dataset.page;
  const params = new URLSearchParams(location.search);

  /* ---------- ANÚNCIOS (Google AdSense) ----------
   * Preencha depois que o AdSense aprovar o seu site.
   * client: seu ID de editor, ex.: "ca-pub-1234567890123456"
   * slots:  IDs dos blocos de anúncio criados no painel do AdSense.
   * Com client vazio, nenhum anúncio é carregado e nenhum espaço fica reservado. */
  const ADS = { client: "", slots: { home: "", catalog: "", game: "" } };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const fmtDate = d => new Date(d + "T12:00:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });
  const byId = id => GAMES.find(g => g.id === id);

  const ICONS = {
    pad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 12h4M8 10v4M15 13h.01M18 11h.01"/><path d="M17.3 5H6.7a4 4 0 0 0-3.9 3.2l-1.1 6A3 3 0 0 0 7 16.5L8 15h8l1 1.5a3 3 0 0 0 5.3-2.3l-1.1-6A4 4 0 0 0 17.3 5z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 21s-7-4.6-9.3-9A5.4 5.4 0 0 1 12 6.6 5.4 5.4 0 0 1 21.3 12C19 16.4 12 21 12 21z" stroke-linejoin="round"/></svg>'
  };

  /* ---------- segurança: higieniza os dados de games.js ---------- */
  const HEX = /^#[0-9a-f]{6}$/i;
  const okColors = c => Array.isArray(c) && HEX.test(c[0]) && HEX.test(c[1]) ? [c[0], c[1]] : ["#1f7ae0", "#14396b"];
  const httpsOnly = u => { try { const x = new URL(String(u || "")); return x.protocol === "https:" ? x.href : ""; } catch { return ""; } };
  const okCover = u => /^img\/[\w.\-\/]+(\?v=\d+)?$/.test(String(u || "")) ? String(u) : httpsOnly(u);
  CATEGORIES.forEach(c => { c.name = String(c.name); c.colors = okColors(c.colors); });
  GAMES.forEach(g => {
    g.id = String(g.id).replace(/[^a-z0-9-]/gi, ""); g.name = String(g.name); g.category = String(g.category); g.desc = String(g.desc || "").trim() || `Jogue ${g.name} online grátis no navegador.`;
    g.coverCredit = String(g.coverCredit || "").slice(0, 200);
    g.colors = okColors(g.colors); g.url = httpsOnly(g.url); g.cover = okCover(g.cover);
    g.popularity = Math.max(0, Math.min(100, Number(g.popularity) || 0));
    g.added = /^\d{4}-\d{2}-\d{2}$/.test(g.added) ? g.added : "2000-01-01";
    g.about = String(g.about || "").slice(0, 2000);
    g.allow = String(g.allow || "").replace(/[^a-z0-9;\- ]/gi, "");
    if (!/^\d+\/\d+$/.test(g.ratio || "")) delete g.ratio;
  });

  const slug = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  const gameUrl = id => `jogo/${id}/`;
  const catUrl = n => `categoria/${slug(n)}/`;

  /* ---------- armazenamento local (favoritos) ---------- */
  function store(key, fallback) {
    let mem = fallback;
    return {
      get() { try { const v = JSON.parse(localStorage.getItem(key)); if (v && typeof v === "object") return v; } catch {} return mem; },
      set(v) { mem = v; try { localStorage.setItem(key, JSON.stringify(v)); return true; } catch { return false; } }
    };
  }
  const favStore = store("playhub:favorites", []);
  const Favs = {
    has: id => favStore.get().includes(id),
    toggle(id) {
      const list = favStore.get().slice(), i = list.indexOf(id);
      i < 0 ? list.push(id) : list.splice(i, 1);
      favStore.set(list);
      return i < 0;
    }
  };

  const recentStore = store("playhub:recent", []);
  const Recent = {
    list: () => recentStore.get().filter(id => GAMES.some(g => g.id === id)),
    add(id) { const l = recentStore.get().filter(x => x !== id); l.unshift(id); recentStore.set(l.slice(0, 12)); }
  };

  /* ---------- capas: games.js > arte gerada ---------- */
  function art(g) {
    const [a, b] = g.colors;
    const ini = g.name.replace(/[^A-Za-zÀ-ú0-9 ]/g, "").split(" ").filter(Boolean).slice(0, 2).map(w => w[0]).join("").toUpperCase() || "?";
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 480 640'><rect width='480' height='640' fill='${a}'/><rect y='400' width='480' height='240' fill='${b}' opacity='.55'/><text x='40' y='560' font-family='Arial,Helvetica,sans-serif' font-size='120' font-weight='700' fill='#fff' fill-opacity='.9'>${ini}</text></svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  const coverSrc = g => g.cover || art(g);
  const cover = (g, cls = "", eager = false) =>
    `<img class="${cls}" src="${esc(coverSrc(g))}" alt="Capa de ${esc(g.name)}" ${eager ? "" : 'loading="lazy"'} data-art="${esc(g.id)}">`;
  document.addEventListener("error", e => {
    const el = e.target;
    if (el.tagName === "IMG" && el.dataset.art && !el.dataset.failed) {
      el.dataset.failed = "1"; el.src = art(byId(el.dataset.art));
    }
  }, true);

  /* ---------- componentes ---------- */
  const favBtn = id => `<button class="fav" type="button" data-fav="${id}" aria-pressed="${Favs.has(id)}" aria-label="Favoritar ${esc(byId(id).name)}">${ICONS.heart}</button>`;
  function card(g, { date = false } = {}) {
    return `<article class="card" data-id="${g.id}">
      <a class="card-cover" href="${gameUrl(g.id)}" tabindex="-1" aria-hidden="true">${cover(g)}</a>
      ${favBtn(g.id)}
      <div class="card-body">
        <a class="card-title" href="${gameUrl(g.id)}">${esc(g.name)}</a>
        <span class="cat">${esc(g.category)}</span>
        <p>${esc(g.desc)}</p>
        ${date ? `<span class="date">Adicionado em ${fmtDate(g.added)}</span>` : ""}
      </div></article>`;
  }

  let adsLoaded = false;
  const adSlot = name => !ADS.client || !ADS.slots[name] ? "" :
    `<div class="ad"><span class="ad-label">Publicidade</span><ins class="adsbygoogle" style="display:block" data-ad-client="${esc(ADS.client)}" data-ad-slot="${esc(ADS.slots[name])}" data-ad-format="auto" data-full-width-responsive="true"></ins></div>`;
  function loadAds() {
    if (!ADS.client) return;
    if (!adsLoaded) {
      adsLoaded = true;
      const s = document.createElement("script");
      s.async = true; s.crossOrigin = "anonymous";
      s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + encodeURIComponent(ADS.client);
      document.head.appendChild(s);
    }
    document.querySelectorAll("ins.adsbygoogle:not([data-adsbygoogle-status])").forEach(() => {
      try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch {}
    });
  }

  /* ---------- tela cheia em about:blank ---------- */
  function allowOf(g) {
    return [...new Set(("fullscreen; autoplay; gamepad; clipboard-write; " + (g.allow || "")).split(";").map(x => x.trim()).filter(Boolean))].join("; ");
  }
  function sandboxOf(g) {
    let same = false;
    try { same = new URL(g.url).origin === location.origin; } catch {}
    return "allow-scripts allow-pointer-lock allow-popups allow-forms" + (same ? "" : " allow-same-origin");
  }
  function openInBlank(g) {
    const w = window.open("about:blank", "_blank");
    if (!w) return false;
    const d = w.document;
    d.open();
    d.write('<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Play Brasil</title><style>html,body{margin:0;height:100%;background:#000;overflow:hidden}iframe{position:fixed;inset:0;width:100%;height:100%;border:0}button{position:fixed;top:10px;right:10px;z-index:2;opacity:.25;border:0;border-radius:6px;padding:8px 12px;background:#1f7ae0;color:#fff;font:600 13px system-ui,sans-serif;cursor:pointer}button:hover{opacity:1}</style></head><body></body></html>');
    d.close();
    d.title = g.name;
    const f = d.createElement("iframe");
    f.src = g.url;
    f.setAttribute("allow", allowOf(g));
    f.setAttribute("allowfullscreen", "");
    f.referrerPolicy = "no-referrer";
    f.setAttribute("sandbox", sandboxOf(g));
    const b = d.createElement("button");
    b.type = "button"; b.textContent = "Tela cheia";
    b.addEventListener("click", () => { const e = d.documentElement; if (d.fullscreenElement) d.exitFullscreen(); else if (e.requestFullscreen) e.requestFullscreen(); });
    d.body.append(f, b);
    try { w.opener = null; } catch {}
    return true;
  }

  function mountChrome() {
    const links = [["Início", "index.html", page === "home"], ["Jogos", "games.html", page === "games" || page === "game" || page === "category"]];
    $("#site-header").innerHTML = `<header class="site-header"><div class="bar">
      <a class="logo" href="index.html" aria-label="Play Brasil — início">${ICONS.pad}<span>Play Brasil</span></a>
      <nav class="nav" aria-label="Principal">${links.map(([n, h, on]) => `<a href="${h}"${on ? ' aria-current="page"' : ""}>${n}</a>`).join("")}</nav>
      <form class="search" role="search" action="games.html" autocomplete="off">${ICONS.search}
        <input type="search" name="q" id="q" placeholder="Buscar jogos" aria-label="Buscar jogos" aria-autocomplete="list" aria-controls="suggest" aria-expanded="false" value="${esc(params.get("q") || "")}">
        <div class="suggest" id="suggest" role="listbox" hidden></div>
      </form></div></header>`;
    $("#site-footer").innerHTML = `<footer><div class="wrap"><span>Play Brasil — catálogo de jogos de navegador</span><span>Os jogos pertencem aos seus respectivos criadores.</span><button class="linklike" id="install" type="button" hidden>Instalar o app</button><span id="iosHint" hidden>No iPhone: toque em Compartilhar e depois em “Adicionar à Tela de Início”.</span></div></footer>`;
  }

  /* ---------- busca com sugestões enquanto digita ---------- */
  function initSearch(onChange) {
    const input = $("#q"), box = $("#suggest"), form = $(".search");
    let active = -1;
    const rows = () => [...box.querySelectorAll(".sg-item")];
    const close = () => { box.hidden = true; active = -1; input.setAttribute("aria-expanded", "false"); };
    const setActive = i => { rows().forEach((el, n) => el.classList.toggle("on", n === i)); active = i; };
    const hl = (name, q) => {
      const i = norm(name).indexOf(q);
      return i < 0 ? esc(name) : esc(name.slice(0, i)) + "<mark>" + esc(name.slice(i, i + q.length)) + "</mark>" + esc(name.slice(i + q.length));
    };
    function open() {
      const raw = input.value.trim(), q = norm(raw);
      if (!q) return close();
      const hits = GAMES.map(g => {
        const i = norm(g.name).indexOf(q);
        return { g, score: i === 0 ? 0 : i > 0 ? 1 : norm(g.category).includes(q) ? 2 : 9 };
      }).filter(x => x.score < 9).sort((a, b) => a.score - b.score || b.g.popularity - a.g.popularity).slice(0, 6);
      box.innerHTML = hits.length
        ? hits.map(({ g }) => `<a class="sg-item" role="option" href="${gameUrl(g.id)}"><img src="${esc(coverSrc(g))}" alt="" data-art="${g.id}"><span class="sg-text"><strong>${hl(g.name, q)}</strong><small>${esc(g.category)}</small></span><span class="sg-pop">${g.popularity}</span></a>`).join("") +
          `<a class="sg-all" href="games.html?q=${encodeURIComponent(raw)}">Ver todos os resultados</a>`
        : `<div class="sg-empty">Nenhum jogo encontrado para “${esc(raw)}”</div>`;
      box.hidden = false; active = -1;
      input.setAttribute("aria-expanded", "true");
    }
    input.addEventListener("input", () => { open(); onChange && onChange(input.value); });
    input.addEventListener("focus", open);
    input.addEventListener("keydown", e => {
      const r = rows();
      if (e.key === "ArrowDown" && r.length) { e.preventDefault(); setActive((active + 1) % r.length); }
      else if (e.key === "ArrowUp" && r.length) { e.preventDefault(); setActive((active - 1 + r.length) % r.length); }
      else if (e.key === "Enter" && active >= 0) { e.preventDefault(); location.href = r[active].href; }
      else if (e.key === "Escape") close();
    });
    box.addEventListener("mousemove", e => { const el = e.target.closest(".sg-item"); if (el) setActive(rows().indexOf(el)); });
    document.addEventListener("click", e => { if (!form.contains(e.target)) close(); });
    form.addEventListener("submit", e => { if (onChange) { e.preventDefault(); onChange(input.value); close(); } });
  }

  document.addEventListener("click", e => {
    const b = e.target.closest("[data-fav]");
    if (!b) return;
    const on = Favs.toggle(b.dataset.fav);
    document.querySelectorAll(`[data-fav="${b.dataset.fav}"]`).forEach(x => x.setAttribute("aria-pressed", on));
    if (page === "games" && state.fav) renderCatalog();
  });

  /* ---------- início ---------- */
  /* barra de rolagem visível abaixo de cada fileira */
  function mountSliders() {
    document.querySelectorAll(".shelf, .cats").forEach(el => {
      const track = document.createElement("div");
      track.className = "slider"; track.innerHTML = '<div class="thumb"></div>';
      el.after(track);
      const thumb = track.firstChild;
      const sync = () => {
        const max = el.scrollWidth - el.clientWidth;
        track.hidden = max <= 2;
        if (max <= 2) return;
        const w = Math.max(56, track.clientWidth * el.clientWidth / el.scrollWidth);
        thumb.style.width = w + "px";
        thumb.style.transform = `translateX(${(track.clientWidth - w) * el.scrollLeft / max}px)`;
      };
      el.addEventListener("scroll", sync, { passive: true });
      if (window.ResizeObserver) new ResizeObserver(sync).observe(el); else window.addEventListener("resize", sync);
      sync();
      let drag = null;
      thumb.addEventListener("pointerdown", e => { drag = { x: e.clientX, left: el.scrollLeft }; thumb.setPointerCapture(e.pointerId); });
      thumb.addEventListener("pointermove", e => {
        if (!drag) return;
        const max = el.scrollWidth - el.clientWidth, free = track.clientWidth - thumb.offsetWidth;
        if (free > 0) el.scrollLeft = drag.left + (e.clientX - drag.x) * max / free;
      });
      thumb.addEventListener("pointerup", () => { drag = null; });
      track.addEventListener("pointerdown", e => {
        if (e.target === thumb) return;
        const r = track.getBoundingClientRect();
        el.scrollTo({ left: (e.clientX - r.left) / r.width * (el.scrollWidth - el.clientWidth), behavior: "smooth" });
      });
    });
  }
  function renderHome() {
    const f = GAMES.find(g => g.featured) || GAMES[0];
    $("#hero").innerHTML = `${cover(f, "hero-art", true)}
      <div class="wrap"><div class="hero-copy">
        <h1 class="hero-site">Jogos online grátis no navegador</h1>
        <span class="badge">Em destaque em ${esc(f.category)}</span>
        <h2 class="hero-title">${esc(f.name)}</h2><p>${esc(f.desc)}</p>
        <div class="actions"><a class="btn" href="${gameUrl(f.id)}">Jogar agora</a><a class="btn ghost" href="games.html">Explorar jogos</a><button class="btn ghost" id="heroRand" type="button">Jogo aleatório</button></div></div></div>`;
    $("#heroRand").addEventListener("click", randomGame);

    const row = (title, list, more, opt) => list.length ? `<section class="wrap section">
      <div class="section-head"><h2>${esc(title)}</h2>${more ? `<a class="more" href="${more}">Ver todos</a>` : ""}</div>
      <div class="shelf">${list.map(g => card(g, opt)).join("")}</div></section>` : "";
    const byPop = [...GAMES].sort(sorters.pop), byNew = [...GAMES].sort(sorters.new);
    const favs = favStore.get().map(id => GAMES.find(g => g.id === id)).filter(Boolean);
    const cats = `<section class="wrap section"><div class="section-head"><h2>Categorias</h2></div><div class="cats">${CATEGORIES.map(c => {
      const n = GAMES.filter(g => g.category === c.name).length;
      return `<a class="cat-tile" href="${catUrl(c.name)}" style="--c1:${c.colors[0]};--c2:${c.colors[1]}"><strong>${esc(c.name)}</strong><span>${n} ${n === 1 ? "jogo" : "jogos"}</span></a>`;
    }).join("")}</div></section>`;
    const perCat = CATEGORIES.map(c => ({ c, list: GAMES.filter(g => g.category === c.name).sort(sorters.pop) }))
      .filter(x => x.list.length >= 2).sort((a, b) => b.list.length - a.list.length).slice(0, 4)
      .map(x => row("Jogos de " + x.c.name, x.list.slice(0, 10), catUrl(x.c.name))).join("");
    const recent = Recent.list().map(byId);
    const parts = [
      row("Continue jogando", recent.slice(0, 10)),
      row("Melhores avaliados", byPop.slice(0, 10), "games.html?sort=pop"),
      row("Novidades", byNew.slice(0, 10), "games.html?sort=new", { date: true }),
      row("Seus favoritos", favs.slice(0, 10), "games.html?fav=1"),
      cats,
      perCat
    ];
    const ad = adSlot("home");
    if (ad) parts.splice(1, 0, `<div class="wrap">${ad}</div>`);
    $("#rows").innerHTML = parts.join("");
    mountSliders();
    loadAds();
  }

  /* ---------- catálogo ---------- */
  const state = { q: "", cat: "", sort: "az", fav: false };
  const sorters = {
    az: (a, b) => a.name.localeCompare(b.name, "pt-BR"),
    pop: (a, b) => b.popularity - a.popularity,
    new: (a, b) => b.added.localeCompare(a.added)
  };
  function syncUrl() {
    const p = new URLSearchParams();
    if (state.q) p.set("q", state.q);
    if (state.cat) p.set("cat", state.cat);
    if (state.sort !== "az") p.set("sort", state.sort);
    if (state.fav) p.set("fav", "1");
    const s = p.toString();
    try { history.replaceState(null, "", s ? "?" + s : location.pathname); } catch {}
  }
  function renderCatalog() {
    const q = norm(state.q.trim());
    const list = GAMES.filter(g =>
      (!state.cat || g.category === state.cat) &&
      (!state.fav || Favs.has(g.id)) &&
      (!q || norm(g.name).includes(q) || norm(g.category).includes(q))
    ).sort(sorters[state.sort]);
    $("#grid").innerHTML = list.map(g => card(g)).join("");
    $("#count").textContent = `${list.length} ${list.length === 1 ? "jogo encontrado" : "jogos encontrados"}`;
    const empty = !list.length;
    $("#empty").hidden = !empty;
    if (empty) {
      const none = state.fav && !favStore.get().length && !state.q && !state.cat;
      $("#emptyTitle").textContent = none ? "Você ainda não tem favoritos" : "Nenhum jogo encontrado";
      $("#emptyText").textContent = none ? "Toque no coração de um jogo para salvá-lo aqui." : "Tente outro nome, escolha outra categoria ou limpe os filtros.";
    }
    document.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c.dataset.cat === state.cat));
    $("#favOnly").setAttribute("aria-pressed", state.fav);
    $("#sort").value = state.sort;
    syncUrl();
  }
  function initCatalog() {
    state.q = params.get("q") || "";
    state.cat = CATEGORIES.some(c => c.name === params.get("cat")) ? params.get("cat") : "";
    state.sort = sorters[params.get("sort")] ? params.get("sort") : "az";
    state.fav = params.get("fav") === "1";
    $("#chips").innerHTML = [{ name: "", label: "Todas" }, ...CATEGORIES.map(c => ({ name: c.name, label: c.name }))]
      .map(c => `<button class="chip" type="button" data-cat="${esc(c.name)}" aria-pressed="false">${esc(c.label)}</button>`).join("");
    $("#chips").addEventListener("click", e => { const c = e.target.closest(".chip"); if (c) { state.cat = c.dataset.cat; renderCatalog(); } });
    $("#sort").addEventListener("change", e => { state.sort = e.target.value; renderCatalog(); });
    $("#favOnly").addEventListener("click", () => { state.fav = !state.fav; renderCatalog(); });
    $("#clear").addEventListener("click", () => { Object.assign(state, { q: "", cat: "", fav: false }); $("#q").value = ""; renderCatalog(); });
    const ad = adSlot("catalog");
    if (ad) $("#grid").insertAdjacentHTML("afterend", ad);
    renderCatalog();
    loadAds();
  }

  /* ---------- página do jogo ---------- */
  const aboutHtml = g => g.about ? `<section class="about"><h2>Sobre ${esc(g.name)}</h2>${g.about.split(/\n{2,}/).map(p => `<p>${esc(p.trim())}</p>`).join("")}</section>` : "";
  function renderCategoryPage() {
    const c = CATEGORIES.find(x => slug(x.name) === document.body.dataset.cat);
    if (!c) return;
    $("#grid").innerHTML = GAMES.filter(g => g.category === c.name).sort(sorters.pop).map(g => card(g)).join("");
    const st = $("#catStatic"); if (st) st.remove();
  }
  function randomGame() {
    const cur = document.body.dataset.id, o = GAMES.filter(x => x.id !== cur);
    if (o.length) location.href = gameUrl(o[Math.floor(Math.random() * o.length)].id);
  }
  function renderGame() {
    const g = byId(document.body.dataset.id || params.get("id"));
    const view = $("#gameView");
    if (!g) {
      document.title = "Jogo não encontrado — Play Brasil";
      view.innerHTML = `<div class="empty"><div class="empty-icon">🕳️</div><h2>Jogo não encontrado</h2><p>O endereço pode estar incorreto ou o jogo foi removido do catálogo.</p><a class="btn" href="games.html">Ver todos os jogos</a></div>`;
      return;
    }
    document.title = `Jogar ${g.name} online grátis | Play Brasil`;
    const related = GAMES.filter(x => x.id !== g.id && x.category === g.category);
    const more = related.concat(GAMES.filter(x => x.id !== g.id && x.category !== g.category).sort(sorters.pop)).slice(0, 4);
    const frame = () => `<iframe src="${esc(g.url)}" title="${esc(g.name)}" allow="${esc(allowOf(g))}" allowfullscreen referrerpolicy="no-referrer" sandbox="${sandboxOf(g)}"></iframe>`;
    const player = g.url
      ? `<div class="gate">${cover(g, "", true)}<div class="gate-copy"><button class="btn play" id="play" type="button"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>Jogar ${esc(g.name)}</button><small>O jogo é carregado de outro site quando você clica.</small></div></div>`
      : `<div class="placeholder">${cover(g, "", true)}<div><h2>Integração em breve</h2><p>${esc(g.name)} ainda não tem uma fonte de jogo configurada.</p></div></div>`;
    view.innerHTML = `
      <nav class="crumbs" aria-label="Você está em"><a href="index.html">Início</a><span aria-hidden="true">/</span><a href="${catUrl(g.category)}">${esc(g.category)}</a><span aria-hidden="true">/</span><span>${esc(g.name)}</span></nav>
      <div class="game-head"><h1>${esc(g.name)}</h1>${favBtn(g.id)}</div>
      <div class="player" id="player"${/^\d+\/\d+$/.test(g.ratio || "") ? ` style="aspect-ratio:${g.ratio}"` : ""}>${player}</div>
      <div class="player-bar"><span>${g.url ? `O jogo não carregou? <a href="${esc(g.url)}" target="_blank" rel="noopener noreferrer">Abrir no site original</a>` : "Prévia da capa"}</span>
        <span class="bar-btns"><span class="share-msg" id="shareMsg" role="status"></span><button class="btn ghost small" id="share" type="button">Compartilhar</button><button class="btn ghost small" id="rand" type="button">Jogo aleatório</button><button class="btn ghost small" id="fs" type="button">Tela cheia</button></span></div>
      <div class="info"><div class="meta"><a href="${catUrl(g.category)}">${esc(g.category)}</a><span>Popularidade ${g.popularity}</span>${g.credit ? `<span>Criado por ${esc(g.credit)}</span>` : ""}<span>Adicionado em ${fmtDate(g.added)}</span></div><p>${esc(g.desc)}</p></div>
      ${aboutHtml(g)}
      ${g.coverCredit ? `<p class="credit">Imagem da capa: ${esc(g.coverCredit)}</p>` : ""}
      ${adSlot("game")}
      <section class="related"><div class="section-head"><h2>Jogos relacionados</h2></div><div class="grid">${more.map(x => card(x)).join("")}</div></section>`;

    const box = $("#player");
    let started = false;
    const start = () => {
      if (started || !g.url) return;
      started = true; box.innerHTML = frame(); Recent.add(g.id);
      const f = box.querySelector("iframe"); if (f) f.focus();
    };
    if ($("#play")) $("#play").addEventListener("click", start);
    $("#fs").addEventListener("click", () => {
      if (document.fullscreenElement) return document.exitFullscreen();
      if (box.classList.contains("fs-fallback")) return box.classList.remove("fs-fallback");
      if (g.url && openInBlank(g)) { Recent.add(g.id); return; }
      start();
      const req = box.requestFullscreen || box.webkitRequestFullscreen;
      req ? Promise.resolve(req.call(box)).catch(() => box.classList.add("fs-fallback")) : box.classList.add("fs-fallback");
    });
    $("#share").addEventListener("click", async () => {
      const data = { title: `${g.name} | Play Brasil`, text: `Jogue ${g.name} grátis no Play Brasil`, url: location.href }, msg = $("#shareMsg");
      try {
        if (navigator.share) { await navigator.share(data); return; }
        await navigator.clipboard.writeText(data.url); msg.textContent = "Link copiado";
      } catch (e) { if (e && e.name === "AbortError") return; msg.textContent = "Não foi possível copiar o link"; }
      setTimeout(() => { msg.textContent = ""; }, 2500);
    });
    $("#rand").addEventListener("click", randomGame);
    loadAds();
  }
  document.addEventListener("keydown", e => { if (e.key === "Escape") { const p = $("#player"); if (p) p.classList.remove("fs-fallback"); } });

  document.addEventListener("keydown", e => {
    const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key], cur = document.activeElement;
    if (!k || !cur || !cur.classList || !cur.classList.contains("card-title")) return;
    const r0 = cur.getBoundingClientRect(), cx = r0.left + r0.width / 2, cy = r0.top + r0.height / 2;
    let best = null, bd = Infinity;
    document.querySelectorAll(".card-title").forEach(a => {
      if (a === cur) return;
      const r = a.getBoundingClientRect(), dx = r.left + r.width / 2 - cx, dy = r.top + r.height / 2 - cy;
      const along = k[0] ? dx * k[0] : dy * k[1], across = k[0] ? Math.abs(dy) : Math.abs(dx);
      if (along < 10) return;
      const d = along + across * 3; if (d < bd) { bd = d; best = a; }
    });
    if (best) { e.preventDefault(); best.focus(); best.scrollIntoView({ block: "nearest", inline: "center" }); }
  });

  mountChrome();
  let installEvt = null;
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvt = e; $("#install").hidden = false; });
  $("#install").addEventListener("click", () => { if (installEvt) { installEvt.prompt(); installEvt = null; $("#install").hidden = true; } });
  if (/iphone|ipad|ipod/i.test(navigator.userAgent) && !navigator.standalone) $("#iosHint").hidden = false;
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) navigator.serviceWorker.register("sw.js").catch(() => {});
  if (page === "home") { initSearch(); renderHome(); }
  if (page === "games") { initSearch(v => { state.q = v; renderCatalog(); }); initCatalog(); }
  if (page === "game") { initSearch(); renderGame(); }
  if (page === "category") { initSearch(); renderCategoryPage(); }
})();
