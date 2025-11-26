const Storage = {
  // Função para gerar código de barras único
  generateBarcode: () => {
    const timestamp = Date.now().toString();
    const random = Math.floor(Math.random() * 100000).toString().padStart(5, '0');
    return `${timestamp.slice(-8)}${random}`;
  },

  setUser: (username, password) => {
    localStorage.setItem('usuario', username);
    localStorage.setItem('senha', password);
  },

  getUser: () => ({
    username: localStorage.getItem('usuario') || '',
    password: localStorage.getItem('senha') || ''
  }),

  clearUser: () => {
    localStorage.removeItem('usuario');
    localStorage.removeItem('senha');
  },

  setProducts: (products) => {
    localStorage.setItem('produtos', JSON.stringify(products));
  },

  getProducts: () => {
    return JSON.parse(localStorage.getItem('produtos')) || [];
  },

  addProduct: (product) => {
    const products = Storage.getProducts();
    // Se o produto não tem barcode, gerar um automaticamente
    if (!product.barcode) {
      product.barcode = Storage.generateBarcode();
    }
    products.push(product);
    Storage.setProducts(products);
  },

  setSales: (sales) => {
    localStorage.setItem('vendas', JSON.stringify(sales));
  },

  getSales: () => {
    return JSON.parse(localStorage.getItem('vendas')) || [];
  },

  addSale: (sale) => {
    const sales = Storage.getSales();
    sales.push(sale);
    Storage.setSales(sales);
  },

  updateProduct: (index, product) => {
    const products = Storage.getProducts();
    products[index] = product;
    Storage.setProducts(products);
  },

  deleteProduct: (index) => {
    const products = Storage.getProducts();
    products.splice(index, 1);
    Storage.setProducts(products);
  },

  initDemo: () => {
    const user = Storage.getUser();
    if (!user.username) {
      Storage.setUser('demo', '1234');
    }
    
    // Sempre reinicializar produtos para garantir que todos têm barcode
    const existingProducts = Storage.getProducts();
    const needsReinit = existingProducts.length === 0 || existingProducts.some(p => !p.barcode);
    
    if (needsReinit) {
      // Limpar produtos antigos
      localStorage.removeItem('produtos');
      
      // Criar produtos novos com barcode
      const newProducts = [
        { barcode: Storage.generateBarcode(), nome: 'Mouse Gamer', preco: 150.00, quantidade: 25 },
        { barcode: Storage.generateBarcode(), nome: 'Teclado Mecânico', preco: 350.00, quantidade: 15 },
        { barcode: Storage.generateBarcode(), nome: 'Monitor 27"', preco: 899.00, quantidade: 8 },
        { barcode: Storage.generateBarcode(), nome: 'Mousepad XL', preco: 79.90, quantidade: 45 },
        { barcode: Storage.generateBarcode(), nome: 'Headset Gamer', preco: 280.00, quantidade: 12 }
      ];
      
      Storage.setProducts(newProducts);
    }
  }
};

Storage.initDemo();
