import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'

Given('que estou logado com {string} e {string}', (email, senha) => {
  cy.login(email, senha)
})


When('adiciono o primeiro produto ao carrinho', () => {
  cy.adicionarAoCarrinho(0)
})

When('adiciono o segundo produto ao carrinho', () => {
  cy.adicionarAoCarrinho(1)
})

When('fecho o modal de confirmação', () => {
  cy.fecharModal()
})

When('clico em visualizar o carrinho', () => {
  cy.irParaCarrinho()
})

When('clico em prosseguir para o checkout', () => {
  cy.get('.btn.btn-default.check_out').click()
})

When('removo o produto do carrinho', () => {
  cy.get('.cart_quantity_delete').first().click()
})

Then('devo estar na página do carrinho', () => {
  cy.url().should('include', '/view_cart')
})

Then('devo ver {int} produto no carrinho', (quantidade) => {
  cy.get('#cart_info_table tbody tr').should('have.length', quantidade)
})

Then('devo ver {int} produtos no carrinho', (quantidade) => {
  cy.get('#cart_info_table tbody tr').should('have.length', quantidade)
})

Then('o produto deve ter quantidade 1', () => {
  cy.get('.cart_quantity button').first().should('have.text', '1')
})

Then('devo estar na página de checkout', () => {
  cy.url().should('include', '/checkout')
})

Then('devo ver o endereço de entrega', () => {
  cy.get('#address_delivery').should('be.visible')
})

Then('devo ver o resumo do pedido com {int} produto', (quantidade) => {
  cy.get('#cart_info tbody tr').should('have.length', quantidade)
})

Then('o carrinho deve estar vazio', () => {
  cy.get('#empty_cart').should('be.visible')
})
