# Aceite — Dev Container opcional para Clean TypeScript

| Critério | Verificação | Resultado |
|---|---|---|
| CA-001 | Evals `eval-clean.test.js` e `eval-clean-devcontainer.test.js` e simulação das respostas do wizard | O Clean gera `.devcontainer/devcontainer.json` com a flag ou com a confirmação no wizard. A opção vem desligada e é rejeitada para `modular` antes de criar a pasta. |
| CA-002 | Mesmo app gerado em pasta com espaços no Windows (Node 24.11.1) e em um Dev Container real (Node 22, Docker Desktop, Dev Container CLI 0.91.0) | Instalação, lint, build e `npm test` passaram nos dois ambientes. `GET /health` retornou HTTP 200 e `status: ok` pelo servidor compilado. |
| CA-003 | Verificação de `node_modules` pelo host e pelo usuário `node` no container | O Fastify instalado pelo `postCreateCommand` estava disponível no container. O arquivo de controle criado pelo host em `node_modules` ficou visível apenas no host. |
| CA-004 | Leitura do README gerado e checagem da matriz de suporte | As instruções de abertura aparecem no README somente com a opção ativa. A matriz lista `clean --devcontainer` e seu E2E. |

O E2E validou a configuração da porta 3000 e o endpoint dentro do container. O encaminhamento pela interface do VS Code não foi exercitado.

`npm test` passou no Windows com 8 testes unitários e 19 E2E. O lint após o build também passou em um app gerado com `eslint-prettier`. `npm pack --dry-run` confirmou a inclusão da capability no pacote.
