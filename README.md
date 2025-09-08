# Rick and Morty SPA

Uma **Single Page Application (SPA)** desenvolvida em **Vue 3 (Composition API)** com **TypeScript**, **Vuetify** e **Pinia**, consumindo a [Rick and Morty API](https://rickandmortyapi.com/api).
O objetivo é demonstrar boas práticas de organização de código inspiradas em **DDD (Domain-Driven Design)** e modularização por features.

---

## Estrutura de pastas
```
├───app
│   ├───components
│   ├───router
│   └───stores
├───modules
│   ├───characters
│   │   ├───domain
│   │   ├───infrastructure
│   │   ├───presentation
│   │   │   ├───components
│   │   │   └───pages
│   │   │       └───assets
│   │   └───store
│   └───episodes
│       ├───domain
│       ├───infrastructure
│       ├───presentation
│       │   ├───components
│       │   └───pages
│       └───store
└───shared
```

## ✨ Funcionalidades

- Listagem de personagens com:
  - Paginação
  - Busca por nome
  - Filtro por status e gênero
- Detalhes de cada personagem em rota dinâmica
- Favoritos persistidos em **localStorage**
- Listagem de episódios com:
  - Paginação
  - Busca por nome
- Tratamento de erros e feedback visual (loading / error states)
- Header com navegação entre páginas

---

## 🚀 Como rodar o projeto em desenvolvimento
Clone o repositorio: 
```
git clone https://github.com/Luizerz/rick-and-morty-spa.git
cd rick-morty-vue
```
****
```
npm run dev
```
ou
```sh
pnpm run dev
```
