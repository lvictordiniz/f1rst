// =====================================================
// CUSTOM COMMANDS - Comandos reutilizáveis
// =====================================================

// Ignorar erros não tratados da aplicação
Cypress.on('uncaught:exception', (err, runnable) => {
  return false
})

// Realiza login no site
Cypress.Commands.add('login', (email, senha) => {
  cy.visit('/login')
  cy.get('[data-qa="login-email"]').should('be.visible').type(email)
  cy.get('[data-qa="login-password"]').should('be.visible').type(senha)
  cy.get('[data-qa="login-button"]').click()
  cy.get('a').contains('Logged in as').should('be.visible')
})

// Realiza busca de produto
Cypress.Commands.add('buscarProduto', (termo) => {
  cy.get('#search_product').should('be.visible').type(termo)
  cy.get('#submit_search').click()
})

// Adiciona produto ao carrinho pela posição (0 = primeiro, 1 = segundo...)
Cypress.Commands.add('adicionarAoCarrinho', (posicao = 0) => {
  cy.get('.product-image-wrapper').eq(posicao).scrollIntoView()
  cy.get('.product-image-wrapper').eq(posicao).trigger('mouseover', { force: true })
  cy.wait(1000)
  cy.get('.product-image-wrapper').eq(posicao).within(() => {
    cy.get('.add-to-cart').first().click({ force: true })
  })
  cy.wait(2000)
})

// Navega para o carrinho
Cypress.Commands.add('irParaCarrinho', () => {
  cy.visit('/view_cart')
})

// Fecha o modal de confirmação
Cypress.Commands.add('fecharModal', () => {
  cy.get('body').then(($body) => {
    if ($body.find('[data-dismiss="modal"]:visible').length > 0) {
      cy.get('[data-dismiss="modal"]').click()
      cy.wait(1000)
    }
  })
})

// Limpa todos os produtos do carrinho
Cypress.Commands.add('limparCarrinho', () => {
  cy.visit('/view_cart')
  cy.get('body').then(($body) => {
    if ($body.find('.cart_quantity_delete').length > 0) {
      cy.get('.cart_quantity_delete').first().click({ force: true })
      cy.wait(1000)
      cy.limparCarrinho()
    }
  })
})
 
// Verifica quantidade do produto no carrinho
Cypress.Commands.add('verificarQuantidadeProduto', (posicao = 0, quantidade = 1) => {
  cy.get('.cart_quantity').eq(posicao).should('contain', quantidade)
})