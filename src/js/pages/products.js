const Products = (() => {
  const render = () => {
    const products = Storage.getProducts();
    const productBody = document.getElementById('productBody');

    if (!productBody) return;

    productBody.innerHTML = '';

    if (products.length === 0) {
      productBody.innerHTML = '<tr><td colspan="5">Nenhum produto cadastrado</td></tr>';
      return;
    }

    products.forEach((product, index) => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td><code>${product.barcode}</code></td>
        <td>${product.nome}</td>
        <td>R$ ${parseFloat(product.preco).toFixed(2)}</td>
        <td>${product.quantidade || product.estoque || 0}</td>
        <td>
          <button class="btn-edit" data-index="${index}">Editar</button>
          <button class="btn-delete" data-index="${index}">Excluir</button>
        </td>
      `;
      productBody.appendChild(row);
    });

    attachEventHandlers();
  };

  const attachEventHandlers = () => {
    document.querySelectorAll('.btn-delete').forEach((button) => {
      button.addEventListener('click', (e) => {
        const index = e.target.dataset.index;
        if (Notification.confirm('Tem certeza que deseja excluir este produto?')) {
          Storage.deleteProduct(index);
          render();
          Notification.success('Produto excluído com sucesso');
        }
      });
    });

    document.querySelectorAll('.btn-edit').forEach((button) => {
      button.addEventListener('click', (e) => {
        const index = e.target.dataset.index;
        // Redireciona para a tela de criação com modo de edição
        window.location.href = `create-product.html?edit=${index}`;
      });
    });
  };

  const init = () => {
    const addProductBtn = document.getElementById('addProductBtn');
    if (addProductBtn) {
      addProductBtn.addEventListener('click', () => {
        window.location.href = 'create-product.html';
      });
    }

    render();
  };

  return { init };
})();

document.addEventListener('DOMContentLoaded', Products.init);
