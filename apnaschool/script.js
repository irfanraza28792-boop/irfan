/* ==========================================================
   GREENFIELD PUBLIC SCHOOL - SHARED JAVASCRIPT
   ========================================================== */

/* ---------- Mobile hamburger menu ---------- */
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.getElementById('nav-links');
if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
}

/* ---------- Highlight the current page in the navbar ---------- */
const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('#nav-links a').forEach(link => {
  if (link.getAttribute('href') === currentPage) link.classList.add('active');
});

/* ---------- Footer year ---------- */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------- Gallery lightbox ---------- */
const lightbox = document.getElementById('lightbox');
if (lightbox) {
  const lightboxImg = lightbox.querySelector('img');
  document.querySelectorAll('.gallery img').forEach(img => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.dataset.full || img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('open');
    });
  });
  const closeLightbox = () => lightbox.classList.remove('open');
  lightbox.addEventListener('click', e => { if (e.target !== lightboxImg) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
}

/* ---------- Form validation (works for any form with class "validate") ---------- */
document.querySelectorAll('form.validate').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    form.querySelectorAll('[data-required]').forEach(field => {
      const errorEl = field.parentElement.querySelector('.error');
      let msg = '';
      const value = field.value.trim();

      if (!value) {
        msg = 'This field is required.';
      } else if (field.type === 'tel' && !/^[6-9]\d{9}$/.test(value)) {
        msg = 'Enter a valid 10-digit mobile number.';
      } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        msg = 'Enter a valid email address.';
      }

      if (errorEl) errorEl.textContent = msg;
      if (msg) valid = false;
    });

    const success = form.querySelector('.form-success');
    if (valid) {
      /* TODO: connect to Formspree or Google Forms here so messages reach the school.
         For now we just show a success message. */
      if (success) success.style.display = 'block';
      form.reset();
    } else if (success) {
      success.style.display = 'none';
    }
  });
});

/* ---------- Mobile: tap a dropdown title to open its submenu ---------- */
document.querySelectorAll('.drop-toggle').forEach(toggle => {
  toggle.addEventListener('click', e => {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      toggle.parentElement.classList.toggle('open');
    }
  });
});

/* ---------- Banner slider (auto-plays every 5 seconds) ---------- */
const slides = document.querySelectorAll('.slide');
if (slides.length) {
  const dotsBox = document.querySelector('.dots');
  let current = 0;
  let timer;

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
    dot.addEventListener('click', () => { showSlide(i); restart(); });
    dotsBox.appendChild(dot);
  });
  const dots = dotsBox.querySelectorAll('button');

  function showSlide(n) {
    current = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === current));
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }
  function restart() { clearInterval(timer); timer = setInterval(() => showSlide(current + 1), 5000); }

  document.querySelector('.slider-btn.next').addEventListener('click', () => { showSlide(current + 1); restart(); });
  document.querySelector('.slider-btn.prev').addEventListener('click', () => { showSlide(current - 1); restart(); });
  showSlide(0);
  restart();
}

/* ---------- Animated number counters (start when scrolled into view) ---------- */
const counters = document.querySelectorAll('.count');
if (counters.length) {
  const runCounter = el => {
    const target = +el.dataset.target;
    const step = Math.max(1, Math.ceil(target / 60));
    let value = 0;
    const tick = setInterval(() => {
      value += step;
      if (value >= target) { value = target; clearInterval(tick); }
      el.textContent = value.toLocaleString('en-IN') + '+';
    }, 25);
  };
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { runCounter(entry.target); obs.unobserve(entry.target); }
    });
  }, { threshold: 0.4 });
  counters.forEach(c => observer.observe(c));
}

/* ---------- Gallery page: photo viewer with next / previous ---------- */
const photoGrid = document.querySelector('.photo-grid');
const viewer = document.getElementById('photo-lightbox');
if (photoGrid && viewer) {
  const photos = Array.from(photoGrid.querySelectorAll('figure'));
  const viewerImg = viewer.querySelector('img');
  const viewerCaption = viewer.querySelector('figcaption');
  let index = 0;
  let shown = photos;   /* the photos currently visible (changes when a filter is used) */

  function openPhoto(i) {
    index = (i + shown.length) % shown.length;
    const img = shown[index].querySelector('img');
    const caption = shown[index].querySelector('figcaption');
    viewerImg.src = img.src;
    viewerImg.alt = img.alt;
    viewerCaption.textContent = (caption ? caption.textContent : img.alt) + '  (' + (index + 1) + ' / ' + shown.length + ')';
    viewer.classList.add('open');
  }
  const closeViewer = () => viewer.classList.remove('open');

  photos.forEach(fig => fig.addEventListener('click', () => openPhoto(shown.indexOf(fig))));

  /* Filter buttons (All / Events / Campus / ...) */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const countEl = document.getElementById('photo-count');
  function updateCount() {
    if (countEl) countEl.textContent = 'Showing ' + shown.length + (shown.length === 1 ? ' photo' : ' photos');
  }
  filterBtns.forEach(btn => btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const category = btn.dataset.filter;
    shown = photos.filter(fig => category === 'all' || fig.dataset.category === category);
    photos.forEach(fig => fig.classList.toggle('hide', !shown.includes(fig)));
    updateCount();
  }));
  updateCount();

  /* Soft pop-in animation as photos scroll into view */
  photoGrid.classList.add('reveal');
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); obs.unobserve(entry.target); }
    });
  }, { threshold: 0.1 });
  photos.forEach((fig, i) => { fig.style.animationDelay = (i % 6) * 80 + 'ms'; revealObserver.observe(fig); });
  viewer.querySelector('.lb-next').addEventListener('click', e => { e.stopPropagation(); openPhoto(index + 1); });
  viewer.querySelector('.lb-prev').addEventListener('click', e => { e.stopPropagation(); openPhoto(index - 1); });
  viewer.querySelector('.lb-close').addEventListener('click', closeViewer);
  viewer.addEventListener('click', e => { if (e.target === viewer) closeViewer(); });
  document.addEventListener('keydown', e => {
    if (!viewer.classList.contains('open')) return;
    if (e.key === 'Escape') closeViewer();
    if (e.key === 'ArrowRight') openPhoto(index + 1);
    if (e.key === 'ArrowLeft') openPhoto(index - 1);
  });
}

/* ---------- Admissions page: validate, then send the enquiry to WhatsApp ----------
   The school's WhatsApp number is set in admissions.html on the <form> tag:
   data-whatsapp="919876543210"  (country code first, no + sign, no spaces) */
const admForm = document.getElementById('admission-form');
if (admForm) {
  const waNumber = (admForm.dataset.whatsapp || '').replace(/\D/g, '');
  const submitBtn = document.getElementById('adm-submit');
  const submitLabel = submitBtn.querySelector('.wa-label');
  const successBox = document.getElementById('adm-success');
  const fallbackLink = successBox.querySelector('.wa-fallback');
  const requiredFields = admForm.querySelectorAll('[data-required]');

  /* Show or clear the error under one field. Returns true when the field is OK. */
  function checkField(field) {
    const value = field.value.trim();
    let msg = '';
    if (!value) {
      msg = 'This field is required.';
    } else if (field.type === 'tel' && !/^[6-9]\d{9}$/.test(value)) {
      msg = 'Enter a valid 10-digit mobile number.';
    }
    const errorEl = field.parentElement.querySelector('.error');
    if (errorEl) errorEl.textContent = msg;
    field.classList.toggle('invalid', msg !== '');
    field.setAttribute('aria-invalid', msg !== '');
    return msg === '';
  }

  /* Phone box: keep digits only, max 10. A pasted "+91 98765 43210" or "098765 43210" is trimmed to 10 digits. */
  const phoneField = document.getElementById('phone');
  if (phoneField) phoneField.addEventListener('input', () => {
    let digits = phoneField.value.replace(/\D/g, '');
    if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
    else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
    phoneField.value = digits.slice(0, 10);
  });

  /* Clear a field's error as soon as the parent starts fixing it */
  requiredFields.forEach(field => {
    field.addEventListener('input', () => { if (field.classList.contains('invalid')) checkField(field); });
    field.addEventListener('change', () => { if (field.classList.contains('invalid')) checkField(field); });
  });

  admForm.addEventListener('submit', e => {
    e.preventDefault();

    /* Spam bots fill the hidden trap field; real visitors never see it */
    if (admForm.elements['_honey'] && admForm.elements['_honey'].value) return;

    /* 1. Check every required field and jump to the first mistake */
    let firstBad = null;
    requiredFields.forEach(field => { if (!checkField(field) && !firstBad) firstBad = field; });
    if (firstBad) {
      successBox.style.display = 'none';
      admForm.classList.remove('shake');
      void admForm.offsetWidth;            /* restart the shake animation */
      admForm.classList.add('shake');
      firstBad.focus();
      return;
    }

    /* 2. Build the WhatsApp message from the form */
    const val = id => document.getElementById(id).value.trim();
    const lines = [
      '*New Admission Enquiry* 🎓',
      '',
      '*Parent:* ' + val('parent'),
      '*Student:* ' + val('student'),
      '*Mobile:* +91 ' + val('phone'),
      '*Class:* ' + val('class')
    ];
    if (val('message')) lines.push('*Message:* ' + val('message'));
    lines.push('', '_Sent from the school website_');
    const url = 'https://wa.me/' + waNumber + '?text=' + encodeURIComponent(lines.join('\n'));

    /* 3. Open WhatsApp and show the confirmation (with a backup link) */
    window.open(url, '_blank', 'noopener');
    fallbackLink.href = url;
    successBox.style.display = 'block';

    /* 4. Also email a copy to the school. Uses the free FormSubmit service and the
          address in data-email on the <form> tag. If it fails, WhatsApp still works. */
    const emailTo = (admForm.dataset.email || '').trim();
    const emailStatus = successBox.querySelector('.adm-email-status');
    if (emailStatus) emailStatus.textContent = '';
    if (emailTo && emailStatus) {
      emailStatus.textContent = '📧 Sending a copy by email…';
      fetch('https://formsubmit.co/ajax/' + emailTo, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          _subject: 'New admission enquiry: ' + val('student') + ' (' + val('class') + ')',
          _template: 'table',
          'Parent name': val('parent'),
          'Student name': val('student'),
          'Mobile': '+91 ' + val('phone'),
          'Class applying for': val('class'),
          'Message': val('message') || '-'
        })
      })
        .then(res => res.json())
        .then(data => {
          const ok = data && (data.success === true || data.success === 'true');
          emailStatus.textContent = ok
            ? '📧 A copy was also emailed to the school.'
            : '📧 The email copy could not be sent, but your WhatsApp message is ready.';
        })
        .catch(() => {
          emailStatus.textContent = '📧 The email copy could not be sent, but your WhatsApp message is ready.';
        });
    }

    /* Stop accidental double-clicks for a few seconds */
    submitBtn.disabled = true;
    submitLabel.textContent = 'Opening WhatsApp…';
    setTimeout(() => {
      submitBtn.disabled = false;
      submitLabel.textContent = 'Send Enquiry on WhatsApp';
    }, 3000);
  });
}

/* ---------- Home page: Quick Links carousel (arrows, dots, auto-slide) ---------- */
const qlTrack = document.getElementById('ql-track');
if (qlTrack) {
  const dotsBox = document.getElementById('ql-dots');
  const prev = document.querySelector('.ql-prev');
  const next = document.querySelector('.ql-next');
  const stepSize = () => { const it = qlTrack.querySelector('.ql-item'); return it.offsetWidth + parseFloat(getComputedStyle(qlTrack).columnGap || 24); };
  const pages = () => Math.max(1, Math.ceil((qlTrack.scrollWidth - 4) / qlTrack.clientWidth));
  const maxScroll = () => qlTrack.scrollWidth - qlTrack.clientWidth;

  function buildDots() {
    dotsBox.innerHTML = '';
    const n = pages();
    dotsBox.style.display = n > 1 ? 'flex' : 'none';
    for (let i = 0; i < n; i++) {
      const b = document.createElement('button');
      b.setAttribute('aria-label', 'Go to page ' + (i + 1));
      b.addEventListener('click', () => { qlTrack.scrollTo({ left: i * qlTrack.clientWidth, behavior: 'smooth' }); restartQl(); });
      dotsBox.appendChild(b);
    }
    markDot();
  }
  function markDot() {
    const n = pages();
    const i = maxScroll() <= 0 ? 0 : Math.round(qlTrack.scrollLeft / maxScroll() * (n - 1));
    [...dotsBox.children].forEach((d, k) => d.classList.toggle('active', k === i));
  }
  function slide(dir) {
    if (dir > 0 && qlTrack.scrollLeft >= maxScroll() - 4) qlTrack.scrollTo({ left: 0, behavior: 'smooth' });
    else if (dir < 0 && qlTrack.scrollLeft <= 4) qlTrack.scrollTo({ left: maxScroll(), behavior: 'smooth' });
    else qlTrack.scrollBy({ left: dir * stepSize() * 2, behavior: 'smooth' });
  }
  let qlTimer;
  const startQl = () => { qlTimer = setInterval(() => slide(1), 3500); };
  const restartQl = () => { clearInterval(qlTimer); startQl(); };

  prev.addEventListener('click', () => { slide(-1); restartQl(); });
  next.addEventListener('click', () => { slide(1); restartQl(); });
  qlTrack.addEventListener('scroll', markDot, { passive: true });
  qlTrack.addEventListener('mouseenter', () => clearInterval(qlTimer));
  qlTrack.addEventListener('mouseleave', restartQl);
  qlTrack.addEventListener('touchstart', () => clearInterval(qlTimer), { passive: true });
  window.addEventListener('resize', buildDots);
  buildDots();
  startQl();
}

/* ---------- Academics page: filter buttons for Co-Curricular Activities ---------- */
const actChips = document.querySelectorAll('.act-chip');
if (actChips.length) {
  const actCards = document.querySelectorAll('.act-card');
  actChips.forEach(chip => chip.addEventListener('click', () => {
    actChips.forEach(c => c.classList.toggle('active', c === chip));
    const f = chip.dataset.f;
    actCards.forEach(card => {
      const show = f === 'all' || card.dataset.cat === f;
      card.classList.toggle('hide', !show);
      card.classList.remove('pop');
      if (show) { void card.offsetWidth; card.classList.add('pop'); }
    });
  }));
}

/* ---------- Admissions page: highlight the left menu link of the part you are reading ---------- */
const admMenu = document.getElementById('adm-menu');
if (admMenu && 'IntersectionObserver' in window) {
  const links = [...admMenu.querySelectorAll('a')];
  const secs = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  secs.forEach(s => spy.observe(s));
}

/* ---------- Contact page: validate, then send the message to WhatsApp (+ email copy) ---------- */
const ctForm = document.getElementById('contact-form');
if (ctForm) {
  const ctWa = (ctForm.dataset.whatsapp || '').replace(/\D/g, '');
  const ctSuccess = document.getElementById('ct-success');
  const ctFallback = ctSuccess.querySelector('.wa-fallback');
  const ctRequired = ctForm.querySelectorAll('[data-required]');
  const ctEmailField = document.getElementById('cemail');
  const ctPhone = document.getElementById('cphone');

  function ctCheck(field) {
    const v = field.value.trim();
    let msg = '';
    if (field.hasAttribute('data-required') && !v) msg = 'This field is required.';
    else if (field.type === 'tel' && !/^[6-9]\d{9}$/.test(v)) msg = 'Enter a valid 10-digit mobile number.';
    else if (field.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) msg = 'Enter a valid email address.';
    const err = field.parentElement.querySelector('.error');
    if (err) err.textContent = msg;
    field.classList.toggle('invalid', msg !== '');
    return msg === '';
  }

  /* phone box: digits only, a pasted +91 or leading 0 is removed */
  ctPhone.addEventListener('input', () => {
    let d = ctPhone.value.replace(/\D/g, '');
    if (d.length === 12 && d.startsWith('91')) d = d.slice(2);
    else if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
    ctPhone.value = d.slice(0, 10);
  });
  [...ctRequired, ctEmailField].forEach(f => {
    f.addEventListener('input', () => { if (f.classList.contains('invalid')) ctCheck(f); });
    f.addEventListener('change', () => { if (f.classList.contains('invalid')) ctCheck(f); });
  });

  ctForm.addEventListener('submit', e => {
    e.preventDefault();
    if (ctForm.elements['_honey'] && ctForm.elements['_honey'].value) return;   /* spam trap */

    let firstBad = null;
    [...ctRequired, ctEmailField].forEach(f => { if (!ctCheck(f) && !firstBad) firstBad = f; });
    if (firstBad) {
      ctSuccess.style.display = 'none';
      ctForm.classList.remove('shake'); void ctForm.offsetWidth; ctForm.classList.add('shake');
      firstBad.focus();
      return;
    }

    const val = id => document.getElementById(id).value.trim();
    const lines = ['*New Website Message* ✉️', '', '*Name:* ' + val('cname'), '*Mobile:* +91 ' + val('cphone')];
    if (val('cemail')) lines.push('*Email:* ' + val('cemail'));
    lines.push('*Subject:* ' + val('csubject'), '*Message:* ' + val('cmessage'), '', '_Sent from the school website_');
    const url = 'https://wa.me/' + ctWa + '?text=' + encodeURIComponent(lines.join('\n'));
    window.open(url, '_blank', 'noopener');
    ctFallback.href = url;
    ctSuccess.style.display = 'block';

    /* email copy through the free FormSubmit service; if it fails, WhatsApp still works */
    const to = (ctForm.dataset.email || '').trim();
    const status = ctSuccess.querySelector('.adm-email-status');
    if (status) status.textContent = '';
    if (to && status) {
      status.textContent = '📧 Sending a copy by email…';
      fetch('https://formsubmit.co/ajax/' + to, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          _subject: 'New website message: ' + val('csubject'),
          _template: 'table',
          'Name': val('cname'), 'Mobile': '+91 ' + val('cphone'),
          'Email': val('cemail') || '-', 'Subject': val('csubject'), 'Message': val('cmessage')
        })
      })
        .then(r => r.json())
        .then(d => {
          const ok = d && (d.success === true || d.success === 'true');
          status.textContent = ok ? '📧 A copy was also emailed to the school.' : '📧 The email copy could not be sent, but your WhatsApp message is ready.';
        })
        .catch(() => { status.textContent = '📧 The email copy could not be sent, but your WhatsApp message is ready.'; });
    }
  });
}
