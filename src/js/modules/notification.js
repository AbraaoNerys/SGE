const Notification = {
  success: (message) => {
    alert(`✓ ${message}`);
  },

  error: (message) => {
    alert(`✗ Erro: ${message}`);
  },

  confirm: (message) => {
    return confirm(message);
  },

  showMessage: (elementId, message, duration = 3000) => {
    const element = document.getElementById(elementId);
    if (!element) return;

    element.textContent = message;
    element.style.display = 'block';

    setTimeout(() => {
      element.style.display = 'none';
    }, duration);
  }
};
