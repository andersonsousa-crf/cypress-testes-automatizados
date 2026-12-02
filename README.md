# Cypress - Automação de Testes E2E

Projeto de automação de testes funcionais e End-to-End (E2E) desenvolvido com **Cypress e JavaScript**, com o objetivo de validar os principais fluxos de uma aplicação de e-commerce.

O projeto contempla cenários de navegação pela vitrine, interação com produtos, carrinho de compras e finalização de pedidos.

## Tecnologias utilizadas

- **Cypress:** framework de automação de testes.
- **JavaScript:** linguagem utilizada no desenvolvimento dos testes.
- **Node.js:** ambiente de execução.
- **Page Object Model (POM):** organização e reutilização dos elementos e ações da página.

## Estrutura do projeto

```text
teste-local/
├── cypress/
│   ├── e2e/
│   │   ├── Checkoutc com conta criada.cy.js
│   │   └── vitrine.cy.js
│   ├── fixtures/
│   ├── page/
│   │   └── CheckoutPage.js
│   └── support/
│       ├── commands.js
│       └── e2e.js
├── .gitignore
├── cypress.config.js
├── package.json
└── package-lock.json
```

## Cenários automatizados

### Vitrine
- Navegação e interação com produtos.
- Seleção de produtos.
- Adição de produtos ao carrinho.
- Validação da quantidade de itens no carrinho.

### Checkout
- Preenchimento dos dados pessoais.
- Preenchimento dos dados de pagamento.
- Validação das informações do pedido.
- Finalização da compra.
- Validação da mensagem de confirmação e do pagamento aprovado.

## Organização dos testes

Foi utilizado o padrão **Page Object Model (POM)** para separar as ações e os elementos da página dos arquivos de especificação dos testes, facilitando a manutenção e a reutilização do código.

Também foram utilizados comandos personalizados do Cypress para otimizar ações recorrentes.

## Como executar o projeto

**1. Clonar o repositório**

```bash
git clone https://github.com/andersonsousa-crf/cypress-testes-automatizados
```

**2. Acessar a pasta**

```bash
cd cypress-testes-automatizados
```

**3. Instalar as dependências**

```bash
npm install
```

**4. Iniciar a aplicação**

A aplicação utilizada nos testes deve estar em execução localmente antes de iniciar a automação.

**5. Abrir o Cypress**

```bash
npx cypress open
```

Ou executar os testes pelo terminal:

```bash
npx cypress run
```

## Objetivo do projeto

Este projeto faz parte da minha jornada de desenvolvimento profissional em Quality Assurance (QA), com foco na prática de automação de testes, validação de fluxos críticos e aplicação de boas práticas de desenvolvimento de testes.

Desenvolvido por Anderson Sousa
