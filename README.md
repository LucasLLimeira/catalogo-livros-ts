# Catálogo de Livros (React + TypeScript)

Aplicação para listar, adicionar, remover e atualizar status de livros via API do crudcrud.

## Configuração da API

1. Gere sua URL em https://crudcrud.com.
2. Crie o arquivo `.env.local` na raiz do projeto.
3. Copie o conteúdo de `.env.example` e substitua os valores.

Exemplo:

```env
VITE_CRUDCRUD_API_BASE=https://crudcrud.com/api/SUA_CHAVE_UNICA
VITE_BOOKS_RESOURCE=livros
```

Observação: a chave do crudcrud expira. Se começar a retornar erro 400/404, gere uma nova e atualize o `.env.local`.

## Executar

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
