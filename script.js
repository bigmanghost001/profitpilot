const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  navLinks.classList.toggle('open', !expanded);
});

navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

document.getElementById('signupForm').addEventListener('submit', async event => {
  event.preventDefault();
  const email = document.getElementById('emailInput');
  const submitButton = event.currentTarget.querySelector('button[type="submit"]');
  const message = document.getElementById('formMessage');
  if (!email.reportValidity()) return;
  const supabase = window.profitpilotSupabase;
  if (!supabase) {
    message.textContent = 'Supabase is not configured yet. Add your project URL and publishable key to supabase-config.js.';
    return;
  }

  submitButton.disabled = true;
  message.textContent = 'Submitting…';
  try {
    const { error } = await supabase.from('early_access_signups').insert({ email: email.value.trim().toLowerCase() });
    if (error?.code === '23505') {
      message.textContent = 'That email is already on the early-access list.';
    } else if (error) {
      throw error;
    } else {
      message.textContent = 'Thanks for your interest. You’re on the early-access list.';
      email.value = '';
    }
  } catch (error) {
    console.error('Early-access signup failed:', error);
    message.textContent = 'We couldn’t save your signup. Please try again in a moment.';
  } finally {
    submitButton.disabled = false;
  }
});
