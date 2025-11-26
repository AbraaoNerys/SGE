document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registroForm');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    const errors = Validation.validateAuthForm(username, password);
    if (errors.length > 0) {
      Notification.error(errors.join('\n'));
      return;
    }

    Storage.setUser(username, password);
    Notification.success('Registro realizado com sucesso!');

    setTimeout(() => {
      window.location.href = 'login.html';
    }, 500);
  });
});
