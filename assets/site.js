/* PrintScale – język (PL/EN), pojawianie się sekcji, powiększanie schematu. */
(function () {
  var root = document.documentElement;
  var titles = {
    pl: root.getAttribute("data-title-pl"),
    en: root.getAttribute("data-title-en")
  };

  function apply(l) {
    root.classList.remove("pl", "en");
    root.classList.add(l);
    root.lang = l;
    if (titles[l]) document.title = titles[l];
    var bs = document.querySelectorAll(".lang button");
    for (var i = 0; i < bs.length; i++) bs[i].setAttribute("aria-pressed", bs[i].getAttribute("data-set") === l ? "true" : "false");
  }

  /* zapamiętany wybór, inaczej język przeglądarki (polski => PL, reszta => EN) */
  var l = null;
  try { l = localStorage.getItem("ps-lang"); } catch (e) {}
  if (l !== "pl" && l !== "en") {
    var langs = navigator.languages || [navigator.language || "en"];
    l = "en";
    for (var i = 0; i < langs.length; i++) if (/^pl\b/i.test(langs[i])) { l = "pl"; break; }
  }
  apply(l);

  window.setLang = function (x) {
    apply(x);
    try { localStorage.setItem("ps-lang", x); } catch (e) {}
  };

  document.addEventListener("DOMContentLoaded", function () {
    apply(root.classList.contains("pl") ? "pl" : "en");

    var els = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
      }, { rootMargin: "0px 0px -8% 0px" });
      els.forEach(function (e) { io.observe(e); });
    } else {
      els.forEach(function (e) { e.classList.add("in"); });
    }

    loadSite();

    var box = document.getElementById("lightbox");
    if (box) {
      var big = box.querySelector("img");
      document.querySelectorAll("img[data-zoom]").forEach(function (img) {
        img.addEventListener("click", function () { big.src = img.src; big.alt = img.alt; box.classList.add("on"); });
      });
      box.addEventListener("click", function () { box.classList.remove("on"); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") box.classList.remove("on"); });
    }
  });

  /*
   * site.json: wersja firmware i lista dokumentów. Wartości wpisane w HTML zostają
   * jako zapas – jeśli pliku nie da się wczytać albo ma błąd, strona pokazuje je.
   * Tekst: zwykły napis (oba języki) albo { "en": "...", "pl": "..." }.
   */
  function el(tag, cls, text, lang) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    if (lang) e.setAttribute("data-l", lang);
    return e;
  }
  function addText(parent, tag, cls, v) {
    if (!v) return;
    if (typeof v === "string") { parent.appendChild(el(tag, cls, v)); return; }
    if (v.en) parent.appendChild(el(tag, cls, v.en, "en"));
    if (v.pl) parent.appendChild(el(tag, cls, v.pl, "pl"));
  }
  function loadSite() {
    if (!window.fetch) return;
    var base = root.getAttribute("data-base") || "";
    fetch(base + "site.json", { cache: "no-cache" })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (s) {
        if (typeof s.version === "string" && s.version) {
          document.querySelectorAll('[data-site="version"]').forEach(function (e) { e.textContent = s.version; });
        }
        var list = document.getElementById("doc-list");
        if (!list || !Array.isArray(s.docs) || !s.docs.length) return;
        var frag = document.createDocumentFragment();
        s.docs.forEach(function (d) {
          if (!d || !d.file || !d.title) return;
          var a = el("a", "card doc reveal in");
          a.href = /^https?:/.test(d.file) ? d.file : base + d.file;
          addText(a, "span", "t", d.title);
          addText(a, "p", "", d.text);
          addText(a, "span", "f", d.label);
          frag.appendChild(a);
        });
        if (frag.childNodes.length) { list.textContent = ""; list.appendChild(frag); }
      })
      .catch(function (e) { if (window.console) console.warn("site.json:", e.message); });
  }
})();
