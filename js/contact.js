/* =========================================
   KAF LOGISTICS — contact.js
   Form validation + AJAX submit to PHP
   ========================================= */

function initContactForm() {
  const form   = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  const btn    = document.getElementById('btn-submit');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name    = document.getElementById('f-name').value.trim();
    const phone   = document.getElementById('f-phone').value.trim();
    const email   = document.getElementById('f-email').value.trim();
    const service = document.getElementById('f-service').value;
    const msg     = document.getElementById('f-msg').value.trim();

    // Validation
    if (!name || !email || !msg) {
      showStatus('error', t('form_invalid'));
      shakeForm();
      return;
    }

    if (!isValidEmail(email)) {
      showStatus('error', currentLang === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح.' : currentLang === 'en' ? 'Please enter a valid email address.' : 'Veuillez entrer une adresse email valide.');
      return;
    }

    // UI: loading state
    btn.disabled = true;
    const originalText = btn.querySelector('span').textContent;
    btn.querySelector('span').textContent = t('f_loading');
    hideStatus();

    try {
      const formData = new FormData();
      formData.append('name',    name);
      formData.append('phone',   phone);
      formData.append('email',   email);
      formData.append('service', service);
      formData.append('message', msg);
      formData.append('lang',    currentLang);

      const response = await fetch('php/send-mail.php', {
        method: 'POST',
        body:   formData
      });

      const result = await response.json();

      if (result.success) {
        showStatus('success', t('form_success'));
        form.reset();
        // Confetti-like effect
        launchSuccess();
      } else {
        showStatus('error', result.message || t('form_error'));
      }

    } catch (err) {
      showStatus('error', t('form_error'));
      console.error('Form error:', err);
    } finally {
      btn.disabled = false;
      btn.querySelector('span').textContent = t('f_send');
    }
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showStatus(type, msg) {
  const el = document.getElementById('form-status');
  if (!el) return;
  el.className = 'form-status ' + type;
  el.textContent = msg;
  el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function hideStatus() {
  const el = document.getElementById('form-status');
  if (el) el.className = 'form-status';
}

function shakeForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.style.animation = 'shake 0.4s ease';
  setTimeout(() => { form.style.animation = ''; }, 400);
}

function launchSuccess() {
  // Simple gold particle burst
  const container = document.getElementById('contact-form');
  if (!container) return;
  for (let i = 0; i < 12; i++) {
    const p = document.createElement('div');
    p.style.cssText = `
      position:fixed;
      left:${40 + Math.random()*20}%;
      top:${40 + Math.random()*20}%;
      width:8px;height:8px;
      background:var(--gold);
      border-radius:50%;
      pointer-events:none;
      z-index:9999;
      animation:burst 0.8s ease forwards;
      animation-delay:${Math.random()*0.3}s;
      --tx:${(Math.random()-0.5)*120}px;
      --ty:${(Math.random()-0.5)*120}px;
    `;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 1200);
  }
}

// Shake keyframes (injected dynamically)
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%,100% { transform: translateX(0); }
    20%      { transform: translateX(-8px); }
    40%      { transform: translateX(8px); }
    60%      { transform: translateX(-5px); }
    80%      { transform: translateX(5px); }
  }
  @keyframes burst {
    0%   { opacity:1; transform: translate(0,0) scale(1); }
    100% { opacity:0; transform: translate(var(--tx),var(--ty)) scale(0); }
  }
`;
document.head.appendChild(shakeStyle);

// Init on DOM ready
document.addEventListener('DOMContentLoaded', initContactForm);
