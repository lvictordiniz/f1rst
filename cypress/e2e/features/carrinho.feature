#language: pt

Funcionalidade: Carrinho e Checkout no site Automation Exercise
  Como um usuário do site
  Quero adicionar produtos ao carrinho
  Para validá-los na tela de pagamento

@carrinho
  Cenário: Adicionar um produto ao carrinho e validar
    Dado que estou na página de produtos
    Quando adiciono o primeiro produto ao carrinho
    E clico em visualizar o carrinho
    Então devo estar na página do carrinho
    E devo ver 1 produto no carrinho
    E o produto deve ter quantidade 1

@carrinho
  Cenário: Adicionar dois produtos ao carrinho
    Dado que estou na página de produtos
    Quando adiciono o primeiro produto ao carrinho
    E fecho o modal de confirmação
    E adiciono o segundo produto ao carrinho
    E clico em visualizar o carrinho
    Então devo estar na página do carrinho
    E devo ver 2 produtos no carrinho

@checkout
  Cenário: Validar produtos na tela de checkout
    Dado que estou logado com "teste@inmentrics.com.br" e "teste123"
    E que estou na página de produtos
    Quando adiciono o primeiro produto ao carrinho
    E clico em visualizar o carrinho
    Então devo estar na página do carrinho
    E devo ver 1 produto no carrinho
    Quando clico em prosseguir para o checkout
    Então devo estar na página de checkout
    E devo ver o endereço de entrega

@carrinho
  Cenário: Remover produto do carrinho
    Dado que estou na página de produtos
    Quando adiciono o primeiro produto ao carrinho
    E clico em visualizar o carrinho
    Então devo estar na página do carrinho
    Quando removo o produto do carrinho
    Então o carrinho deve estar vazio
