#language: pt

Funcionalidade: Busca de produto no site Automation Exercise
  Como um usuário do site
  Quero buscar produtos pelo nome
  Para encontrar o que desejo comprar

  Contexto:
    Dado que estou na página de produtos

  Cenário: Busca com resultado encontrado
    Quando busco pelo produto "Tops"
    Então devo ver a seção "Searched Products"
    E devo ver pelo menos 1 produto listado

  Cenário: Busca sem resultado
    Quando busco pelo produto "xyzprodutoinexistente999"
    Então devo ver a seção "Searched Products"
    E não devo ver nenhum produto listado

  Cenário: Verificar página de detalhes do produto
    Quando busco pelo produto "Dress"
    E clico em visualizar o primeiro produto
    Então devo estar na página de detalhes do produto
    E devo ver o nome do produto
    E devo ver o preço do produto
    E devo ver o botão de adicionar ao carrinho

  Cenário: Busca com campo vazio
  Quando clico no botão de busca sem preencher o campo
  Então deve exibir todos os produtos
