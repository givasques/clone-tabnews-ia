# clone-tabnews-ia

Clone do [TabNews](https://tabnews.com.br), feito como exercício do [curso.dev](https://curso.dev) e construído com a ajuda de agentes de IA.

## Stack

- **Next.js** com **Pages Router** (`pages/`), não o App Router
- **React**
- JavaScript (sem TypeScript)

As versões das dependências ficam fixas no `package.json`, sem `^` nem `~`. Instale sempre com `npm install --save-exact`.

## Comandos

- `npm install`: instala as dependências
- `npm run dev`: sobe o servidor de desenvolvimento em http://localhost:3000
- `npm run lint`: roda o ESLint no projeto
- `npm run format`: formata os arquivos com o Prettier
- `npm run format:check`: verifica se os arquivos estão formatados
- `npm test`: faz o build e roda os testes (precisa do banco no ar)
- `docker compose -f infra/compose.yaml up -d --wait`: sobe o Postgres local, com as credenciais do `.env.development`

## Ambiente de desenvolvimento

- O projeto roda no **GitHub Codespaces**. A porta **3000** é a do app.
- Outras portas encaminhadas (por exemplo, as do VS Code ou do Claude Code) são internas. Não mate esses processos.

## Convenções

- Escreva o **mínimo de código necessário** e siga as convenções oficiais do Next.js.
- Componentes de página são funções nomeadas, exportadas com `export default` no fim do arquivo.
- Mensagens de commit em português, no imperativo (ex.: "Adiciona página de login").
- Os commits vão direto para `main`.
- Toda rota (página ou API) precisa de um teste E2E em `tests/`, que acessa o servidor e o banco de verdade, sem mocks.
