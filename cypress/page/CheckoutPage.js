
class CheckoutPage {


dadosPessoais(firstName, lastName, address, number, cep, phone, email) {
  cy.get('#first-name').type(firstName);
  cy.get('#last-name').type(lastName);
  cy.get('#address').type(address);
  cy.get('#number').type(number);
  cy.get('#cep').type(cep);
  cy.get('#phone').type(phone);
  cy.get('#email').type(email);
}

dadosDePagamento(cardNumber, cardExpiry, cardCvc) {
  cy.get('#payment-card').click();
  cy.get('#card-number').type(cardNumber);
  cy.get('#card-expiry').type(cardExpiry);
  cy.get('#card-cvc').type(cardCvc);
}

finalizarPedido() {
  cy.get('#terms').check();
  cy.get('.btn').click();
}

}
export default CheckoutPage;
