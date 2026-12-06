// 1. Tahun otomatis di footer
document.getElementById('year').textContent = new Date().getFullYear();

// 2. Jeda berurutan (stagger) untuk skill pills
const skillPills = document.querySelectorAll('.skill-pill');
skillPills.forEach((pill, index) => {
  pill.style.animationDelay = `${100 + index * 55}ms`;
});

// 3. Jeda berurutan (stagger) untuk tag di dalam setiap kartu proyek
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach((card) => {
  const tags = card.querySelectorAll('.project-tag');
  tags.forEach((tag, index) => {
    tag.style.animationDelay = `${160 + index * 70}ms`;
  });
});

// 4. Animasi Scroll Dua Arah (Buka saat masuk layar, Tutup saat keluar layar)
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      } else {
        entry.target.classList.remove('visible');
      }
    });
  },
  {
    threshold: 0.14,
    rootMargin: '0px 0px -25px 0px'
  }
);

revealElements.forEach((el) => {
  revealObserver.observe(el);
});

// 5. Fitur Salin Email + Animasi Perubahan Ikon & Toast
const copyBtn = document.getElementById('copyEmailBtn');
const copyText = document.getElementById('copyText');
const copyIcon = document.getElementById('copyIcon');
const toast = document.getElementById('toast');

const defaultIconSVG = `<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>`;
const checkIconSVG = `<polyline points="20 6 9 17 4 12"/>`;

let toastTimer;
let btnResetTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

copyBtn.addEventListener('click', async () => {
  const email = copyBtn.getAttribute('data-email');

  try {
    await navigator.clipboard.writeText(email);
  } catch (err) {
    const tempInput = document.createElement('input');
    tempInput.value = email;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
  }

  copyIcon.innerHTML = checkIconSVG;
  copyText.textContent = 'Tersalin!';
  showToast(`Email disalin: ${email}`);

  clearTimeout(btnResetTimer);
  btnResetTimer = setTimeout(() => {
    copyIcon.innerHTML = defaultIconSVG;
    copyText.textContent = 'Salin Email';
  }, 2000);
});

// 6. Cegah halaman melompat ke atas jika link sertifikat masih memakai "#"
const certItems = document.querySelectorAll('.cert-item');
certItems.forEach((item) => {
  item.addEventListener('click', (e) => {
    if (item.getAttribute('href') === '#') {
      e.preventDefault();
      showToast('Sertifikat terverifikasi • Link segera ditambahkan');
    }
  });
});