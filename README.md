# Sistema de Gerenciamento

Sistema moderno e profissional para gerenciamento de produtos, vendas, estoque e relatórios.

## Como Rodar

1. Clone o repositório ou extraia o projeto
2. Abra o arquivo `frontend/index.html` em um navegador web
3. Crie uma conta ou use as credenciais de demo

### Credenciais Demo
- Usuário: `demo`
- Senha: `1234`

## Estrutura do Projeto

```
frontend/
├── index.html                    # Página inicial
├── src/
│   ├── pages/                   # Páginas HTML
│   │   ├── login.html
│   │   ├── register.html
│   │   ├── dashboard.html
│   │   ├── products.html
│   │   ├── create-product.html
│   │   ├── sales.html
│   │   ├── reports.html
│   │   └── scanner.html
│   ├── js/
│   │   ├── modules/             # Módulos reutilizáveis
│   │   │   ├── navigation.js   # Menu hamburger
│   │   │   ├── storage.js      # Gerenciamento de dados (localStorage)
│   │   │   ├── validation.js   # Validações de formulário
│   │   │   └── notification.js # Sistema de notificações
│   │   └── pages/              # Scripts específicos das páginas
│   │       ├── login.js
│   │       ├── register.js
│   │       ├── dashboard.js
│   │       ├── products.js
│   │       ├── create-product.js
│   │       ├── sales.js
│   │       ├── reports.js
│   │       └── scanner.js
│   ├── styles/                 # CSS modular
│   │   ├── base.css           # Estilos base e variáveis
│   │   ├── navbar.css         # Componentes de navegação
│   │   ├── components.css     # Componentes reutilizáveis
│   │   └── layout.css         # Layout e estrutura
│   ├── components/             # Componentes HTML
│   │   ├── header.html
│   │   └── footer.html
│   └── assets/                 # Recursos estáticos
│       └── icons/
└── README.md                   # Este arquivo
```

## Dependências

- **Chart.js**: Para gráficos e relatórios (CDN)
- **Poppins Font**: Fonte do Google Fonts (CDN)

Nenhuma dependência precisa ser instalada. O projeto funciona completamente no navegador.

## Recursos

- **Autenticação**: Sistema de login e registro com localStorage
- **Gerenciamento de Produtos**: Criar, listar, editar e excluir produtos
- **Sistema de Vendas**: Carrinho, checkout e registro de vendas
- **Relatórios**: Gráficos interativos de vendas, estoque e desempenho
- **Scanner**: Simular escaneamento de códigos de barras
- **Design Responsivo**: Interface otimizada para mobile e desktop

## Tecnologias

- HTML5
- CSS3
- JavaScript ES6+
- Chart.js (para gráficos)
- localStorage (para persistência de dados)

## Padronização de Código

- **JavaScript**: Módulos IIFE, padrão de nomeação camelCase
- **CSS**: Variáveis CSS, BEM naming convention, mobile-first
- **HTML**: Semântico, acessibilidade (ARIA labels)

## Notas

- Dados são armazenados apenas no `localStorage` do navegador
- Limpar dados do navegador removerá todos os dados do projeto
- O projeto é totalmente funcional sem servidor backend

## Licença

2025 - Sistema de Gerenciamento. Todos os direitos reservados.
