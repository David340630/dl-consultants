/* DL Consultants Ltd — interactions. No dependencies. */
(function () {
  "use strict";
  var doc = document, root = doc.documentElement;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };

  /* ---------- Sticky header shadow ---------- */
  var header = $(".header");
  function onScroll() { if (header) header.classList.toggle("scrolled", window.scrollY > 8); }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile drawer ---------- */
  var burger = $(".burger"), scrim = $(".nav-scrim");
  function setNav(open) {
    doc.body.classList.toggle("nav-open", open);
    if (burger) { burger.setAttribute("aria-expanded", open ? "true" : "false"); burger.setAttribute("aria-label", open ? "Close menu" : "Open menu"); }
  }
  if (burger) burger.addEventListener("click", function () { setNav(!doc.body.classList.contains("nav-open")); });
  if (scrim) scrim.addEventListener("click", function () { setNav(false); });
  doc.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { setNav(false); $$(".has-menu.open").forEach(function (m) { m.classList.remove("open"); $(".nav-link", m).setAttribute("aria-expanded", "false"); }); }
  });

  /* ---------- Dropdowns (click/tap + keyboard) ---------- */
  $$(".has-menu").forEach(function (item) {
    var btn = $(".nav-link", item);
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var open = !item.classList.contains("open");
      $$(".has-menu.open").forEach(function (o) { o.classList.remove("open"); $(".nav-link", o).setAttribute("aria-expanded", "false"); });
      item.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    item.addEventListener("mouseenter", function () { if (window.innerWidth > 980) btn.setAttribute("aria-expanded", "true"); });
    item.addEventListener("mouseleave", function () { if (window.innerWidth > 980) btn.setAttribute("aria-expanded", "false"); });
  });
  doc.addEventListener("click", function (e) {
    if (!e.target.closest(".has-menu")) $$(".has-menu.open").forEach(function (o) { o.classList.remove("open"); });
    if (e.target.closest(".menu a, .nav-cta a")) setNav(false);
  });

  /* ---------- Corporate information bar: rotating highlight ---------- */
  var items = $$(".infobar-list li");
  if (items.length) {
    var i = 0;
    items[0].classList.add("is-active");
    if (!reduce) setInterval(function () {
      items[i].classList.remove("is-active");
      i = (i + 1) % items.length;
      items[i].classList.add("is-active");
    }, 2800);
  }

  /* ---------- Reveal on scroll ---------- */
  var rev = $$(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    rev.forEach(function (el) { io.observe(el); });
  } else { rev.forEach(function (el) { el.classList.add("in"); }); }

  /* ---------- Hero orbit dot: respect reduced motion ---------- */
  if (reduce) $$(".hd-orbit-dot").forEach(function (d) { d.parentNode.removeChild(d); });

  /* ---------- FAQ accordion ---------- */
  $$(".faq-item").forEach(function (item) {
    var q = $(".faq-q", item);
    q.addEventListener("click", function () {
      var open = !item.classList.contains("open");
      item.classList.toggle("open", open);
      q.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });
  if (location.hash) {
    var target = $(location.hash + ".faq-item");
    if (target) { target.classList.add("open"); $(".faq-q", target).setAttribute("aria-expanded", "true"); }
  }

  /* ---------- Footer year ---------- */
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear() < 2026 ? 2026 : new Date().getFullYear(); });

  /* ---------- Contact form ---------- */
  var form = $("#contact-form");
  if (form) {
    var cfg = window.DL_CONFIG || {};
    var status = $(".form-status", form);
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function setErr(field, bad) { field.classList.toggle("invalid", !!bad); }
    function validate() {
      var ok = true;
      $$(".field[data-required]", form).forEach(function (f) {
        var input = $("input,select,textarea", f), v = (input.value || "").trim(), bad = !v;
        if (!bad && input.type === "email") bad = !emailRe.test(v);
        setErr(f, bad); if (bad) ok = false;
      });
      var consent = $("#consent"), cf = consent.closest(".field");
      setErr(cf, !consent.checked); if (!consent.checked) ok = false;
      return ok;
    }
    $$("input,select,textarea", form).forEach(function (el) {
      el.addEventListener("input", function () { var f = el.closest(".field"); if (f) f.classList.remove("invalid"); });
    });

    function mailtoFallback(d) {
      var subject = "Enquiry from " + d.name + (d.service ? " — " + d.service : "");
      var body = "Hello DL Consultants team,\n\n" + d.message + "\n\n— " + d.name +
        (d.organization ? "\nOrganization: " + d.organization : "") +
        "\nEmail: " + d.email + (d.phone ? "\nPhone: " + d.phone : "");
      window.location.href = "mailto:" + (cfg.email || "") + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    }
    function done(msg) {
      form.parentNode.classList.add("form-sent");
      var s = $(".success p", form.parentNode); if (s && msg) s.textContent = msg;
      form.parentNode.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      status.className = "form-status"; status.textContent = "";
      if (!validate()) { status.className = "form-status bad"; status.textContent = "Please check the highlighted fields."; var first = $(".invalid input,.invalid select,.invalid textarea", form); if (first) first.focus(); return; }
      if ($(".hp input", form).value) return; // honeypot: bots only
      var d = {
        name: form.name.value.trim(), organization: form.organization.value.trim(), email: form.email.value.trim(),
        phone: form.phone.value.trim(), service: form.service.value, message: form.message.value.trim()
      };
      var btn = $("button[type=submit]", form); btn.disabled = true;
      status.textContent = "Sending your message…";
      var ctrl = ("AbortController" in window) ? new AbortController() : null;
      var t = ctrl ? setTimeout(function () { ctrl.abort(); }, 9000) : null;
      fetch(cfg.formEndpoint || "/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d), signal: ctrl ? ctrl.signal : undefined })
        .then(function (r) { if (!r.ok) throw new Error("endpoint " + r.status); done(); })
        .catch(function () { done("Your email app is opening with your message ready to send. If nothing opens, write to us directly at " + cfg.email + "."); mailtoFallback(d); })
        .then(function () { btn.disabled = false; if (t) clearTimeout(t); });
    });
  }
})();
