import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'

Given('que estou na página de produtos', () => {
  cy.visit('/products')
})

When('busco pelo produto {string}', (termo) => {
  cy.buscarProduto(termo)
})

When('clico em visualizar o primeiro produto', () => {
  cy.get('.choose a').first().click()
})

When('clico no botão de busca sem preencher o campo', () => {
  cy.get('#submit_search').click()
})

Then('devo ver a seção {string}', (secao) => {
  cy.contains(secao).should('be.visible')
})

Then('devo ver pelo menos 1 produto listado', () => {
  cy.get('.productinfo').should('have.length.greaterThan', 0)
})

Then('não devo ver nenhum produto listado', () => {
  cy.get('.productinfo').should('have.length', 0)
})

Then('devo estar na página de detalhes do produto', () => {
  cy.url().should('include', '/product_details/')
})

Then('devo ver o nome do produto', () => {
  cy.get('.product-information h2').should('be.visible')
})

Then('devo ver o preço do produto', () => {
  cy.get('.product-information span span').should('be.visible')
})

Then('devo ver o botão de adicionar ao carrinho', () => {
  cy.get('button.cart').should('be.visible')
})

Then('o campo de busca deve ser obrigatório', () => {
  cy.get('#search_product').then(($input) => {
    expect($input[0].validationMessage).to.not.be.empty
  })
})

Then('deve exibir todos os produtos', () => {
  cy.url().should('include', 'search=')
  cy.get('.productinfo').should('have.length.greaterThan', 0)
})