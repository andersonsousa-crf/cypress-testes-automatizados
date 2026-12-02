
import { faker } from '@faker-js/faker';
import CheckoutPage from "../page/CheckoutPage";

const checkoutPage = new CheckoutPage();

describe('Checkout com conta criada', () => {

  beforeEach(() => {
    cy.visit('/');
  })

  it('Fazer o checkout com conta criada', () => {

    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const address = faker.location.streetAddress();
    const number = faker.number.int({ min: 1, max: 9999 }).toString();
    const cep = faker.string.numeric(8);
    const phone = faker.string.numeric(11);
    const email = faker.internet.email();


    cy.contains('Moletom com capuz').click();
    cy.get('#add-to-cart').click();
    cy.get('#cart-count').should('contain', '1');
    cy.get(':nth-child(2) > .nav-link').click();
    cy.get('#totals > .btn').click();
//Dados pessoais
checkoutPage.dadosPessoais(firstName, lastName, address, number, cep, phone, email);

cy.get('#create-account').click();
cy.get('#password').type('Senha123!');
cy.get('#confirm-password')
  .should('be.visible')
  .type('Senha123!')
  .should('have.value', 'Senha123!');

  // Dados de pagamento
  checkoutPage.dadosDePagamento(
    '4111111111111111', '12/25', '123'
  );

  // Finalizar pedido
  checkoutPage.finalizarPedido();

// Validar confirmação do pedido
cy.contains('STATUS DO PEDIDO').should('be.visible');

// Validar nome gerado pelo Faker
cy.contains(`Obrigado pelo seu pedido ${firstName}.`)
  .should('be.visible');

cy.contains('ID do Pedido:').should('be.visible');
cy.contains('Pagamento aprovado').should('be.visible');
cy.contains('Agradecemos a sua preferência!').should('be.visible');
  });

});
