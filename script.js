// === Reveal on scroll ===
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// === NPS scale ===
const npsContainer = document.getElementById('nps');
const npsValue = document.getElementById('npsValue');

if (npsContainer) {
  for (let i = 0; i <= 10; i++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = i;
    btn.dataset.score = i;
    btn.addEventListener('click', () => {
      npsContainer.querySelectorAll('button').forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      npsValue.value = i;
    });
    npsContainer.appendChild(btn);
  }
}

// === Multi-step form ===
const form = document.getElementById('feedbackForm');
const successPanel = document.getElementById('formSuccess');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const submitBtn = document.getElementById('submitBtn');
const stepLabel = document.getElementById('stepLabel');
const totalSteps = 3;
let currentStep = 1;

function showStep(n) {
  document.querySelectorAll('.form-step').forEach((s) => {
    s.classList.toggle('hidden', Number(s.dataset.step) !== n);
  });
  document.querySelectorAll('.step-dot').forEach((d) => {
    const i = Number(d.dataset.dot);
    d.classList.toggle('active', i === n);
    d.classList.toggle('done', i < n);
  });
  stepLabel.textContent = `Étape ${n} / ${totalSteps}`;
  prevBtn.disabled = n === 1;
  nextBtn.classList.toggle('hidden', n === totalSteps);
  submitBtn.classList.toggle('hidden', n !== totalSteps);
}

function validateStep(n) {
  if (n === 1) {
    const session = form.querySelector('input[name="session"]:checked');
    if (!session) {
      flash('Choisis la session que tu as suivie pour continuer.');
      return false;
    }
  }
  return true;
}

function flash(msg) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.style.cssText =
      'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#1a1a1a;border:1px solid rgba(255,107,53,0.4);color:#f4efe6;padding:12px 20px;border-radius:999px;font-size:14px;z-index:100;box-shadow:0 10px 40px rgba(0,0,0,0.4);transition:opacity 0.3s';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  clearTimeout(toast._t);
  toast._t = setTimeout(() => (toast.style.opacity = '0'), 3000);
}

if (nextBtn) {
  nextBtn.addEventListener('click', () => {
    if (!validateStep(currentStep)) return;
    if (currentStep < totalSteps) {
      currentStep++;
      showStep(currentStep);
    }
  });
}

if (prevBtn) {
  prevBtn.addEventListener('click', () => {
    if (currentStep > 1) {
      currentStep--;
      showStep(currentStep);
    }
  });
}

// === Form submission ===
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validateStep(currentStep)) return;

    const action = form.getAttribute('action');
    const isFormspreeConfigured = action && !action.includes('REPLACE_WITH_YOUR_FORMSPREE_ID');

    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Envoi…';

    if (isFormspreeConfigured) {
      try {
        const formData = new FormData(form);
        const res = await fetch(action, {
          method: 'POST',
          body: formData,
          headers: { Accept: 'application/json' },
        });
        if (res.ok) {
          form.style.display = 'none';
          successPanel.classList.remove('hidden');
          successPanel.classList.add('is-visible');
          successPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
          throw new Error('submit failed');
        }
      } catch (err) {
        flash('Oups, problème d\'envoi. Réessaie ou écris à solal.canipelle@gmail.com');
        submitBtn.disabled = false;
        submitBtn.innerHTML =
          'Envoyer mon retour <svg class="h-4 w-4" viewBox="0 0 16 16" fill="none"><path d="M2 8l4 4 8-8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>';
      }
    } else {
      // Demo mode — Formspree not yet configured
      const data = Object.fromEntries(new FormData(form));
      console.info('[Mister IA] Mode démo — réponses du formulaire:', data);
      const stored = JSON.parse(localStorage.getItem('misteria_responses') || '[]');
      stored.push({ ...data, _at: new Date().toISOString() });
      localStorage.setItem('misteria_responses', JSON.stringify(stored));

      setTimeout(() => {
        form.style.display = 'none';
        successPanel.classList.remove('hidden');
        successPanel.classList.add('is-visible');
        successPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 600);
    }
  });
}

// === Newsletter form ===
const newsletterForm = document.getElementById('newsletterForm');
const newsletterMsg = document.getElementById('newsletterMsg');

if (newsletterForm) {
  newsletterForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const action = newsletterForm.getAttribute('action');
    const isConfigured = action && !action.includes('REPLACE_WITH_YOUR_FORMSPREE_ID');
    const email = newsletterForm.querySelector('input[name="email"]').value;

    if (!email) return;

    if (isConfigured) {
      try {
        const formData = new FormData(newsletterForm);
        const res = await fetch(action, {
          method: 'POST',
          body: formData,
          headers: { Accept: 'application/json' },
        });
        if (res.ok) {
          newsletterForm.reset();
          newsletterMsg.textContent = 'C\'est noté. Rendez-vous lundi pour ton premier Café.';
          newsletterMsg.classList.remove('hidden');
        } else throw new Error('submit failed');
      } catch {
        newsletterMsg.textContent = 'Oups, réessaie dans un instant.';
        newsletterMsg.classList.remove('hidden');
      }
    } else {
      const stored = JSON.parse(localStorage.getItem('misteria_newsletter') || '[]');
      stored.push({ email, _at: new Date().toISOString() });
      localStorage.setItem('misteria_newsletter', JSON.stringify(stored));
      newsletterForm.reset();
      newsletterMsg.textContent = 'C\'est noté. Rendez-vous lundi pour ton premier Café.';
      newsletterMsg.classList.remove('hidden');
    }
  });
}
