/*
 * Renders every page from window.CLINIC_DATA (js/data.js).
 * Each HTML page only declares <body data-page="..."> and three mount points.
 */
(function () {
  "use strict";

  var DATA = window.CLINIC_DATA;
  var STORAGE_KEY = "demoClinicSpecialty";
  // Booking and contact form submissions are posted here (LeadConnector inbound webhook).
  var WEBHOOK_URL = "https://services.leadconnectorhq.com/hooks/ZD2hjHFMLyQcbhrsI7zr/webhook-trigger/620547bf-d66b-4f6f-9d98-d9d4f911784d";
  // Floating WhatsApp button opens a chat with this number (country code, digits only).
  var WHATSAPP_NUMBER = "919718891435";

  /* ---------- Icons (Feather-style, 24x24 stroke) ---------- */
  var ICONS = {
    heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    award: '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    mail: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
    "map-pin": '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    "check-circle": '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    droplet: '<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',
    sun: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    activity: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
    smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    feather: '<path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    menu: '<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    "arrow-right": '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    "message-circle": '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    crosshair: '<circle cx="12" cy="12" r="10"/><line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    "credit-card": '<rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
    "plus-circle": '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    tooth: '<path d="M7 3c-2.5 0-4 2-4 4.5 0 2 .8 3.4 1.5 5 .7 1.7.9 4 1.5 6.5.4 1.6 1 2 1.6 2 .9 0 1.2-1 1.5-2.5.3-1.6.7-3.5 2.9-3.5s2.6 1.9 2.9 3.5c.3 1.5.6 2.5 1.5 2.5.6 0 1.2-.4 1.6-2 .6-2.5.8-4.8 1.5-6.5.7-1.6 1.5-3 1.5-5C21 5 19.5 3 17 3c-2 0-3 1-5 1S9 3 7 3z"/>',
    flask: '<path d="M9 3h6"/><path d="M10 3v6L4.5 18.5A2 2 0 0 0 6.2 21.5h11.6a2 2 0 0 0 1.7-3L14 9V3"/><path d="M7 15h10"/>',
    sparkle: '<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/><path d="M19 3v4"/><path d="M17 5h4"/>',
    glasses: '<circle cx="6" cy="15" r="4"/><circle cx="18" cy="15" r="4"/><path d="M10 15a2 2 0 0 1 4 0"/><path d="M2 15l2-8h2"/><path d="M22 15l-2-8h-2"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
    "chevron-down": '<polyline points="6 9 12 15 18 9"/>'
  };

  function icon(name, cls) {
    return '<svg class="icon ' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONS[name] || ICONS["plus-circle"]) + "</svg>";
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function telHref(phone) { return "tel:" + phone.replace(/[^\d+]/g, ""); }
  function waHref(phone) { return "https://wa.me/" + phone.replace(/\D/g, ""); }
  function waMessageHref(phone, text) { return waHref(phone) + "?text=" + encodeURIComponent(text); }

  /* ---------- Specialty state ---------- */
  function readStored() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function writeStored(key) {
    try { localStorage.setItem(STORAGE_KEY, key); } catch (e) { /* storage unavailable */ }
  }
  function param(name) {
    var m = new RegExp("[?&]" + name + "=([^&#]*)").exec(window.location.search);
    return m ? decodeURIComponent(m[1].replace(/\+/g, " ")) : null;
  }

  function initialSpecialty() {
    var fromUrl = param("specialty");
    if (fromUrl && DATA[fromUrl]) return fromUrl;
    var stored = readStored();
    if (stored && DATA[stored]) return stored;
    return DATA[window.DEFAULT_SPECIALTY] ? window.DEFAULT_SPECIALTY : Object.keys(DATA)[0];
  }

  var state = {
    key: initialSpecialty(),
    booking: null,   // submitted booking summary, shown as thank-you
    contactSent: false
  };

  function clinic() { return DATA[state.key]; }

  // Internal links carry the specialty so it survives navigation even where
  // localStorage is unavailable (e.g. some browsers on file:// URLs).
  function link(href, extra) {
    var q = "specialty=" + encodeURIComponent(state.key);
    if (extra) q += "&" + extra;
    return href + "?" + q;
  }

  var PAGES = [
    { id: "home", href: "index.html", label: "Home" },
    { id: "services", href: "services.html", label: "Services" },
    { id: "doctors", href: "doctors.html", label: "Doctors" },
    { id: "book", href: "book.html", label: "Book Appointment" },
    { id: "contact", href: "contact.html", label: "Contact" }
  ];

  var currentPage = document.body.getAttribute("data-page") || "home";

  /* ---------- Theme ---------- */
  function applyTheme() {
    var t = clinic().theme;
    var root = document.documentElement.style;
    root.setProperty("--primary", t.primary);
    root.setProperty("--primary-dark", t.primaryDark);
    root.setProperty("--accent", t.accent);
    root.setProperty("--soft", t.soft);
    root.setProperty("--gradient", t.gradient);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t.primary);
    var page = PAGES.filter(function (p) { return p.id === currentPage; })[0];
    document.title = (currentPage === "home" ? clinic().tagline : page.label) + " | " + clinic().name;
  }

  /* ---------- Shared chrome ---------- */
  function brand(c, cls) {
    return '<a class="brand ' + (cls || "") + '" href="' + link("index.html") + '">' +
      '<span class="brand-mark">' + icon(c.logoIcon) + "</span>" +
      '<span class="brand-text"><strong>' + esc(c.name) + "</strong>" + (cls ? "" : "<small>" + esc(c.tagline) + "</small>") + "</span>" +
    "</a>";
  }

  function renderHeader() {
    var c = clinic();
    var options = Object.keys(DATA).map(function (k) {
      return '<option value="' + esc(k) + '"' + (k === state.key ? " selected" : "") + ">" + esc(DATA[k].label) + "</option>";
    }).join("");

    var nav = PAGES.filter(function (p) { return p.id !== "book"; }).map(function (p) {
      return '<a href="' + link(p.href) + '"' + (p.id === currentPage ? ' class="active" aria-current="page"' : "") + ">" + esc(p.label) + "</a>";
    }).join("");

    return (
      '<div class="demo-bar">' +
        '<div class="container demo-bar-inner">' +
          '<span class="demo-badge">Demo preview</span>' +
          '<label class="specialty-picker">' +
            '<span>Clinic specialty</span>' +
            '<select id="specialty-select" aria-label="Clinic specialty">' + options + "</select>" +
          "</label>" +
        "</div>" +
      "</div>" +
      '<header class="site-header">' +
        '<div class="container header-inner">' +
          brand(c) +
          '<nav class="main-nav" id="main-nav" aria-label="Main">' + nav +
            '<a class="btn btn-primary nav-cta' + (currentPage === "book" ? " active" : "") + '" href="' + link("book.html") + '">Book Appointment</a>' +
          "</nav>" +
          '<button class="nav-toggle" id="nav-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="main-nav">' + icon("menu") + "</button>" +
        "</div>" +
      "</header>"
    );
  }

  function renderFooter() {
    var c = clinic();
    var links = PAGES.map(function (p) { return '<li><a href="' + link(p.href) + '">' + esc(p.label) + "</a></li>"; }).join("");
    var services = c.services.slice(0, 5).map(function (s) {
      return '<li><a href="' + link("services.html") + '">' + esc(s.name) + "</a></li>";
    }).join("");
    var timings = c.contact.timings.map(function (t) {
      return "<li><span>" + esc(t.days) + "</span><span>" + esc(t.hours) + "</span></li>";
    }).join("");

    return (
      '<footer class="site-footer">' +
        '<div class="container footer-grid">' +
          '<div class="footer-brand">' +
            brand(c, "brand-light") +
            "<p>" + esc(c.tagline) + " " + esc(c.hero.subheadline.split(".")[0]) + ".</p>" +
            '<p class="footer-contact">' + icon("phone") + '<a href="' + telHref(c.contact.phone) + '">' + esc(c.contact.phone) + "</a></p>" +
            '<p class="footer-contact">' + icon("mail") + '<a href="mailto:' + esc(c.contact.email) + '">' + esc(c.contact.email) + "</a></p>" +
          "</div>" +
          "<div><h4>Quick links</h4><ul>" + links + "</ul></div>" +
          "<div><h4>Popular services</h4><ul>" + services + "</ul></div>" +
          '<div><h4>Clinic hours</h4><ul class="footer-hours">' + timings + "</ul></div>" +
        "</div>" +
        '<div class="container footer-bottom">' +
          "<span>© " + new Date().getFullYear() + " " + esc(c.name) + ". All rights reserved.</span>" +
          "<span>Demo website. Names, doctors and reviews are illustrative.</span>" +
        "</div>" +
      "</footer>"
    );
  }

  /* ---------- Reusable blocks ---------- */
  function sectionHead(eyebrow, title, sub, center) {
    return '<div class="section-head' + (center ? " center" : "") + '">' +
      '<span class="eyebrow">' + esc(eyebrow) + "</span>" +
      "<h2>" + esc(title) + "</h2>" +
      (sub ? "<p>" + esc(sub) + "</p>" : "") +
    "</div>";
  }

  function pageHero(title, sub) {
    return '<section class="page-hero">' +
      '<div class="container">' +
        '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="' + link("index.html") + '">Home</a><span>/</span><span>' + esc(title) + "</span></nav>" +
        "<h1>" + esc(title) + "</h1>" +
        "<p>" + esc(sub) + "</p>" +
      "</div>" +
    "</section>";
  }

  function serviceCard(s, detailed) {
    return '<article class="card service-card">' +
      '<div class="icon-tile">' + icon(s.icon) + "</div>" +
      "<h3>" + esc(s.name) + "</h3>" +
      "<p>" + esc(s.desc) + "</p>" +
      (detailed
        ? '<div class="service-meta">' +
            "<span>" + icon("clock") + esc(s.duration) + "</span>" +
            "<span><small>" + (/^\D/.test(s.price) ? "" : "From ") + "</small><strong>" + esc(s.price) + "</strong></span>" +
          "</div>" +
          '<a class="btn btn-outline btn-block" href="' + link("book.html", "service=" + encodeURIComponent(s.name)) + '">Book this service</a>'
        : '<a class="text-link" href="' + link("book.html", "service=" + encodeURIComponent(s.name)) + '">Book now ' + icon("arrow-right") + "</a>") +
    "</article>";
  }

  function stars(n) {
    var out = "";
    for (var i = 0; i < 5; i++) out += icon("star", i < n ? "filled" : "");
    return '<div class="stars" aria-label="' + n + ' out of 5 stars">' + out + "</div>";
  }

  function testimonialsSection(c) {
    return '<section class="section section-soft">' +
      '<div class="container">' +
        sectionHead("Patient stories", "Trusted by families across the city", "Real experiences shared by our patients.", true) +
        '<div class="grid grid-3">' +
          c.testimonials.map(function (t) {
            return '<figure class="card testimonial">' +
              stars(t.rating) +
              "<blockquote>“" + esc(t.text) + "”</blockquote>" +
              "<figcaption>" +
                '<span class="avatar avatar-sm">' + icon("user") + "</span>" +
                "<span><strong>" + esc(t.name) + "</strong><small>" + esc(t.location) + " · " + esc(t.treatment) + "</small></span>" +
              "</figcaption>" +
            "</figure>";
          }).join("") +
        "</div>" +
      "</div>" +
    "</section>";
  }

  function faqSection(c) {
    return '<section class="section">' +
      '<div class="container faq-layout">' +
        "<div>" +
          sectionHead("FAQs", "Questions patients often ask", "Can't find what you're looking for? Our team is happy to help.") +
          '<a class="btn btn-outline" href="' + link("contact.html") + '">Ask a question</a>' +
        "</div>" +
        '<div class="faq-list">' +
          c.faqs.map(function (f, i) {
            return '<details class="faq"' + (i === 0 ? " open" : "") + ">" +
              "<summary>" + esc(f.q) + icon("chevron-down") + "</summary>" +
              "<p>" + esc(f.a) + "</p>" +
            "</details>";
          }).join("") +
        "</div>" +
      "</div>" +
    "</section>";
  }

  function ctaBand(c) {
    return '<section class="section section-tight">' +
      '<div class="container">' +
        '<div class="cta-band">' +
          "<div>" +
            "<h2>Ready to take the first step?</h2>" +
            "<p>Book a consultation with our specialists. Same-week appointments available.</p>" +
          "</div>" +
          '<div class="cta-actions">' +
            '<a class="btn btn-light" href="' + link("book.html") + '">' + icon("calendar") + "Book Appointment</a>" +
            '<a class="btn btn-ghost-light" href="' + telHref(c.contact.phone) + '">' + icon("phone") + esc(c.contact.phone) + "</a>" +
          "</div>" +
        "</div>" +
      "</div>" +
    "</section>";
  }

  /* ---------- Pages ---------- */
  function renderHome() {
    var c = clinic();
    var lead = c.doctors[0];
    return (
      '<section class="hero">' +
        '<div class="container hero-grid">' +
          '<div class="hero-copy">' +
            '<span class="pill">' + icon(c.logoIcon) + esc(c.hero.eyebrow) + "</span>" +
            "<h1>" + esc(c.hero.headline) + "</h1>" +
            '<p class="lead">' + esc(c.hero.subheadline) + "</p>" +
            '<div class="hero-actions">' +
              '<a class="btn btn-primary btn-lg" href="' + link("book.html") + '">' + icon("calendar") + "Book Appointment</a>" +
              '<a class="btn btn-outline btn-lg" href="' + link("services.html") + '">Explore services</a>' +
            "</div>" +
            '<dl class="hero-stats">' +
              c.hero.stats.map(function (s) { return "<div><dt>" + esc(s.value) + "</dt><dd>" + esc(s.label) + "</dd></div>"; }).join("") +
            "</dl>" +
          "</div>" +
          '<div class="hero-visual" aria-hidden="true">' +
            '<div class="hero-art">' +
              '<div class="hero-art-ring"></div>' +
              '<div class="hero-art-icon">' + icon(c.logoIcon) + "</div>" +
              '<div class="hero-art-dots"></div>' +
            "</div>" +
            '<div class="float-card float-top">' +
              '<span class="float-icon">' + icon("calendar") + "</span>" +
              "<span><small>Next available</small><strong>Today, 5:30 PM</strong></span>" +
            "</div>" +
            '<div class="float-card float-bottom">' +
              '<span class="avatar avatar-sm">' + icon("user") + "</span>" +
              "<span><strong>" + esc(lead.name) + "</strong><small>" + esc(lead.experience) + " experience</small></span>" +
            "</div>" +
          "</div>" +
        "</div>" +
      "</section>" +

      '<section class="section">' +
        '<div class="container">' +
          '<div class="section-head-row">' +
            sectionHead("Our services", "Specialised care, all under one roof", "Comprehensive " + c.label.toLowerCase() + " treatments delivered by experienced specialists.") +
            '<a class="btn btn-outline" href="' + link("services.html") + '">View all services ' + icon("arrow-right") + "</a>" +
          "</div>" +
          '<div class="grid grid-3">' + c.services.slice(0, 6).map(function (s) { return serviceCard(s, false); }).join("") + "</div>" +
        "</div>" +
      "</section>" +

      '<section class="section section-soft">' +
        '<div class="container why-layout">' +
          '<div class="why-intro">' +
            sectionHead("Why choose us", "Care you can trust, from people who listen", "At our clinic, every treatment plan begins with understanding you. Here is what sets us apart.") +
            '<ul class="check-list">' +
              "<li>" + icon("check") + "Personalised treatment plans</li>" +
              "<li>" + icon("check") + "Clear, upfront pricing</li>" +
              "<li>" + icon("check") + "Follow-ups on WhatsApp</li>" +
            "</ul>" +
          "</div>" +
          '<div class="grid grid-2">' +
            c.why.map(function (w) {
              return '<div class="card why-card"><div class="icon-tile">' + icon(w.icon) + "</div><h3>" + esc(w.title) + "</h3><p>" + esc(w.desc) + "</p></div>";
            }).join("") +
          "</div>" +
        "</div>" +
      "</section>" +

      testimonialsSection(c) +
      faqSection(c) +
      ctaBand(c)
    );
  }

  function renderServices() {
    var c = clinic();
    var steps = [
      { icon: "message-circle", title: "Consultation", desc: "Meet a specialist to discuss your concerns and history." },
      { icon: "search", title: "Diagnosis", desc: "Detailed assessment and tests to find the root cause." },
      { icon: "activity", title: "Treatment", desc: "A personalised plan with transparent costs and timelines." },
      { icon: "heart", title: "Follow-up", desc: "Regular check-ins to track progress and adjust care." }
    ];
    return (
      pageHero("Our Services", "Explore the full range of " + c.label.toLowerCase() + " treatments we offer. Prices shown are starting estimates; your final plan is shared after consultation.") +
      '<section class="section">' +
        '<div class="container">' +
          '<div class="grid grid-4 services-grid">' + c.services.map(function (s) { return serviceCard(s, true); }).join("") + "</div>" +
        "</div>" +
      "</section>" +
      '<section class="section section-soft">' +
        '<div class="container">' +
          sectionHead("How it works", "Your care journey in four simple steps", null, true) +
          '<ol class="steps">' +
            steps.map(function (s, i) {
              return '<li class="step"><span class="step-num">' + (i + 1) + '</span><div class="icon-tile">' + icon(s.icon) + "</div><h3>" + s.title + "</h3><p>" + s.desc + "</p></li>";
            }).join("") +
          "</ol>" +
        "</div>" +
      "</section>" +
      ctaBand(c)
    );
  }

  function renderDoctors() {
    var c = clinic();
    return (
      pageHero("Our Doctors", "Meet the experienced, qualified specialists who will look after you.") +
      '<section class="section">' +
        '<div class="container">' +
          '<div class="grid grid-2 doctors-grid">' +
            c.doctors.map(function (d) {
              return '<article class="card doctor-card">' +
                '<div class="doctor-photo"><span class="avatar avatar-lg">' + icon("user") + "</span></div>" +
                '<div class="doctor-body">' +
                  "<h3>" + esc(d.name) + "</h3>" +
                  '<p class="doctor-role">' + esc(d.role) + "</p>" +
                  '<p class="doctor-qual">' + esc(d.qualification) + "</p>" +
                  '<ul class="doctor-meta">' +
                    "<li>" + icon("briefcase") + esc(d.experience) + " experience</li>" +
                    "<li>" + icon("globe") + esc(d.languages) + "</li>" +
                  "</ul>" +
                  "<p>" + esc(d.bio) + "</p>" +
                  '<a class="btn btn-outline btn-sm" href="' + link("book.html") + '">' + icon("calendar") + "Book consultation</a>" +
                "</div>" +
              "</article>";
            }).join("") +
          "</div>" +
        "</div>" +
      "</section>" +
      testimonialsSection(c) +
      ctaBand(c)
    );
  }

  var TIME_SLOTS = ["10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM"];

  function isoDate(d) {
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (day < 10 ? "0" : "") + day;
  }

  function prettyDate(iso) {
    var p = iso.split("-");
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  }

  function infoAside(c) {
    return '<aside class="card info-card">' +
      "<h3>Visit us</h3>" +
      '<ul class="info-list">' +
        "<li>" + icon("map-pin") + "<span>" + c.contact.address.map(esc).join("<br>") + "<small>" + esc(c.contact.landmark) + "</small></span></li>" +
        "<li>" + icon("phone") + '<span><a href="' + telHref(c.contact.phone) + '">' + esc(c.contact.phone) + "</a><small>Call or WhatsApp</small></span></li>" +
        "<li>" + icon("mail") + '<span><a href="mailto:' + esc(c.contact.email) + '">' + esc(c.contact.email) + "</a></span></li>" +
      "</ul>" +
      "<h4>Clinic hours</h4>" +
      '<ul class="hours">' + c.contact.timings.map(function (t) { return "<li><span>" + esc(t.days) + "</span><strong>" + esc(t.hours) + "</strong></li>"; }).join("") + "</ul>" +
    "</aside>";
  }

  function renderBook() {
    var c = clinic();
    var body;
    if (state.booking) {
      var b = state.booking;
      body = '<div class="card thank-you" role="status" id="booking-thanks">' +
        '<div class="thank-icon">' + icon("check-circle") + "</div>" +
        "<h2>Thank you, " + esc(b.name.split(" ")[0]) + "!</h2>" +
        "<p>Your appointment request has been received. Our team will call you on <strong>" + esc(b.phone) + "</strong> within 30 minutes to confirm.</p>" +
        '<dl class="summary">' +
          "<div><dt>Reference</dt><dd>" + esc(b.ref) + "</dd></div>" +
          "<div><dt>Service</dt><dd>" + esc(b.service) + "</dd></div>" +
          "<div><dt>Date</dt><dd>" + esc(prettyDate(b.date)) + "</dd></div>" +
          "<div><dt>Time</dt><dd>" + esc(b.time) + "</dd></div>" +
        "</dl>" +
        '<p class="muted">A confirmation has been sent to ' + esc(b.email) + ".</p>" +
        '<div class="thank-actions"><button type="button" class="btn btn-primary" id="book-again">Book another appointment</button>' +
        '<a class="btn btn-outline" href="' + link("index.html") + '">Back to home</a></div>' +
      "</div>";
    } else {
      body = '<form class="card form" id="booking-form" novalidate>' +
        "<h2>Request an appointment</h2>" +
        '<p class="muted">Fill in your details and we will confirm your slot by phone.</p>' +
        '<div class="form-grid">' +
          field("name", "Full name", '<input id="name" name="name" type="text" autocomplete="name" placeholder="e.g. Priya Sharma" required>') +
          field("phone", "Mobile number", '<input id="phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="98765 43210" required>') +
          field("email", "Email address", '<input id="email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required>') +
          field("service", "Service", '<select id="service" name="service" required><option value="">Select a service</option>' +
            c.services.map(function (s) { return '<option value="' + esc(s.name) + '">' + esc(s.name) + "</option>"; }).join("") +
            '<option value="General consultation">General consultation</option></select>') +
          field("date", "Preferred date", '<input id="date" name="date" type="date" min="' + isoDate(new Date()) + '" required>') +
          field("time", "Preferred time", '<select id="time" name="time" required><option value="">Select a time</option>' +
            TIME_SLOTS.map(function (t) { return "<option>" + t + "</option>"; }).join("") + "</select>") +
          field("notes", "Anything we should know? <span class=\"optional\">(optional)</span>", '<textarea id="notes" name="notes" rows="3" placeholder="Symptoms, previous treatments, or questions"></textarea>', true) +
        "</div>" +
        '<button class="btn btn-primary btn-lg btn-block" type="submit">' + icon("calendar") + "Confirm appointment request</button>" +
        '<p class="form-note">' + icon("lock") + "Your details are kept confidential and used only to schedule your visit.</p>" +
      "</form>";
    }
    return pageHero("Book an Appointment", "Choose a service and a convenient time. We will call you to confirm.") +
      '<section class="section"><div class="container form-layout">' + body + infoAside(c) + "</div></section>";
  }

  function field(id, label, control, full) {
    return '<div class="field' + (full ? " full" : "") + '">' +
      '<label for="' + id + '">' + label + "</label>" + control +
      '<span class="error" id="' + id + '-error" aria-live="polite"></span>' +
    "</div>";
  }

  function renderContact() {
    var c = clinic();
    var mapQuery = encodeURIComponent(c.contact.address.join(", "));
    var form = state.contactSent
      ? '<div class="card thank-you" role="status" id="contact-thanks">' +
          '<div class="thank-icon">' + icon("check-circle") + "</div>" +
          "<h2>Message sent</h2>" +
          "<p>Thanks for reaching out. We usually reply within a few working hours.</p>" +
          '<div class="thank-actions"><button type="button" class="btn btn-outline" id="contact-again">Send another message</button></div>' +
        "</div>"
      : '<form class="card form" id="contact-form" novalidate>' +
          "<h2>Send us a message</h2>" +
          '<p class="muted">Questions about treatments, costs or insurance? We are here to help.</p>' +
          '<div class="form-grid">' +
            field("c-name", "Full name", '<input id="c-name" name="name" type="text" autocomplete="name" required>') +
            field("c-phone", "Mobile number", '<input id="c-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required>') +
            field("c-email", "Email address", '<input id="c-email" name="email" type="email" autocomplete="email" required>', true) +
            field("c-message", "Message", '<textarea id="c-message" name="message" rows="4" required></textarea>', true) +
          "</div>" +
          '<button class="btn btn-primary btn-block" type="submit">' + icon("mail") + "Send message</button>" +
        "</form>";

    return pageHero("Contact Us", "We'd love to hear from you. Visit, call or send us a message.") +
      '<section class="section">' +
        '<div class="container">' +
          '<div class="grid grid-4 contact-cards">' +
            contactCard("map-pin", "Address", c.contact.address.map(esc).join("<br>")) +
            contactCard("phone", "Phone", '<a href="' + telHref(c.contact.phone) + '">' + esc(c.contact.phone) + '</a><br><a href="' + waHref(c.contact.whatsapp) + '" target="_blank" rel="noopener">WhatsApp us</a>') +
            contactCard("mail", "Email", '<a href="mailto:' + esc(c.contact.email) + '">' + esc(c.contact.email) + "</a>") +
            contactCard("clock", "Timings", c.contact.timings.map(function (t) { return esc(t.days) + ": " + esc(t.hours); }).join("<br>")) +
          "</div>" +
          '<div class="contact-layout">' +
            '<div class="map-placeholder" role="img" aria-label="Map showing clinic location">' +
              '<div class="map-roads"></div>' +
              '<div class="map-pin">' + icon("map-pin") + "</div>" +
              '<div class="map-label"><strong>' + esc(c.contact.address[1]) + "</strong><span>" + esc(c.contact.landmark) + "</span>" +
                '<a class="btn btn-primary btn-sm" href="https://www.google.com/maps/search/?api=1&query=' + mapQuery + '" target="_blank" rel="noopener">Get directions</a></div>' +
            "</div>" +
            form +
          "</div>" +
        "</div>" +
      "</section>";
  }

  function contactCard(ic, title, html) {
    return '<div class="card contact-card"><div class="icon-tile">' + icon(ic) + "</div><h3>" + title + "</h3><p>" + html + "</p></div>";
  }

  var RENDERERS = { home: renderHome, services: renderServices, doctors: renderDoctors, book: renderBook, contact: renderContact };

  /* ---------- Forms ---------- */
  function setError(id, msg) {
    var el = document.getElementById(id);
    var err = document.getElementById(id + "-error");
    if (!el) return;
    el.classList.toggle("invalid", !!msg);
    el.setAttribute("aria-invalid", msg ? "true" : "false");
    if (err) err.textContent = msg || "";
  }

  var PHONE_RE = /^(?:\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/;
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function validate(rules) {
    var firstBad = null;
    rules.forEach(function (r) {
      var el = document.getElementById(r.id);
      var v = el.value.trim();
      var msg = "";
      if (!v) msg = r.required;
      else if (r.test && !r.test(v)) msg = r.invalid;
      setError(r.id, msg);
      if (msg && !firstBad) firstBad = el;
    });
    if (firstBad) firstBad.focus();
    return !firstBad;
  }

  /* ---------- Webhook ---------- */
  // Fire-and-forget: the thank-you message shows even if the request fails.
  function sendToWebhook(formType, fields) {
    var c = clinic();
    var parts = (fields.name || "").split(/\s+/);
    var payload = {
      form: formType,
      first_name: parts[0] || "",
      last_name: parts.slice(1).join(" "),
      specialty: c.label,
      clinic: c.name,
      page_url: window.location.href,
      submitted_at: new Date().toISOString()
    };
    Object.keys(fields).forEach(function (k) { payload[k] = fields[k]; });
    if (!window.fetch) return;
    fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true
    }).catch(function (err) { console.warn("Webhook request failed", err); });
  }

  function bindBooking() {
    var form = document.getElementById("booking-form");
    if (form) {
      var pre = param("service");
      var sel = document.getElementById("service");
      if (pre && Array.prototype.some.call(sel.options, function (o) { return o.value === pre; })) sel.value = pre;

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var today = isoDate(new Date());
        var ok = validate([
          { id: "name", required: "Please enter your name.", test: function (v) { return v.length >= 2; }, invalid: "Please enter your full name." },
          { id: "phone", required: "Please enter your mobile number.", test: function (v) { return PHONE_RE.test(v); }, invalid: "Enter a valid 10-digit Indian mobile number." },
          { id: "email", required: "Please enter your email.", test: function (v) { return EMAIL_RE.test(v); }, invalid: "Enter a valid email address." },
          { id: "service", required: "Please choose a service." },
          { id: "date", required: "Please pick a date.", test: function (v) { return v >= today; }, invalid: "Please choose today or a future date." },
          { id: "time", required: "Please pick a time." }
        ]);
        if (!ok) return;
        state.booking = {
          name: form.name.value.trim(),
          phone: form.phone.value.trim(),
          email: form.email.value.trim(),
          service: form.service.value,
          date: form.date.value,
          time: form.time.value,
          notes: form.notes.value.trim(),
          ref: state.key.slice(0, 3).toUpperCase() + "-" + Math.floor(100000 + Math.random() * 900000)
        };
        sendToWebhook("booking", state.booking);
        render();
        document.querySelector(".form-layout").scrollIntoView({ behavior: "instant", block: "start" });
      });
    }
    var again = document.getElementById("book-again");
    if (again) again.addEventListener("click", function () { state.booking = null; render(); });
  }

  function bindContact() {
    var form = document.getElementById("contact-form");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var ok = validate([
          { id: "c-name", required: "Please enter your name." },
          { id: "c-phone", required: "Please enter your mobile number.", test: function (v) { return PHONE_RE.test(v); }, invalid: "Enter a valid 10-digit Indian mobile number." },
          { id: "c-email", required: "Please enter your email.", test: function (v) { return EMAIL_RE.test(v); }, invalid: "Enter a valid email address." },
          { id: "c-message", required: "Please write a short message." }
        ]);
        if (!ok) return;
        sendToWebhook("contact", {
          name: form.name.value.trim(),
          phone: form.phone.value.trim(),
          email: form.email.value.trim(),
          message: form.message.value.trim()
        });
        state.contactSent = true;
        render();
      });
    }
    var again = document.getElementById("contact-again");
    if (again) again.addEventListener("click", function () { state.contactSent = false; render(); });
  }

  // Keep what the visitor has typed when the specialty is switched mid-form.
  function snapshotForm() {
    var form = document.querySelector("#page form");
    if (!form) return null;
    var values = {};
    Array.prototype.forEach.call(form.elements, function (el) { if (el.id) values[el.id] = el.value; });
    return values;
  }
  function restoreForm(values) {
    if (!values) return;
    Object.keys(values).forEach(function (id) {
      var el = document.getElementById(id);
      if (!el || !values[id]) return;
      if (el.tagName === "SELECT" && !Array.prototype.some.call(el.options, function (o) { return o.value === values[id]; })) return;
      el.value = values[id];
    });
  }

  /* ---------- Floating WhatsApp button ---------- */
  var WHATSAPP_SVG = '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16.04 3C8.86 3 3.02 8.83 3.02 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A13 13 0 0 0 16.04 29C23.2 29 29.04 23.17 29.04 16S23.2 3 16.04 3zm0 23.8c-1.98 0-3.92-.53-5.61-1.53l-.4-.24-3.96 1.04 1.06-3.86-.26-.4A10.76 10.76 0 0 1 5.24 16c0-5.95 4.85-10.79 10.8-10.79 5.94 0 10.78 4.84 10.78 10.79 0 5.95-4.84 10.8-10.78 10.8zm5.92-8.08c-.32-.16-1.92-.95-2.22-1.06-.3-.11-.51-.16-.73.16-.22.32-.84 1.06-1.03 1.27-.19.22-.38.24-.7.08-.32-.16-1.37-.5-2.6-1.6-.96-.86-1.61-1.92-1.8-2.24-.19-.32-.02-.5.14-.66.15-.14.32-.38.49-.57.16-.19.21-.32.32-.54.11-.22.05-.4-.03-.57-.08-.16-.73-1.75-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.22 0-.57.08-.86.4-.3.32-1.14 1.11-1.14 2.7 0 1.6 1.17 3.13 1.33 3.35.16.22 2.3 3.5 5.56 4.91.78.34 1.39.54 1.86.69.78.25 1.5.21 2.06.13.63-.09 1.92-.79 2.2-1.55.27-.76.27-1.41.19-1.55-.08-.13-.3-.21-.62-.37z"/></svg>';

  // Lives outside the re-rendered mount points; only its link changes with the specialty.
  function renderWhatsAppButton() {
    var btn = document.getElementById("whatsapp-fab");
    if (!btn) {
      btn = document.createElement("a");
      btn.id = "whatsapp-fab";
      btn.className = "whatsapp-fab";
      btn.target = "_blank";
      btn.rel = "noopener";
      btn.innerHTML = WHATSAPP_SVG;
      document.body.appendChild(btn);
    }
    btn.href = waMessageHref(WHATSAPP_NUMBER, clinic().whatsappMessage);
    btn.setAttribute("aria-label", "Chat on WhatsApp to book a " + clinic().label + " appointment");
    btn.title = "Chat with us on WhatsApp";
  }

  /* ---------- Render & events ---------- */
  function render(keepForm) {
    var saved = keepForm ? snapshotForm() : null;
    applyTheme();
    document.getElementById("site-header").innerHTML = renderHeader();
    document.getElementById("page").innerHTML = RENDERERS[currentPage]();
    document.getElementById("site-footer").innerHTML = renderFooter();
    renderWhatsAppButton();
    bindChrome();
    if (currentPage === "book") bindBooking();
    if (currentPage === "contact") bindContact();
    restoreForm(saved);
  }

  function bindChrome() {
    document.getElementById("specialty-select").addEventListener("change", function (e) {
      state.key = e.target.value;
      writeStored(state.key);
      try {
        // Service names differ per specialty, so any ?service= preselection is dropped.
        window.history.replaceState(null, "", window.location.pathname + "?specialty=" + encodeURIComponent(state.key));
      } catch (err) { /* some browsers block history changes on file:// */ }
      render(true);
    });

    var toggle = document.getElementById("nav-toggle");
    var nav = document.getElementById("main-nav");
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      toggle.innerHTML = icon(open ? "x" : "menu");
    });
  }

  writeStored(state.key);
  render();
})();
