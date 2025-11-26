document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('createProductForm');
  const backBtn = document.getElementById('backBtn');
  const params = new URLSearchParams(window.location.search);
  const editIndex = params.has('edit') ? parseInt(params.get('edit')) : null;
  const allProducts = Storage.getProducts();
  let editProduct = null;

  // Botão cancelar / voltar
  backBtn?.addEventListener('click', () => {
    if (editIndex !== null) {
      window.location.href = 'products.html';
    } else {
      window.location.href = 'products.html';
    }
  });

  // Se estiver em modo edição, popular o formulário
  if (editIndex !== null && editIndex >= 0 && editIndex < allProducts.length) {
    editProduct = allProducts[editIndex];
    if (editProduct) {
      document.getElementById('productBarcode').value = editProduct.barcode || '';
      document.getElementById('productName').value = editProduct.nome || '';
      document.getElementById('productPrice').value = editProduct.preco != null ? editProduct.preco : '';
      document.getElementById('productQuantity').value = editProduct.quantidade != null ? editProduct.quantidade : editProduct.estoque || '';
      
      const title = document.querySelector('.page-title');
      if (title) title.textContent = '✏️ Editar Produto';
      
      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.textContent = 'Atualizar Produto';
    } else {
      Notification.error('Produto para edição não encontrado');
      setTimeout(() => {
        window.location.href = 'products.html';
      }, 1500);
    }
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();

    const barcode = document.getElementById('productBarcode').value.trim();
    const name = document.getElementById('productName').value.trim();
    const price = document.getElementById('productPrice').value.trim();
    const quantity = document.getElementById('productQuantity').value.trim();

    // Validações básicas
    // Se estiver criando, garantir que o barcode não exista
    if (editIndex === null && barcode) {
      const exists = Storage.getProducts().find(p => p.barcode === barcode);
      if (exists) {
        Notification.error(`Código de barras ${barcode} já está em uso`);
        return;
      }
    }

    // Se estiver editando e o barcode foi alterado, garantir unicidade
    if (editIndex !== null && barcode && editProduct) {
      const exists = Storage.getProducts().some((p, i) => p.barcode === barcode && i !== editIndex);
      if (exists) {
        Notification.error(`Código de barras ${barcode} já está em uso por outro produto`);
        return;
      }
    }

    const errors = Validation.validateProductForm(name, price, quantity);
    if (errors.length > 0) {
      Notification.error(errors.join('\n'));
      return;
    }

    const product = {
      nome: name,
      preco: parseFloat(price),
      quantidade: parseInt(quantity)
    };

    // Se o usuário informou um barcode, usar esse, senão deixar o Storage gerar automaticamente
    if (barcode) {
      product.barcode = barcode;
    } else if (editProduct?.barcode) {
      // Ao editar, se não houver barcode digitado, manter o original
      product.barcode = editProduct.barcode;
    }

    if (editIndex === null) {
      Storage.addProduct(product);
      Notification.success('Produto criado com sucesso!');
      
      // Adicionar à lista de últimos produtos criados
      const latestList = document.getElementById('latestProductsList');
      if (latestList) {
        const newProduct = Storage.getProducts()[Storage.getProducts().length - 1];
        const item = document.createElement('li');
        item.textContent = `${name} (${newProduct.barcode})`;
        latestList.appendChild(item);

        if (latestList.children.length > 5) {
          latestList.removeChild(latestList.firstElementChild);
        }
      }
      
      form.reset();
    } else {
      // Atualizar produto existente
      Storage.updateProduct(editIndex, product);
      Notification.success('Produto atualizado com sucesso!');
      
      // Redirecionar para a lista de produtos após 1.2 segundos
      setTimeout(() => {
        window.location.href = 'products.html';
      }, 1200);
    }
  });
});
