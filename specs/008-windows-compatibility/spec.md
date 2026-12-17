# 008 — Compatibilidade dos testes com Windows

Mantenedores e usuários precisam executar os testes em um checkout ou app gerado cujo caminho tenha espaços e acentos. No Windows nativo, o executor das evals divide esse caminho, os scripts gerados dependem da sintaxe de shell Unix e a matriz rejeita arquivos com CRLF.

## Critérios de aceite

- CA-001. `npm run test:e2e` executa todos os perfis a partir de um checkout com espaços. Os testes de PostgreSQL usam o Docker Compose e os servidores das avaliações são encerrados.
- CA-002. Em apps gerados com `node:test` ou Vitest, `npm test` executa os testes com `NODE_ENV=test` no Windows. Os argumentos do runner continuam disponíveis.
- CA-003. `npm run docs:support-matrix:check` aceita a mesma matriz com LF ou CRLF e continua a detectar diferenças de conteúdo.

As opções públicas do CLI e a matriz de perfis são preservadas.
