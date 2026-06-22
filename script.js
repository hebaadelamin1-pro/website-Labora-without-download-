// ===== تبديل الوضع (Dark / Light) =====
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const icon = themeToggle.querySelector('i');

// التحقق من التفضيل المحفوظ
if (localStorage.getItem('theme') === 'dark') {
  body.classList.add('dark-mode');
  icon.classList.replace('fa-moon', 'fa-sun');
}

themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark-mode');

  if (body.classList.contains('dark-mode')) {
    icon.classList.replace('fa-moon', 'fa-sun');
    localStorage.setItem('theme', 'dark');
  } else {
    icon.classList.replace('fa-sun', 'fa-moon');
    localStorage.setItem('theme', 'light');
  }
});

// ===== معالجة نموذج التواصل =====
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // محاكاة إرسال النموذج
  const btn = contactForm.querySelector('button[type="submit"]');
  const originalText = btn.innerHTML;

  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';
  btn.disabled = true;

  setTimeout(() => {
    alert('✅ تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.');
    contactForm.reset();
    btn.innerHTML = originalText;
    btn.disabled = false;
  }, 1500);
});

// ===== تنقل سلس للروابط الداخلية =====
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== تحية في وحدة التحكم =====
console.log('🔬 Labora · مرحباً بك في منصة المعامل الذكية');
console.log('✨ تم التطوير باستخدام HTML, CSS, JavaScript');