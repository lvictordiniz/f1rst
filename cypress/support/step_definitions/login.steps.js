import { Given, When, Then, Before } from '@badeball/cypress-cucumber-preprocessor'

Before({ tags: '@logout' }, () => {
  cy.visit('/logout')
})

Given('que estou na página de login', () => {
  cy.visit('/login')
})

When('preencho o email {string}', (email) => {
  cy.get('[data-qa="login-email"]').should('be.visible').type(email)
})

When('preencho a senha {string}', (senha) => {
  cy.get('[data-qa="login-password"]').should('be.visible').type(senha)
})

When('clico no botão de login', () => {
  cy.get('[data-qa="login-button"]').click()
})

When('clico no botão de logout', () => {
  cy.get('a[href="/logout"]').click()
})

Then('devo ver a mensagem {string}', (mensagem) => {
  cy.contains(mensagem).should('be.visible')
})

Then('devo ser redirecionado para a página inicial', () => {
  cy.url().should('eq', 'https://www.automationexercise.com/')
})

Then('devo ver a mensagem de erro {string}', (mensagem) => {
  cy.contains(mensagem).should('be.visible')
})

Then('devo permanecer na página de login', () => {
  cy.url().should('include', '/login')
})

Then('o campo de email deve ser obrigatório', () => {
  cy.get('[data-qa="login-email"]').then(($input) => {
    expect($input[0].validationMessage).to.not.be.empty
  })
})

Then('devo ser redirecionado para a página de login', () => {
  cy.url().should('include', '/login')
})