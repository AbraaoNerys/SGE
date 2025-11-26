document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    const errors = Validation.validateAuthForm(username, password);
    if (errors.length > 0) {
      Notification.error(errors.join('\n'));
      return;
    }

    const user = Storage.getUser();

    if (username === user.username && password === user.password) {
      Notification.success('Login realizado com sucesso!');
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 500);
    } else {
      Notification.error('Usuário ou senha inválidos');
    }
  });
});
