# Aceite — Compatibilidade dos testes com Windows

| Critério | Evidência no Windows nativo | Resultado |
|---|---|---|
| CA-001 | `npm test` no checkout com espaços e acentos, usando Node 24.11.1 e Docker Desktop | 18 testes passaram, incluindo a geração dos sete perfis e as migrations de Kysely e Sequelize. |
| CA-002 | Evals do perfil `minimal` com `node:test` e Vitest no Node 20.20.2 e no Node 24.11.1 | Os dois runners executaram `npm test` com `NODE_ENV=test` e encontraram um arquivo de teste com espaços no nome. |
| CA-003 | `npm run docs:support-matrix:check` no checkout CRLF e em um diretório temporário com cópias LF, CRLF e conteúdo modificado | LF e CRLF passaram. A diferença de conteúdo retornou código 1. |

No Windows, as evals encerram a árvore de processos do servidor. Nos sistemas Unix, elas continuam verificando o encerramento após SIGTERM. O README registra os requisitos de Docker Compose para os perfis PostgreSQL e a adaptação de apps gerados anteriormente.
