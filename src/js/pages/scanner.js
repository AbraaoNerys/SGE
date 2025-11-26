document.addEventListener('DOMContentLoaded', () => {
  const scanButton = document.getElementById('scanButton');
  const barcodeInput = document.getElementById('barcodeInput');

  scanButton?.addEventListener('click', () => {
    const barcode = barcodeInput?.value.trim();

    if (!barcode) {
      Notification.error('Digite um código de barras válido');
      barcodeInput?.focus();
      return;
    }

    const products = Storage.getProducts();
    console.log('Produtos disponíveis:', products);
    console.log('Buscando por barcode:', barcode);

    const product = products.find(p => p.barcode === barcode);
    console.log('Produto encontrado:', product);

    const resultDiv = document.getElementById('scanResult');
    const productInfo = document.getElementById('productInfo');
    const scannedProductInfo = document.getElementById('scannedProductInfo');

    if (!product) {
      Notification.error(`Produto com código de barras ${barcode} não encontrado`);
      if (scannedProductInfo) {
        scannedProductInfo.innerHTML = '<span style="color: #ff6b6b;">❌ Produto não encontrado</span>';
      }
      if (resultDiv) {
        resultDiv.style.display = 'none';
      }
      barcodeInput.value = '';
      barcodeInput.focus();
      return;
    }

    if (resultDiv && productInfo && scannedProductInfo) {
      const priceFormatted = parseFloat(product.preco).toFixed(2);
      const quantity = product.quantidade || 0;
      
      productInfo.innerHTML = `
        <strong style="color: #51cf66;">✓ Produto encontrado!</strong><br><br>
        <table style="width: 100%; text-align: left; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>Nome:</strong></td>
            <td style="padding: 8px; border-bottom: 1px solid #ddd;">${product.nome}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>Código de Barras:</strong></td>
            <td style="padding: 8px; border-bottom: 1px solid #ddd;"><code>${product.barcode}</code></td>
          </tr>
          <tr>
            <td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>Preço:</strong></td>
            <td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong style="color: #ff922b;">R$ ${priceFormatted}</strong></td>
          </tr>
          <tr>
            <td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>Quantidade em estoque:</strong></td>
            <td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong style="color: #51cf66;">${quantity} unidades</strong></td>
          </tr>
        </table>
      `;
      resultDiv.style.display = 'block';
      
      // Mostrar na seção de produto escaneado
      scannedProductInfo.innerHTML = `
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 1.5rem; border-radius: 8px; color: white;">
          <h3 style="margin-top: 0; margin-bottom: 0.5rem;">📦 ${product.nome}</h3>
          <div style="font-size: 0.9rem; margin-bottom: 0.5rem;">
            <strong>Código:</strong> ${product.barcode}
          </div>
          <div style="font-size: 1.2rem; font-weight: bold; margin-bottom: 0.5rem;">
            💰 R$ ${priceFormatted}
          </div>
          <div style="font-size: 0.95rem; color: #e0e0e0;">
            📊 Estoque: <strong>${quantity} unidades</strong>
          </div>
        </div>
      `;
      
      Notification.success(`Produto ${product.nome} escaneado com sucesso!`);
    }

    barcodeInput.value = '';
    barcodeInput.focus();
  });

  barcodeInput?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      scanButton?.click();
    }
  });

  barcodeInput?.focus();
});
