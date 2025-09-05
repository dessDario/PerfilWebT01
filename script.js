// JS mínimo: año automático, copiar email y alternar tema
document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const copyBtn = document.getElementById('copyEmail');
  const emailLink = document.getElementById('emailLink');
  if (copyBtn && emailLink) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(emailLink.textContent.trim());
        copyBtn.textContent = 'Copiado ✓';
        setTimeout(() => (copyBtn.textContent = 'Copiar'), 1500);
      } catch (e) {
        alert('No se pudo copiar el correo.');
      }
    });
  }

  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const pressed = themeToggle.getAttribute('aria-pressed') === 'true';
      themeToggle.setAttribute('aria-pressed', String(!pressed));
      // Alternar data-theme para que el usuario vea cambio simple
      document.documentElement.toggleAttribute('data-theme');
      // (Opcional) Persistir preferencia en localStorage
      localStorage.setItem('prefersManualTheme', document.documentElement.hasAttribute('data-theme') ? '1' : '0');
    });

    // Restaurar preferencia
    if (localStorage.getItem('prefersManualTheme') === '1') {
      document.documentElement.setAttribute('data-theme', '');
    }
  }
});
