/* Westdale Immigration — en-tête, pied de page, icônes et traduction FR/EN communs à toutes les pages.
   Pour changer le menu ou le lien de réservation, c'est ici. */
(() => {
const BOOK = "https://tidycal.com/westdale"; // à remplacer par le lien direct de l'appel découverte de 10 min
const CICC = "https://college-ic.ca/protecting-the-public/find-an-immigration-consultant";

const COMMON = {
  fr: {
    skip:"Aller au contenu", navLabel:"Navigation principale", langLabel:"Langue", menu:"Ouvrir le menu", menuWord:"Menu", closeMenu:"Fermer le menu",
    dHome:"Votre point de départ", dProg:"Les voies pour venir au Canada", dServ:"Ce qu'on fait pour vous", dPrice:"Consultations et réservation", dTeam:"Faire connaissance avec Veronica", sheetNote:"Consultations en anglais et en espagnol",
    navHome:"Accueil", navProg:"Programmes", navServ:"Services", navPrice:"Tarifs", navTeam:"Équipe", cta:"Appel gratuit de 10 min",
    footTag:"Consultante en immigration réglementée, à l'écoute de votre histoire. Rendez-vous en ligne, en anglais ou en espagnol.",
    footNav:"Navigation", footBook:"Réserver", footFree:"Appel découverte gratuit", footAll:"Tarifs et réservation", footVerify:"Registre public du CICC",
    rights:"Tous droits réservés.", footDisclaimer:"Les informations de ce site sont générales et ne constituent pas un avis juridique."
  },
  en: {
    skip:"Skip to content", navLabel:"Main navigation", langLabel:"Language", menu:"Open menu", menuWord:"Menu", closeMenu:"Close menu",
    dHome:"Your starting point", dProg:"Ways to come to Canada", dServ:"What we do for you", dPrice:"Consultations and booking", dTeam:"Meet Veronica", sheetNote:"Consultations in English and Spanish",
    navHome:"Home", navProg:"Programs", navServ:"Services", navPrice:"Pricing", navTeam:"Team", cta:"Free 10-min call",
    footTag:"A regulated immigration consultant who listens to your story. Online appointments in English or Spanish.",
    footNav:"Navigation", footBook:"Book", footFree:"Free intro call", footAll:"Pricing and booking", footVerify:"CICC public register",
    rights:"All rights reserved.", footDisclaimer:"The information on this site is general and is not legal advice."
  }
};

const SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<symbol id="i-chili" viewBox="0 0 24 24"><path d="M13.2 8.8C10.9 10 10.2 12.2 9.8 14.6 9.4 16.9 7.9 18.3 5.4 18.5 4.4 18.6 4 19.7 4.8 20.3 9.2 22.4 15.4 20 17.3 14.4 18 12.2 17.8 10.2 16.8 9 16.2 7.6 14 7.6 13.2 8.8Z"/><path d="M12.6 10.3c1.4-.9 3.3-.9 4.6.1"/><path d="M15 7.9C14.9 5.9 15.8 4.4 17.8 3.5"/></symbol>
<symbol id="i-up-right" viewBox="0 0 24 24"><path d="M17 7l-10 10"/><path d="M8 7l9 0l0 9"/></symbol>
<symbol id="i-up" viewBox="0 0 24 24"><path d="M12 5l0 14"/><path d="M18 11l-6 -6"/><path d="M6 11l6 -6"/></symbol>
<symbol id="i-right" viewBox="0 0 24 24"><path d="M5 12l14 0"/><path d="M13 18l6 -6"/><path d="M13 6l6 6"/></symbol>
<symbol id="i-ext" viewBox="0 0 24 24"><path d="M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6"/><path d="M11 13l9 -9"/><path d="M15 4h5v5"/></symbol>
<symbol id="i-study" viewBox="0 0 24 24"><path d="M22 9l-10 -4l-10 4l10 4l10 -4v6"/><path d="M6 10.6v5.4a6 3 0 0 0 12 0v-5.4"/></symbol>
<symbol id="i-work" viewBox="0 0 24 24"><path d="M3 9a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z"/><path d="M8 7v-2a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v2"/><path d="M3 13a20 20 0 0 0 18 0"/></symbol>
<symbol id="i-settle" viewBox="0 0 24 24"><path d="M5 12l-2 0l9 -9l9 9l-2 0"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7"/><path d="M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6"/></symbol>
<symbol id="i-family" viewBox="0 0 24 24"><path d="M5 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/><path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/><path d="M21 21v-2a4 4 0 0 0 -3 -3.85"/></symbol>
<symbol id="i-visit" viewBox="0 0 24 24"><path d="M16 10h4a2 2 0 0 1 0 4h-4l-4 7h-3l2 -7h-4l-2 2h-3l2 -4l-2 -4h3l2 2h4l-2 -7h3z"/></symbol>
<symbol id="i-pvt" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0"/><path d="M9 12l2 2l4 -4"/></symbol>
<symbol id="i-fleur" viewBox="0 0 24 24"><path d="M12 3c2 2 2 5 0 8c-2 -3 -2 -6 0 -8z"/><path d="M12 11c-3 -1 -6 0 -7 3c3 1 5 0 7 -3z"/><path d="M12 11c3 -1 6 0 7 3c-3 1 -5 0 -7 -3z"/><path d="M8 17h8"/><path d="M12 11v10"/></symbol>
<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3a12 12 0 0 0 8.5 3a12 12 0 0 1 -8.5 15a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3"/><path d="M9 12l2 2l4 -4"/></symbol>
<symbol id="i-star" viewBox="0 0 24 24"><path d="M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873z"/></symbol>
<symbol id="i-folder" viewBox="0 0 24 24"><path d="M5 4h4l3 3h7a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-11a2 2 0 0 1 2 -2"/><path d="M9 13l2 2l4 -4"/></symbol>
<symbol id="i-globe" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0"/><path d="M3.6 9h16.8"/><path d="M3.6 15h16.8"/><path d="M11.5 3a17 17 0 0 0 0 18"/><path d="M12.5 3a17 17 0 0 1 0 18"/></symbol>
<symbol id="i-lock" viewBox="0 0 24 24"><path d="M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-6z"/><path d="M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0"/><path d="M8 11v-4a4 4 0 1 1 8 0v4"/></symbol>
<symbol id="i-calendar" viewBox="0 0 24 24"><path d="M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12z"/><path d="M16 3v4"/><path d="M8 3v4"/><path d="M4 11h16"/></symbol>
<symbol id="i-clock" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0"/><path d="M12 7v5l3 3"/></symbol>
<symbol id="i-bolt" viewBox="0 0 24 24"><path d="M13 3l0 7l6 0l-8 11l0 -7l-6 0l8 -11"/></symbol>
<symbol id="i-camera" viewBox="0 0 24 24"><path d="M5 7h1a2 2 0 0 0 2 -2a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2"/><path d="M9 13a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/></symbol>
<symbol id="i-compass" viewBox="0 0 24 24"><path d="M8 16l2 -6l6 -2l-2 6l-6 2"/><path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/></symbol>
<symbol id="i-refresh" viewBox="0 0 24 24"><path d="M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4"/><path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></symbol>
<symbol id="i-heart" viewBox="0 0 24 24"><path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572"/></symbol>
<symbol id="i-user" viewBox="0 0 24 24"><path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0"/><path d="M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"/></symbol>
<symbol id="i-coins" viewBox="0 0 24 24"><path d="M9 14c0 1.657 2.686 3 6 3s6 -1.343 6 -3s-2.686 -3 -6 -3s-6 1.343 -6 3z"/><path d="M9 14v4c0 1.656 2.686 3 6 3s6 -1.344 6 -3v-4"/><path d="M3 6c0 1.072 1.144 2.062 3 2.598s4.144 .536 6 0c1.856 -.536 3 -1.526 3 -2.598c0 -1.072 -1.144 -2.062 -3 -2.598s-4.144 -.536 -6 0c-1.856 .536 -3 1.526 -3 2.598z"/><path d="M3 6v10c0 .888 .772 1.45 2 2"/><path d="M3 11c0 .888 .772 1.45 2 2"/></symbol>
<symbol id="i-help" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M12 17l0 .01"/><path d="M12 13.5a1.5 1.5 0 0 1 1 -1.5a2.6 2.6 0 1 0 -3 -4"/></symbol>
<symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14"/><path d="M5 12h14"/></symbol>
<symbol id="i-x" viewBox="0 0 24 24"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></symbol>
<symbol id="i-chev" viewBox="0 0 24 24"><path d="M9 6l6 6l-6 6"/></symbol>
<symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 6l16 0"/><path d="M4 12l16 0"/><path d="M4 18l16 0"/></symbol>
<symbol id="i-leaf" viewBox="2940 400 3720 4030"><path d="M4890 4430l-45-863a95 95 0 0 1 111-98l859 151-116-320a65 65 0 0 1 20-73l941-762-212-99a65 65 0 0 1-34-79l186-572-542 115a65 65 0 0 1-73-38l-105-247-423 454a65 65 0 0 1-111-57l204-1052-327 189a65 65 0 0 1-91-27l-332-652-332 652a65 65 0 0 1-91 27l-327-189 204 1052a65 65 0 0 1-111 57l-423-454-105 247a65 65 0 0 1-73 38l-542-115 186 572a65 65 0 0 1-34 79l-212 99 941 762a65 65 0 0 1 20 73l-116 320 859-151a95 95 0 0 1 111 98l-45 863z"/></symbol>
</svg>`;

const page = document.body.dataset.page || "home";
const ic = id => `<svg class="ic" aria-hidden="true"><use href="#${id}"/></svg>`;
const ext = 'target="_blank" rel="noopener"';
const cur = p => (page === p ? ' aria-current="page"' : "");
const logo = `<a class="logo" href="index.html" aria-label="Westdale Immigration"><span class="logo-mark" aria-hidden="true"><span class="emo">🌶️</span></span><span class="logo-name">westdale<span class="logo-sub">immigration</span></span><svg class="leaf" aria-hidden="true"><use href="#i-leaf"/></svg></a>`;
const navLinks = `<a href="index.html#programmes" data-t="navProg">Programmes</a><a href="services.html" data-t="navServ"${cur("services")}>Services</a><a href="tarifs.html" data-t="navPrice"${cur("pricing")}>Tarifs</a><a href="equipe.html" data-t="navTeam"${cur("team")}>Équipe</a>`;
const bookBtn = `<a class="btn btn-red" href="${BOOK}" ${ext}><span data-t="cta">Appel gratuit de 10 min</span>${ic("i-right")}</a>`;

document.body.insertAdjacentHTML("afterbegin", SPRITE);
const head = document.getElementById("site-header");
const sheetItems = [
  ["index.html", "navHome", "dHome", "i-settle", "var(--sable)", "home"],
  ["index.html#programmes", "navProg", "dProg", "i-compass", "var(--peche)", ""],
  ["services.html", "navServ", "dServ", "i-folder", "var(--rouge-doux)", "services"],
  ["tarifs.html", "navPrice", "dPrice", "i-coins", "var(--sable)", "pricing"],
  ["equipe.html", "navTeam", "dTeam", "i-user", "var(--peche)", "team"]
].map(([href, t, dsc, icon, c, p]) => `<a href="${href}"${p ? cur(p) : ""}><span class="sn-ic" style="--c:${c}">${ic(icon)}</span><span class="sn-t"><b data-t="${t}"></b><small data-t="${dsc}"></small></span><svg class="ic chev" aria-hidden="true"><use href="#i-chev"/></svg></a>`).join("");
const seg = (big) => `<div class="lang seg${big ? " big" : ""}" role="group" data-t-aria="langLabel" aria-label="Langue"><button type="button" data-lang="fr" aria-pressed="true">${big ? "Français" : "FR"}</button><button type="button" data-lang="en" aria-pressed="false">${big ? "English" : "EN"}</button></div>`;
if (head) head.outerHTML = `<a class="skip" href="#main" data-t="skip">Aller au contenu</a>
<header class="nav" id="top">${logo}
  <nav class="links" data-t-aria="navLabel" aria-label="Navigation principale">${navLinks}</nav>
  <div class="actions">
    ${seg(false)}
    ${bookBtn}
    <button class="menu" type="button" aria-expanded="false" aria-controls="drawer" data-t-aria="menu" aria-label="Ouvrir le menu"><span class="menu-word" data-t="menuWord" aria-hidden="true">Menu</span>${ic("i-menu")}</button>
  </div>
</header>
<div class="sheet" id="drawer" role="dialog" aria-modal="true" data-t-aria="menuWord" aria-label="Menu" hidden>
  <div class="sheet-top">${logo}<button class="sheet-close" type="button" data-t-aria="closeMenu" aria-label="Fermer le menu">${ic("i-x")}</button></div>
  <div class="sheet-in">
    <nav class="sheet-nav" data-t-aria="navLabel" aria-label="Navigation principale">${sheetItems}</nav>
    <div class="sheet-foot">${bookBtn}<p class="sheet-note" data-t="sheetNote"></p>${seg(true)}</div>
  </div>
</div>`;
const foot = document.getElementById("site-footer");
if (foot) foot.outerHTML = `<footer class="foot"><div class="wrap">
  <div class="foot-grid">
    <div>${logo}<p data-t="footTag"></p></div>
    <div><h2 data-t="footNav">Navigation</h2><ul><li><a href="index.html" data-t="navHome">Accueil</a></li><li><a href="index.html#programmes" data-t="navProg">Programmes</a></li><li><a href="services.html" data-t="navServ">Services</a></li><li><a href="tarifs.html" data-t="navPrice">Tarifs</a></li><li><a href="equipe.html" data-t="navTeam">Équipe</a></li></ul></div>
    <div><h2 data-t="footBook">Réserver</h2><ul><li><a href="${BOOK}" ${ext} data-t="footFree">Appel découverte gratuit</a></li><li><a href="tarifs.html" data-t="footAll">Tous les services et tarifs</a></li><li><a href="${CICC}" ${ext} data-t="footVerify">Registre public du CICC</a></li></ul></div>
  </div>
  <div class="foot-legal"><span>© ${new Date().getFullYear()} Westdale Immigration Consulting Inc. <span data-t="rights"></span></span><span data-t="footDisclaimer"></span></div>
</div></footer>`;

let lang = "en"; // langue à la première visite ; ensuite, le choix du visiteur est mémorisé
try { const s = localStorage.getItem("wd-lang"); if (s === "fr" || s === "en") lang = s; } catch (e) {}

if (!document.querySelector('link[rel="icon"]')) { const fav = document.createElement("link"); fav.rel = "icon"; fav.type = "image/svg+xml"; fav.href = "favicon.svg"; document.head.append(fav); }

function apply(l) {
  lang = l;
  const d = Object.assign({}, COMMON[l], (window.PAGE_T || {})[l]);
  document.documentElement.lang = l;
  if (d.pageTitle) document.title = d.pageTitle;
  document.querySelectorAll("[data-t]").forEach(n => { const v = d[n.dataset.t]; if (v != null) n.textContent = v; });
  document.querySelectorAll("[data-t-aria]").forEach(n => { const v = d[n.dataset.tAria]; if (v != null) n.setAttribute("aria-label", v); });
  document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === l)));
  try { localStorage.setItem("wd-lang", l); } catch (e) {}
  if (typeof window.PAGE_INIT === "function") window.PAGE_INIT(l, d);
}

window.WD = { BOOK, CICC, ic, ext };
document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => { if (b.dataset.lang !== lang) apply(b.dataset.lang); }));
const menuBtn = document.querySelector(".menu"), drawer = document.getElementById("drawer"), nav = document.getElementById("top");
const still = window.matchMedia("(prefers-reduced-motion: reduce)");
let lastFocus = null, openedAt = 0;
function openMenu() {
  lastFocus = document.activeElement; drawer.hidden = false; openedAt = Date.now();
  document.documentElement.classList.add("locked"); menuBtn.setAttribute("aria-expanded", "true");
  requestAnimationFrame(() => requestAnimationFrame(() => drawer.classList.add("open")));
  drawer.querySelector(".sheet-close").focus();
}
function closeMenu(restore) {
  if (drawer.hidden) return;
  drawer.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false");
  document.documentElement.classList.remove("locked");
  const done = () => { drawer.hidden = true; };
  if (still.matches) done(); else setTimeout(done, 220);
  if (restore !== false) (lastFocus || menuBtn).focus();
}
if (menuBtn && drawer) {
  menuBtn.addEventListener("click", openMenu);
  drawer.querySelector(".sheet-close").addEventListener("click", () => closeMenu());
  drawer.addEventListener("click", e => { if (e.target.closest("a")) closeMenu(false); });
  document.addEventListener("keydown", e => {
    if (drawer.hidden) return;
    if (e.key === "Escape") { closeMenu(); return; }
    if (e.key === "Tab") {
      const f = [...drawer.querySelectorAll("a[href],button")].filter(x => x.offsetParent !== null);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  // Referme le panneau seulement si la fenêtre est vraiment passée en grand écran (pas juste après l'ouverture)
  window.matchMedia("(min-width:1181px)").addEventListener("change", e => { if (e.matches && Date.now() - openedAt > 800 && getComputedStyle(menuBtn).display === "none") closeMenu(false); });
}
if (nav) {
  let lastY = window.scrollY;
  const small = window.matchMedia("(max-width:1180px)");
  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle("scrolled", y > 8);
    if (small.matches && y > 160 && y > lastY + 2 && !nav.querySelector(":focus-visible")) nav.classList.add("tucked");
    if (y < lastY - 2 || y < 160) nav.classList.remove("tucked");
    lastY = y;
  };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
}
apply(lang);
document.documentElement.classList.add("wd-ready");
})();
