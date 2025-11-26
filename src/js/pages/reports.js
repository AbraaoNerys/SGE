const Charts = (() => {
  let currentChart = null;

  const destroyChart = () => {
    if (currentChart) {
      currentChart.destroy();
      currentChart = null;
    }
  };

  const createSalesChart = (ctx) => {
    destroyChart();
    // Agregar vendas por mês (últimos 6 meses)
    const sales = Storage.getSales();
    const now = new Date();
    const labels = [];
    const totals = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const label = d.toLocaleString('pt-BR', { month: 'short' });
      labels.push(label.charAt(0).toUpperCase() + label.slice(1));
      const month = d.getMonth();
      const year = d.getFullYear();
      const monthTotal = sales.reduce((sum, s) => {
        const sd = new Date(s.date);
        if (sd.getMonth() === month && sd.getFullYear() === year) return sum + parseFloat(s.total || 0);
        return sum;
      }, 0);
      totals.push(parseFloat(monthTotal.toFixed(2)));
    }

    currentChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label: 'Vendas (R$)',
          data: totals,
          borderColor: '#0066cc',
          backgroundColor: 'rgba(0, 102, 204, 0.1)',
          borderWidth: 2,
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { labels: { color: 'white' } },
          title: { display: true, text: 'Relatório de Vendas (últimos 6 meses)', color: 'white' }
        },
        scales: {
          x: { ticks: { color: 'white' } },
          y: { ticks: { color: 'white' } }
        }
      }
    });
  };

  const createStockChart = (ctx) => {
    destroyChart();
    // Gerar gráfico a partir dos produtos atuais
    const products = Storage.getProducts();
    const labels = products.map(p => p.nome);
    const data = products.map(p => {
      return p.quantidade != null ? p.quantidade : p.estoque || 0;
    });

    currentChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label: 'Quantidade',
          data,
          backgroundColor: 'rgba(102, 153, 255, 0.7)',
          borderColor: '#0066cc',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { labels: { color: 'white' } },
          title: { display: true, text: 'Relatório de Estoque', color: 'white' }
        },
        scales: {
          x: { ticks: { color: 'white' } },
          y: { ticks: { color: 'white' } }
        }
      }
    });
  };

  const createPerformanceChart = (ctx) => {
    destroyChart();
    currentChart = new Chart(ctx, {
      type: 'radar',
      data: {
        labels: ['Atendimento', 'Vendas', 'Satisfação', 'Produtividade'],
        datasets: [{
          label: 'Pontuação',
          data: [80, 95, 88, 78],
          borderColor: '#0066cc',
          backgroundColor: 'rgba(0, 102, 204, 0.3)',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { labels: { color: 'white' } },
          title: { display: true, text: 'Desempenho Geral', color: 'white' }
        },
        scales: {
          r: { ticks: { color: 'white' } }
        }
      }
    });
  };

  return {
    sales: createSalesChart,
    stock: createStockChart,
    performance: createPerformanceChart
  };
})();

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('gerarRelatorioForm');
  const typeSelect = document.getElementById('tipoRelatorio');

  // Função para gerar o relatório
  const generateReport = () => {
    const type = typeSelect.value;
    const canvas = document.getElementById('graficoRelatorio');

    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    switch (type) {
      case 'vendas':
        Charts.sales(ctx);
        break;
      case 'estoque':
        Charts.stock(ctx);
        break;
      case 'desempenho':
        Charts.performance(ctx);
        break;
    }
  };

  // Gerar relatório ao enviar o formulário
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    generateReport();
  });

  // Gerar relatório automaticamente ao mudar o tipo
  typeSelect?.addEventListener('change', () => {
    generateReport();
  });

  // Gerar o primeiro relatório ao carregar a página
  setTimeout(() => {
    generateReport();
  }, 500);

  const employeeForm = document.getElementById('gerenciarFuncionariosForm');
  employeeForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('nomeFuncionario').value.trim();
    const role = document.getElementById('cargoFuncionario').value.trim();

    if (!name || !role) {
      Notification.error('Preencha todos os campos');
      return;
    }

    const list = document.querySelector('.listaFuncionarios');
    if (list) {
      const item = document.createElement('li');
      item.innerHTML = `<strong>Nome:</strong> ${name}<br><strong>Cargo:</strong> ${role}`;
      list.appendChild(item);
    }

    employeeForm.reset();
  });
});
