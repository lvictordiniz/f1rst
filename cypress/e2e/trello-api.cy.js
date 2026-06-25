/// <reference types="cypress" />

// =====================================================
// TESTE DE API - Trello
// GET /actions/:id
// Exibe o campo "name" da estrutura "list"
// Valida o status code da resposta
// =====================================================

describe('Trello API - GET Action', () => {

  const actionId = '592f11060f95a3d3d46a987a'
  const url = `https://api.trello.com/1/actions/${actionId}`

  it('Deve retornar status 200 e exibir o campo name da estrutura list', () => {
    cy.request({
      method: 'GET',
      url: url,
      qs: {
        // Adicione sua API Key e Token do Trello aqui
        key: 'dba84b51da13ca92f25c8e45055888ba',
        token: 'ATTAa97af00ce02b6b515a6d58dab0444d4396724cd3a805b78a6ac72cfdc973ff938FEBB16F'
      }
    }).then((response) => {

      // Valida o status code
      expect(response.status).to.eq(200)
      cy.log(`✅ Status Code: ${response.status}`)

      // Exibe o corpo completo da resposta
      cy.log('📦 Response Body:', JSON.stringify(response.body))

      // Valida que a estrutura "list" existe na resposta
      expect(response.body).to.have.property('data')
      expect(response.body.data).to.have.property('list')

      // Exibe o campo "name" da estrutura "list"
      const listName = response.body.data.list.name
      cy.log(`📋 Nome da Lista: ${listName}`)
      expect(listName).to.not.be.empty

    })
  })

  it('Deve retornar status 401 com credenciais inválidas', () => {
    cy.request({
      method: 'GET',
      url: url,
      qs: {
        key: 'key_invalida',
        token: 'token_invalido'
      },
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(401)
      cy.log(`❌ Status Code: ${response.status}`)
    })
  })

})
