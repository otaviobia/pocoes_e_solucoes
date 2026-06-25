# SCC0219 - Atividade Prática 2

**Autor:** Otávio Biagioni Melo (NUSP: 15482604)

## Escopo do Projeto

Sistema desenvolvido para a loja "Poções e Soluções".

* **Web Service (Backend):** Fornece rotas para cadastrar, listar e remover poções.
* **Página de Administração:** Interface para executar cadastro, listagem e remoção de produtos.
* **Site do Comprador:** Apresenta descrição da loja, histórico, informações de contato e lista de produtos.
* **Exibição de Produtos:** Cada item exibe nome, imagem, descrição, preço e botão "Comprar".
* **Banco de Dados:** Construído com SQLite em memória via Sequelize.

---

## Instruções de Execução

O projeto exige a execução de dois terminais simultâneos.

### Backend

1. Acesse o diretório do backend.
2. Instale as dependências:
    ```bash
    npm install
    ```
3. Inicie o servidor:
    ```bash
    node index.js
    ```

### Frontend

1. Acesse o diretório do frontend.
2. Instale as dependências:
    ```bash
    npm install
    ```
3. Inicie a interface:
    ```bash
    npm run dev
    ```