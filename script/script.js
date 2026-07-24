// ============================================================
// 1. NAVIGASI MOBILE
// ============================================================
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => navLinks.classList.toggle('show'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('show')));

// ============================================================
// 2. PROGRESS BAR SCROLL HALAMAN
// ============================================================
const progressBar = document.getElementById('progressBar');
function updateProgressBar() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = pct + '%';
}

// ============================================================
// 3. HIGHLIGHT LINK AKTIF (NAV ATAS + DOT NAV) SESUAI SCROLL
// ============================================================
const sections = document.querySelectorAll('section[id], header[id]');
const links = document.querySelectorAll('.nav-links a');
const dotLinks = document.querySelectorAll('.dot-nav a');

function updateActiveSection() {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 140;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
  dotLinks.forEach(d => d.classList.toggle('active', d.dataset.dot === current));

  document.getElementById('backToTop').classList.toggle('show', window.scrollY > 500);
}

window.addEventListener('scroll', () => {
  updateProgressBar();
  updateActiveSection();
});
updateProgressBar();
updateActiveSection();

document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================================
// 4. REVEAL ON SCROLL
// ============================================================
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

// ============================================================
// 5. TYPEWRITER PERAN DI HERO
// Ubah daftar "roles" di bawah untuk mengganti kata yang berputar
// ============================================================
const roles = ['IT Support', 'Backend Developer', 'Web Developer'];
const twEl = document.getElementById('typewriterText');
let twRoleIndex = 0, twCharIndex = 0, twDeleting = false;

function typewriterTick() {
  const currentRole = roles[twRoleIndex];

  if (!twDeleting) {
    twCharIndex++;
    twEl.textContent = currentRole.slice(0, twCharIndex);
    if (twCharIndex === currentRole.length) {
      twDeleting = true;
      setTimeout(typewriterTick, 1400); // jeda sebelum menghapus
      return;
    }
  } else {
    twCharIndex--;
    twEl.textContent = currentRole.slice(0, twCharIndex);
    if (twCharIndex === 0) {
      twDeleting = false;
      twRoleIndex = (twRoleIndex + 1) % roles.length;
    }
  }
  setTimeout(typewriterTick, twDeleting ? 40 : 80);
}
if (twEl) typewriterTick();

// ============================================================
// 6. SPOTLIGHT KURSOR DI HERO
// ============================================================
const heroEl = document.getElementById('cover');
if (heroEl) {
  heroEl.addEventListener('mousemove', (e) => {
    const rect = heroEl.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    heroEl.style.setProperty('--mx', x + '%');
    heroEl.style.setProperty('--my', y + '%');
  });
}

// ============================================================
// 7. TOMBOL MAGNETIC (tertarik ringan ke arah kursor)
// ============================================================
document.querySelectorAll('.magnetic').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
  });
  btn.addEventListener('mouseleave', () => { btn.style.transform = 'translate(0,0)'; });
});

// ============================================================
// 8. EFEK RIPPLE PADA SEMUA TOMBOL .btn
// ============================================================
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function (e) {
    const rect = this.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size = Math.max(rect.width, rect.height);
    ripple.className = 'ripple';
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// ============================================================
// 9. ANIMASI HITUNG NAIK PADA STATISTIK (bagian Tentang Saya)
// ============================================================
const countEls = document.querySelectorAll('.num[data-count]');
const countIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1200;
    const start = performance.now();
    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = Math.round(progress * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    countIO.unobserve(el);
  });
}, { threshold: 0.5 });
countEls.forEach(el => countIO.observe(el));

// ============================================================
// 10. PROGRESS BAR KOMPETENSI (bagian Keahlian)
// ============================================================
const skillFills = document.querySelectorAll('.skillbar-fill');
const skillIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.style.width = entry.target.dataset.target + '%';
    skillIO.unobserve(entry.target);
  });
}, { threshold: 0.4 });
skillFills.forEach(el => skillIO.observe(el));

// ============================================================
// 11. FILTER PROYEK (Semua / Backend / Full Stack)
// ============================================================
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    projectCards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('filtered-out', !match);
    });
  });
});

// ============================================================
// 12. TILT 3D PADA KARTU PROYEK
// ============================================================
projectCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y / rect.height) - 0.5) * -8;
    const rotateY = ((x / rect.width) - 0.5) * 8;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)';
  });
});

// ============================================================
// 13. MODAL DETAIL PROYEK
// ============================================================
const projectModal = document.getElementById('projectModal');
document.querySelectorAll('.btn-detail').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.project-card');
    document.getElementById('modalStack').textContent = card.querySelector('.stack').textContent;
    document.getElementById('modalTitle').textContent = card.querySelector('h3').textContent;
    document.getElementById('modalDesc').textContent = card.querySelector('.desc').textContent;

    const [featuresUl, rolesUl] = card.querySelectorAll('ul');
    document.getElementById('modalFeatures').innerHTML = featuresUl.innerHTML;
    document.getElementById('modalRoles').innerHTML = rolesUl.innerHTML;

    projectModal.classList.add('show');
  });
});
document.getElementById('projectModalClose').addEventListener('click', () => projectModal.classList.remove('show'));
projectModal.addEventListener('click', (e) => { if (e.target === projectModal) projectModal.classList.remove('show'); });

// ============================================================
// 14. LIGHTBOX SERTIFIKAT
// ============================================================
const certModal = document.getElementById('certModal');
document.querySelectorAll('.cert-card').forEach(card => {
  card.addEventListener('click', () => {
    const thumb = card.querySelector('.cert-thumb');
    const title = card.querySelector('.cert-info h4').textContent;
    const sub = card.querySelector('.cert-info span').textContent;

    document.getElementById('certModalThumb').innerHTML = thumb.innerHTML;
    document.getElementById('certModalTitle').textContent = title;
    document.getElementById('certModalSub').textContent = sub;

    certModal.classList.add('show');
  });
  // aksesibilitas: bisa dibuka dengan tombol Enter
  card.addEventListener('keydown', (e) => { if (e.key === 'Enter') card.click(); });
});
document.getElementById('certModalClose').addEventListener('click', () => certModal.classList.remove('show'));
certModal.addEventListener('click', (e) => { if (e.target === certModal) certModal.classList.remove('show'); });

// ============================================================
// 15. TUTUP MODAL DENGAN TOMBOL ESC
// ============================================================
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    projectModal.classList.remove('show');
    certModal.classList.remove('show');
  }
});

// ============================================================
// 16. SALIN KONTAK (COPY TO CLIPBOARD) + TOAST NOTIFIKASI
// ============================================================
const toast = document.getElementById('toast');
let toastTimeout;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2200);
}

document.querySelectorAll('.copy-btn').forEach(btn => {
  btn.addEventListener('click', async () => {
    const text = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
      showToast('Berhasil disalin: ' + text);
    } catch (err) {
      showToast('Gagal menyalin, silakan salin manual.');
    }
  });
});

// ============================================================
// 17. TAHUN OTOMATIS DI FOOTER
// ============================================================
document.getElementById('year').textContent = new Date().getFullYear();