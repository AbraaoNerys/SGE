document.addEventListener('DOMContentLoaded', () => {
  const productSelect = document.getElementById('productSelect');
  const saleQuantity = document.getElementById('saleQuantity');
  const addToCartBtn = document.getElementById('addToCartBtn');
  const cartBody = document.getElementById('cartBody');
  const saleTotalEl = document.getElementById('saleTotal');
  const completeSaleBtn = document.getElementById('completeSaleBtn');
  const recentSales = document.getElementById('recentSales');

  let cart = [];

  const loadProducts = () => {
    const products = Storage.getProducts();
    if (products.length === 0) {
      productSelect.innerHTML = '<option>Nenhum produto disponível</option>';
      productSelect.disabled = true;
      return;
    }
    
    productSelect.disabled = false;
    productSelect.innerHTML = '';
    products.forEach((p, index) => {
      const opt = document.createElement('option');
      opt.value = index;
      opt.textContent = `${p.nome} - R$ ${parseFloat(p.preco).toFixed(2)} (estoque: ${p.quantidade || p.estoque || 0})`;
      productSelect.appendChild(opt);
    });
  };

  const renderCart = () => {
    cartBody.innerHTML = '';
    
    if (cart.length === 0) {
      const tr = document.createElement('tr');
      tr.innerHTML = '<td colspan="5" style="text-align: center; color: var(--color-text-secondary);">Carrinho vazio</td>';
      cartBody.appendChild(tr);
      completeSaleBtn.disabled = true;
      saleTotalEl.textContent = '0.00';
      return;
    }

    let total = 0;
    cart.forEach((item, idx) => {
      const tr = document.createElement('tr');
      const subtotal = item.preco * item.quantidade;
      total += subtotal;
      tr.innerHTML = `
        <td>${item.nome}</td>
        <td>R$ ${item.preco.toFixed(2)}</td>
        <td>${item.quantidade}</td>
        <td>R$ ${subtotal.toFixed(2)}</td>
        <td><button class="btn-remove" data-idx="${idx}" type="button">Remover</button></td>
      `;
      cartBody.appendChild(tr);
    });
    
    saleTotalEl.textContent = total.toFixed(2);
    completeSaleBtn.disabled = false;

    document.querySelectorAll('.btn-remove').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const idx = parseInt(e.target.dataset.idx);
        cart.splice(idx, 1);
        renderCart();
      });
    });
  };

  addToCartBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    const prodIndex = parseInt(productSelect.value);
    const qty = parseInt(saleQuantity.value) || 1;
    const products = Storage.getProducts();
    const product = products[prodIndex];
    
    if (!product) {
      Notification.error('Produto inválido selecionado');
      return;
    }

    const available = product.quantidade != null ? product.quantidade : product.estoque || 0;
    if (qty <= 0) {
      Notification.error('Quantidade deve ser maior que 0');
      return;
    }
    
    if (qty > available) {
      Notification.error(`Quantidade inválida. Disponível: ${available} unidades`);
      return;
    }

    // Se produto já no carrinho, somar quantidade
    const existing = cart.find(c => c.barcode === product.barcode);
    if (existing) {
      if (existing.quantidade + qty > available) {
        Notification.error(`Quantidade total no carrinho (${existing.quantidade + qty}) excede o estoque (${available})`);
        return;
      }
      existing.quantidade += qty;
    } else {
      cart.push({
        barcode: product.barcode,
        nome: product.nome,
        preco: parseFloat(product.preco),
        quantidade: qty
      });
    }

    saleQuantity.value = 1;
    renderCart();
  });

  completeSaleBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      Notification.error('Carrinho está vazio');
      return;
    }

    const products = Storage.getProducts();

    // Validar se há estoque suficiente antes de finalizar
    for (let item of cart) {
      const idx = products.findIndex(p => p.barcode === item.barcode);
      if (idx !== -1) {
        const prod = products[idx];
        const available = prod.quantidade != null ? prod.quantidade : prod.estoque || 0;
        if (item.quantidade > available) {
          Notification.error(`Estoque insuficiente para "${item.nome}". Disponível: ${available}`);
          return;
        }
      }
    }

    // Atualizar estoque
    cart.forEach(item => {
      const idx = products.findIndex(p => p.barcode === item.barcode);
      if (idx !== -1) {
        const prod = products[idx];
        prod.quantidade = (prod.quantidade != null ? prod.quantidade : prod.estoque || 0) - item.quantidade;
        if (prod.quantidade < 0) prod.quantidade = 0;
        Storage.updateProduct(idx, prod);
      }
    });

    // Criar objeto de venda
    const total = cart.reduce((s, it) => s + it.preco * it.quantidade, 0);
    const sale = {
      date: new Date().toISOString(),
      items: [...cart],
      total: parseFloat(total.toFixed(2))
    };

    Storage.addSale(sale);
    Notification.success('Venda registrada com sucesso!');

    // Limpar carrinho e re-render
    cart = [];
    renderCart();
    loadProducts();
    renderRecentSales();
  });

  const renderRecentSales = () => {
    recentSales.innerHTML = '';
    const sales = Storage.getSales().slice().reverse().slice(0, 10);
    
    if (sales.length === 0) {
      const li = document.createElement('li');
      li.style.color = 'var(--color-text-secondary)';
      li.textContent = 'Nenhuma venda registrada';
      recentSales.appendChild(li);
      return;
    }

    sales.forEach(s => {
      const li = document.createElement('li');
      const date = new Date(s.date).toLocaleString('pt-BR');
      li.innerHTML = `
        <strong>${date}</strong><br>
        <span style="color: var(--color-text-secondary);">
          R$ ${parseFloat(s.total).toFixed(2)} (${s.items.length} produto${s.items.length > 1 ? 's' : ''})
        </span>
      `;
      li.style.padding = '0.75rem 0';
      li.style.borderBottom = '1px solid var(--color-border)';
      recentSales.appendChild(li);
    });
  };

  // Inicializar
  loadProducts();
  renderCart();
  renderRecentSales();
});
