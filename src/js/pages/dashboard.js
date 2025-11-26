document.addEventListener('DOMContentLoaded', () => {
  const currentUser = localStorage.getItem('usuario') || 'Usuário';
  const userSpan = document.getElementById('currentUser');
  if (userSpan) userSpan.textContent = currentUser;

  const products = Storage.getProducts();
  const totalSpan = document.getElementById('totalProducts');
  if (totalSpan) totalSpan.textContent = products.length;

  const latestContainer = document.getElementById('latestProductsContainer');
  if (latestContainer) {
    if (products.length === 0) {
      latestContainer.innerHTML = '<p style="color: var(--color-text-secondary);">Nenhum produto cadastrado ainda</p>';
    } else {
      const recent = products.slice(-5).reverse();
      let html = '<ul style="list-style: none; padding: 0;">';
      recent.forEach(product => {
        html += `<li style="padding: 0.5rem 0; border-bottom: 1px solid var(--color-border);">
          <strong>${product.nome}</strong> - R$ ${parseFloat(product.preco).toFixed(2)} (${product.quantidade} un.)
        </li>`;
      });
      html += '</ul>';
      latestContainer.innerHTML = html;
    }
  }

  const canvas = document.getElementById('graficoDesempenho');

  if (canvas) {
    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio'],
        datasets: [{
          label: 'Vendas',
          data: [50, 75, 60, 90, 120],
          backgroundColor: 'rgba(54, 162, 235, 0.7)',
          borderColor: 'rgba(54, 162, 235, 1)',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: { beginAtZero: true }
        }
      }
    });
  }
});
