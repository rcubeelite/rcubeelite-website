/* ==========================================================
   RCube Elite — Main Script
   - Builds the shared header + footer (edit links in ONE place)
   - Inline SVG icons: <i data-icon="shield"></i>
   - Mobile menu, tabs, FAQ accordion, scroll reveal, contact form
   ========================================================== */
(function () {
  'use strict';

  /* ---------- Business details (edit here) ---------- */
  var SITE = {
    name: 'RCube Elite',
    phone: '+91 93285 10981',
    phoneRaw: '+919328510981',
    whatsapp: '919328510981',
    email: 'rcubeelite@gmail.com',
    instagram: 'https://www.instagram.com/rcubeelitee/',
    facebook: 'https://www.facebook.com/profile.php?id=61597167714317',
    threads: 'https://www.threads.com/@rcubeelitee',
    linkedin: 'https://www.linkedin.com/company/rcube-elite/'
  };

  /* ---------- Icon library (stroke icons, 24x24) ---------- */
  var ICONS = {
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/><path d="M9 12l2 2 4-4"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
    trending: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><circle cx="17.5" cy="9" r="2.5"/><path d="M17 14c2.8 0 4.5 1.8 4.5 4.5"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.5 12h11L21 7H6"/>',
    store: '<path d="M3 9l1.5-5h15L21 9"/><path d="M3 9c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3"/><path d="M5 12v8h14v-8"/>',
    box: '<path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="M3 7v10l9 4 9-4V7"/><path d="M12 11v10"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    video: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l6 3.5-6 3.5z"/>',
    youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
    megaphone: '<path d="M3 11v3a1 1 0 001 1h2l8 4V6L6 10H4a1 1 0 00-1 1z"/><path d="M18 9a4 4 0 010 6"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="M21 16l-5-5-9 9"/>',
    layout: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    rocket: '<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2"/><path d="M12 15l-3-3c1-4 5-8 11-8 0 6-4 10-8 11z"/><circle cx="15" cy="9" r="1.2"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    dollar: '<circle cx="12" cy="12" r="9"/><path d="M14.5 9a2.5 2 0 00-2.5-1.5c-1.5 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1 2-2.5 2A2.5 2 0 019.5 15M12 6v1.5M12 16.5V18"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8L3 12z"/><circle cx="7.5" cy="8.5" r="1.2"/>',
    file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h6"/>',
    zap: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    heart: '<path d="M12 20s-8-5-8-11a4.5 4.5 0 018-2.5A4.5 4.5 0 0120 9c0 6-8 11-8 11z"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    message: '<path d="M4 5h16v11H9l-5 4V5z"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 21l5-3 5 3-1.5-7"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2M3 13h18"/>',
    monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 21h8M12 16v5"/>',
    smartphone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
    repeat: '<path d="M4 12V9a3 3 0 013-3h12l-3-3M20 12v3a3 3 0 01-3 3H5l3 3"/>',
    link: '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 00-5.7 0l-3 3A4 4 0 0011 18.7l1-1"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    chevron: '<path d="M6 9l6 6 6-6"/>',
    sparkles: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
    headset: '<path d="M4 14v-2a8 8 0 0116 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/><path d="M19 20c0 1.5-2 2-5 2"/>',
    code: '<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',
    pie: '<path d="M12 3v9h9a9 9 0 11-9-9z"/><path d="M15 3.5A9 9 0 0120.5 9H15z"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    camera: '<path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13" r="3.5"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/>',
    facebook: '<path d="M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5c0-.3.2-.5.5-.5z"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v6M8 7.5v.1M12 17v-6M12 13a3 3 0 016 0v4"/>',
    threads: '<path d="M17.5 9.5C17 6.5 15 5 12 5 8.5 5 6.5 7.5 6.5 12S8.5 19 12 19c3 0 5-1.5 5-4 0-2.3-2-3.5-5-3.5-2 0-3 .8-3 2s1 2 2.5 2c2 0 3-1.5 3-4"/>',
    whatsapp: '<path d="M4 20l1.3-4.2A8.5 8.5 0 118 18.7z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 .8c-1-.5-2-1.5-2.5-2.5l.8-1-1-2z"/>'
  };

  function icon(name) {
    var p = ICONS[name] || ICONS.check;
    return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>';
  }

  var LOGO = '<img class="brand-img" src="images/logo.png" alt="RCube Elite Digital Agency" width="150" height="112">';
  var LOGO_DARK = '<img class="brand-img" src="images/logo-white-text.png" alt="RCube Elite Digital Agency" width="150" height="112">';

  /* ---------- Navigation structure (edit here) ---------- */
  var NAV = [
    { label: 'Home', href: 'index.html' },
    { label: 'E-commerce Services', sub: [
      { label: 'Amazon Brand Registry', href: 'brand-registry.html' },
      { label: 'E-commerce Start-up', href: 'ecommerce-startup.html' },
      { label: 'A+ Listing (Brand Content)', href: 'a-plus-content.html' },
      { label: 'Amazon Account Management', href: 'amazon-account-management.html' },
      { label: 'Virtual Assistance & E-commerce', href: 'virtual-assistant.html' }
    ]},
    { label: 'Digital Marketing', sub: [
      { label: 'Meta Ads & Google Ads', href: 'ads-management.html' },
      { label: 'SEO', href: 'seo.html' },
      { label: 'Social Media Marketing', href: 'social-media-marketing.html' },
      { label: 'AI Video Service', href: 'ai-video-service.html' },
      { label: 'AI Product Videos', href: 'ai-product-videos.html' },
      { label: 'YouTube Marketing', href: 'youtube-marketing.html' }
    ]},
    { label: 'Amazon PPC', href: 'amazon-ppc.html' },
    { label: 'Client Work', href: 'client-work.html' },
    { label: 'About Us', href: 'about.html' },
    { label: 'Contact', href: 'contact.html' }
  ];

  var current = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  if (current === '') current = 'index.html';

  function buildHeader() {
    var host = document.getElementById('site-header');
    if (!host) return;
    var items = NAV.map(function (n) {
      if (n.sub) {
        var active = n.sub.some(function (s) { return s.href === current; });
        var subs = n.sub.map(function (s) {
          return '<li><a href="' + s.href + '"' + (s.href === current ? ' class="active"' : '') + '>' + s.label + '</a></li>';
        }).join('');
        return '<li class="has-sub"><button class="sub-toggle' + (active ? ' active' : '') + '" aria-expanded="false">' + n.label + icon('chevron').replace('class="ico"', 'class="ico chev"') + '</button><ul class="sub">' + subs + '</ul></li>';
      }
      return '<li><a href="' + n.href + '"' + (n.href === current ? ' class="active"' : '') + '>' + n.label + '</a></li>';
    }).join('');

    host.innerHTML =
      '<header class="site-header"><div class="container nav">' +
      '<a class="brand" href="index.html" aria-label="RCube Elite home">' + LOGO + '</a>' +
      '<nav class="menu" id="menu" aria-label="Main"><ul>' + items + '</ul>' +
      '<a class="btn btn--primary mobile-cta" href="contact.html">Free Consultation</a></nav>' +
      '<a class="btn btn--primary nav-cta" href="contact.html">Free Consultation</a>' +
      '<button class="burger" id="burger" aria-label="Open menu" aria-expanded="false">' + icon('menu') + '</button>' +
      '</div></header>';

    var burger = document.getElementById('burger');
    var menu = document.getElementById('menu');
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', open);
      burger.innerHTML = icon(open ? 'close' : 'menu');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    menu.querySelectorAll('.has-sub > button').forEach(function (b) {
      b.addEventListener('click', function () {
        var li = b.parentElement;
        var open = li.classList.toggle('open');
        b.setAttribute('aria-expanded', open);
      });
    });
  }

  function buildFooter() {
    var host = document.getElementById('site-footer');
    if (!host) return;
    var year = new Date().getFullYear();
    host.innerHTML =
      '<footer class="site-footer"><div class="container">' +
      '<div class="footer-grid">' +
      '<div><a class="brand" href="index.html" aria-label="RCube Elite home">' + LOGO_DARK + '</a>' +
      '<p>A digital agency helping brands, startups and marketplace sellers launch, grow and scale online with e-commerce expertise and performance marketing.</p>' +
      '<div class="socials">' +
      '<a href="' + SITE.instagram + '" target="_blank" rel="noopener" aria-label="Instagram">' + icon('instagram') + '</a>' +
      '<a href="' + SITE.facebook + '" target="_blank" rel="noopener" aria-label="Facebook">' + icon('facebook') + '</a>' +
      '<a href="' + SITE.threads + '" target="_blank" rel="noopener" aria-label="Threads">' + icon('threads') + '</a>' +
      '<a href="' + SITE.linkedin + '" target="_blank" rel="noopener" aria-label="LinkedIn">' + icon('linkedin') + '</a>' +
      '</div></div>' +
      '<div><h4>E-commerce</h4><ul>' +
      '<li><a href="brand-registry.html">Amazon Brand Registry</a></li>' +
      '<li><a href="ecommerce-startup.html">E-commerce Start-up</a></li>' +
      '<li><a href="a-plus-content.html">A+ Listing</a></li>' +
      '<li><a href="amazon-account-management.html">Account Management</a></li>' +
      '<li><a href="virtual-assistant.html">Virtual Assistance</a></li>' +
      '<li><a href="amazon-ppc.html">Amazon PPC</a></li></ul></div>' +
      '<div><h4>Digital Marketing</h4><ul>' +
      '<li><a href="ads-management.html">Meta &amp; Google Ads</a></li>' +
      '<li><a href="seo.html">SEO</a></li>' +
      '<li><a href="social-media-marketing.html">Social Media</a></li>' +
      '<li><a href="ai-video-service.html">AI Video Service</a></li>' +
      '<li><a href="ai-product-videos.html">AI Product Videos</a></li>' +
      '<li><a href="youtube-marketing.html">YouTube Marketing</a></li></ul></div>' +
      '<div><h4>Contact</h4><ul class="footer-contact">' +
      '<li>' + icon('phone') + '<a href="tel:' + SITE.phoneRaw + '">' + SITE.phone + '</a></li>' +
      '<li>' + icon('mail') + '<a href="mailto:' + SITE.email + '">' + SITE.email + '</a></li>' +
      '<li>' + icon('globe') + '<span>Serving clients in India, the UK and worldwide</span></li></ul>' +
      '<ul style="margin-top:14px"><li><a href="client-work.html">Client Work</a></li><li><a href="about.html">About Us</a></li><li><a href="contact.html">Contact</a></li></ul></div>' +
      '</div>' +
      '<div class="footer-bottom"><span>© ' + year + ' RCube Elite. All rights reserved.</span><span>Built for brands that want to grow.</span></div>' +
      '</div></footer>' +
      '<a class="side-tab" href="contact.html">CONTACT US</a>' +
      '<a class="wa-float" href="https://wa.me/' + SITE.whatsapp + '?text=Hi%20RCube%20Elite%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services." target="_blank" rel="noopener" aria-label="Chat on WhatsApp">' + icon('whatsapp') + '</a>';
  }

  function renderIcons(root) {
    (root || document).querySelectorAll('i[data-icon]').forEach(function (el) {
      var wrap = document.createElement('span');
      wrap.innerHTML = icon(el.getAttribute('data-icon'));
      el.replaceWith(wrap.firstChild);
    });
  }

  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach(function (group) {
      var tabs = group.querySelectorAll('.tab');
      var panels = group.querySelectorAll('.tab-panel');
      tabs.forEach(function (t, i) {
        t.addEventListener('click', function () {
          tabs.forEach(function (x) { x.classList.remove('active'); });
          panels.forEach(function (x) { x.classList.remove('active'); });
          t.classList.add('active');
          panels[i].classList.add('active');
        });
      });
    });
  }

  function initFaq() {
    document.querySelectorAll('.faq-item').forEach(function (item) {
      var q = item.querySelector('.faq-q');
      var a = item.querySelector('.faq-a');
      q.addEventListener('click', function () {
        var open = item.classList.toggle('open');
        a.style.maxHeight = open ? a.scrollHeight + 'px' : '0';
        q.setAttribute('aria-expanded', open);
      });
    });
  }

  function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* Contact form: opens the visitor's email app, or WhatsApp.
     To receive submissions directly, replace this with a Formspree/Web3Forms endpoint (see README). */
  function initForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;
    function collect() {
      var d = new FormData(form);
      return 'Name: ' + d.get('name') + '\nEmail: ' + d.get('email') + '\nPhone: ' + d.get('phone') +
        '\nService: ' + d.get('service') + '\n\nMessage:\n' + d.get('message');
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var subject = 'Enquiry from website — ' + (form.service.value || 'General');
      location.href = 'mailto:' + SITE.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(collect());
    });
    var wa = document.getElementById('send-whatsapp');
    if (wa) wa.addEventListener('click', function () {
      if (!form.reportValidity()) return;
      window.open('https://wa.me/' + SITE.whatsapp + '?text=' + encodeURIComponent(collect()), '_blank', 'noopener');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    buildHeader();
    buildFooter();
    renderIcons();
    initTabs();
    initFaq();
    initReveal();
    initForm();
  });
})();
