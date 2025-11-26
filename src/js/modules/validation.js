const Validation = {
  isEmpty: (value) => !value || value.trim() === '',

  isValidNumber: (value) => !isNaN(value) && value !== '',

  isPositiveNumber: (value) => Validation.isValidNumber(value) && parseFloat(value) > 0,

  validateProductForm: (name, price, quantity) => {
    const errors = [];

    if (Validation.isEmpty(name)) {
      errors.push('Nome do produto é obrigatório');
    }

    if (Validation.isEmpty(price)) {
      errors.push('Preço é obrigatório');
    } else if (!Validation.isPositiveNumber(price)) {
      errors.push('Preço deve ser um número positivo');
    }

    if (Validation.isEmpty(quantity)) {
      errors.push('Quantidade é obrigatória');
    } else if (!Validation.isPositiveNumber(quantity)) {
      errors.push('Quantidade deve ser um número positivo');
    }

    return errors;
  },

  validateAuthForm: (username, password) => {
    const errors = [];

    if (Validation.isEmpty(username)) {
      errors.push('Usuário é obrigatório');
    }

    if (Validation.isEmpty(password)) {
      errors.push('Senha é obrigatória');
    }

    return errors;
  }
};
