#language: pt

Funcionalidade: Login no site Automation Exercise
  Como um usuário cadastrado
  Quero realizar login no site
  Para acessar minha conta

  Contexto:
    Dado que estou na página de login

  Cenário: Login com credenciais válidas
    Quando preencho o email "teste@inmentrics.com.br"
    E preencho a senha "teste123"
    E clico no botão de login
    Então devo ver a mensagem "Logged in as"
    E devo ser redirecionado para a página inicial

  Cenário: Login com credenciais inválidas
    Quando preencho o email "emailerrado@teste.com"
    E preencho a senha "senhaerrada"
    E clico no botão de login
    Então devo ver a mensagem de erro "Your email or password is incorrect!"
    E devo permanecer na página de login

  Cenário: Login com campos vazios
    Quando clico no botão de login
    Então o campo de email deve ser obrigatório

  Cenário: Logout após login bem sucedido
    Quando preencho o email "teste@inmentrics.com.br"
    E preencho a senha "teste123"
    E clico no botão de login
    Então devo ver a mensagem "Logged in as"
    Quando clico no botão de logout
    Então devo ser redirecionado para a página de login
