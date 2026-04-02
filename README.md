# 📘 Intranet Distrimed - Documentação

## 🧩 Visão Geral

Este projeto consiste em uma aplicação front-end desenvolvida em Vue.js 3 com o objetivo de gerenciar o cadastro de clientes.

A aplicação simula um sistema real utilizando `localStorage` como persistência de dados, estando preparada para futura integração com um backend em Node.js.

---

## 🚀 Funcionalidades

- ✅ Cadastro de clientes
- ✅ Listagem de clientes
- ✅ Visualização de detalhes
- ✅ Edição de dados
- ✅ Exclusão com confirmação
- ✅ Navegação entre telas (Vue Router)

---

## 🛠️ Tecnologias Utilizadas

- Vue.js 3 (Composition API)
- Vue Router
- JavaScript (ES6+)
- CSS3
- LocalStorage (simulação de banco de dados)

---

## 📂 Estrutura do Projeto

```
src/
│
├── assets/
│   └── main.css
│
├── components/
│   ├── PaginaInicial.vue
│   ├── CadastroCliente.vue
│   ├── ListaClientes.vue
│   ├── DetalheCliente.vue
│   ├── EditarCliente.vue
│   └── TheNav.vue
│
├── utils/
│   └── clientes.js
│
├── router/
│   └── index.js
│
├── App.vue
└── main.js
```

---

## 🔁 Fluxo da Aplicação

1. Usuário acessa a tela inicial
2. Pode cadastrar um novo cliente
3. Os clientes são exibidos em formato de lista (cards)
4. Ao clicar em um cliente:
   - Visualiza os detalhes
   - Pode editar
   - Pode excluir

5. Dados são persistidos no navegador via localStorage

---

## 💾 Persistência de Dados

A aplicação utiliza o `localStorage` como banco de dados local:

```js
localStorage.setItem("clientes", JSON.stringify(lista));
```

📌 Isso permite simular um CRUD real sem necessidade de backend.

---

## 🔌 Integração com Backend (Futuro)

O sistema está preparado para integração com API REST.

Para isso, basta substituir:

```js
getClientes();
salvarClientes();
```

por chamadas HTTP usando `fetch` ou `axios`.

Exemplo:

```js
fetch("/api/clientes");
```

---

## ⚠️ Validações Implementadas

- Campos obrigatórios (Nome, Email, CNPJ)
- Bloqueio de envio com campos vazios
- Confirmação antes de exclusão

---

## 🎯 Objetivo do Projeto

Este projeto foi desenvolvido com foco em:

- Demonstrar domínio de Vue.js 3
- Implementar um CRUD completo
- Aplicar boas práticas de organização
- Simular um sistema pronto para produção

- Segue link do deploy: https://inovation-project.vercel.app/

---

## 👨‍💻 Autor

Erick Martins - Assistente de TI

---
