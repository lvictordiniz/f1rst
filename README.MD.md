# Cypress BDD - Automation Exercise

Projeto de testes automatizados E2E utilizando **Cypress** com **BDD (Behavior Driven Development)** através do **Cucumber**, aplicado ao site [Automation Exercise](https://www.automationexercise.com/).

\---

## Tecnologias utilizadas

* [Node.js](https://nodejs.org/) v18+
* [Cypress](https://www.cypress.io/) v13
* [Cucumber Preprocessor](https://github.com/badeball/cypress-cucumber-preprocessor)
* Linguagem: JavaScript
* Formato dos testes: Gherkin (português)

\---

## Pré-requisitos

Antes de começar, certifique-se de ter instalado:

* **Node.js** — [https://nodejs.org/](https://nodejs.org/)
* **Git Bash** ou outro terminal de sua preferência
* **VS Code** (recomendado) — [https://code.visualstudio.com/](https://code.visualstudio.com/)

\---

## Instalação do ambiente

### 1\. Clone ou extraia o projeto

Se recebeu o projeto como `.zip`, extraia em uma pasta de sua preferência. Exemplo:

```
C:\\\\projetos\\\\cypress-bdd\\\\
```

### 2\. Acesse a pasta do projeto pelo terminal

```bash
cd /c/projetos/cypress-bdd
```

### 3\. Instale as dependências

```bash
npm install
```

### 4\. Instale o binário do Cypress

```bash
./node\\\_modules/.bin/cypress install
```

> Se travar na descompactação, baixe manualmente em:
> `https://download.cypress.io/desktop/13.17.0?platform=win32\\\&arch=x64`
> e extraia em:
> `C:\\\\Users\\\\<seu-usuario>\\\\AppData\\\\Local\\\\Cypress\\\\Cache\\\\13.17.0\\\\Cypress\\\\`

### 5\. Verifique se o Cypress foi instalado corretamente

```bash
./node\\\_modules/.bin/cypress verify
```

\---

## Configuração das credenciais

2
Os testes de **login** e **checkout** exigem uma conta cadastrada no site, caso o email: victor@teste.com.br e a  senha: Teste123 disponibilizados não funcione crie uma conta nova.

Crie sua conta em: [https://www.automationexercise.com/login](https://www.automationexercise.com/login) → **New User Signup!**

Após criar a conta, abra os arquivos abaixo e substitua as credenciais:

**`cypress/e2e/features/login.feature`**

```gherkin
Quando preencho o email "victor@teste.com.br"   ← seu e-mail
E preencho a senha "Teste123"               ← sua senha
```

**`cypress/e2e/features/carrinho.feature`**

```gherkin
Dado que estou logado com "seuemail@teste.com" e "suasenha123"
```

\---

## Estrutura do projeto

```
cypress-bdd/
├── cypress/
│   ├── e2e/
│   │   └── features/
│   │       ├── login.feature         ← cenários de login em Gherkin
│   │       ├── busca.feature         ← cenários de busca em Gherkin
│   │       └── carrinho.feature      ← cenários de carrinho em Gherkin
│   └── support/
│       ├── step\\\_definitions/
│       │   ├── login.steps.js        ← implementação dos steps de login
│       │   ├── busca.steps.js        ← implementação dos steps de busca
│       │   └── carrinho.steps.js     ← implementação dos steps de carrinho
│       ├── commands.js               ← comandos customizados reutilizáveis
│       └── e2e.js                    ← arquivo de suporte global
├── cypress.config.js                 ← configurações do Cypress
└── package.json                      ← dependências e scripts
```

\---

## Executando os testes

### Interface gráfica (recomendado para desenvolvimento)

```bash
npx cypress open
```

1. Selecione **E2E Testing**
2. Escolha o navegador (**Electron** ou **Chrome**)
3. Clique no arquivo de teste desejado

### Linha de comando (headless)

```bash
# Todos os testes
npx cypress run

# Apenas login
npx cypress run --spec cypress/e2e/features/login.feature

# Apenas busca
npx cypress run --spec cypress/e2e/features/busca.feature

# Apenas carrinho
npx cypress run --spec cypress/e2e/features/carrinho.feature
```

\---

## Cenários cobertos

### Login (`login.feature`)

|Cenário|Descrição|
|-|-|
|Login com credenciais válidas|Verifica login bem-sucedido|
|Login com credenciais inválidas|Valida mensagem de erro|
|Login com campos vazios|Valida obrigatoriedade do campo|
|Logout após login|Verifica redirecionamento após logout|

### Busca de Produto (`busca.feature`)

|Cenário|Descrição|
|-|-|
|Busca com resultado encontrado|Verifica produtos retornados|
|Busca sem resultado|Verifica ausência de produtos|
|Verificar página de detalhes|Valida informações do produto|
|Busca com campo vazio|Verifica comportamento sem termo|

### Carrinho e Checkout (`carrinho.feature`)

|Cenário|Descrição|
|-|-|
|Adicionar 1 produto ao carrinho|Valida produto e quantidade|
|Adicionar 2 produtos ao carrinho|Valida múltiplos itens|
|Validar produtos no checkout|Valida resumo na tela de pagamento|
|Remover produto do carrinho|Valida remoção e carrinho vazio|

\---

## Comandos customizados disponíveis

|Comando|Descrição|
|-|-|
|`cy.login(email, senha)`|Realiza login completo|
|`cy.buscarProduto(termo)`|Busca um produto pelo nome|
|`cy.adicionarAoCarrinho(posicao)`|Adiciona produto pelo índice|
|`cy.irParaCarrinho()`|Navega para a página do carrinho|
|`cy.fecharModal()`|Fecha o modal de confirmação|
|`cy.limparCarrinho()`|Remove todos os produtos do carrinho|

\---

## Observações

* O site [Automation Exercise](https://www.automationexercise.com/) pode apresentar instabilidade ocasional (erro 503). Aguarde alguns minutos e tente novamente.

