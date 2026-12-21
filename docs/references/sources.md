# Catálogo de fontes técnicas

> Data de consulta: 2026-07-06. Fontes primárias devem ser preferidas para comportamento de framework e tooling. Links devem ser revisados em releases maiores.

| ID | Fonte | Uso no projeto |
|---|---|---|
| F-SPECKIT | [GitHub Spec Kit](https://github.com/github/spec-kit) | processo constitution → specify → plan → tasks → implement → converge; artefatos `specs/` |
| F-AGENT-SKILLS | [Agent Skills](https://agentskills.io/home) | formato `SKILL.md`, progressive disclosure, skills portáveis |
| F-FASTIFY-PLUGINS | [Fastify Plugins](https://fastify.dev/docs/latest/Reference/Plugins/) | `register`, encapsulamento, `fastify-plugin`, composição |
| F-FASTIFY-VALIDATION | [Fastify Validation and Serialization](https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/) | JSON Schema, validação de request e serialização de resposta |
| F-FASTIFY-TESTING | [Fastify Testing](https://fastify.dev/docs/latest/Guides/Testing/) | `app.inject()` e padrões de teste de aplicação Fastify |
| F-NODE-RELEASES | [Node.js Releases](https://nodejs.org/en/about/previous-releases) | política de usar versões LTS/maintenance LTS em produção |
| F-NODE-CHILD-PROCESS | [Node.js Child Process](https://nodejs.org/api/child_process.html) | execução de comandos e comportamento dos sinais no Windows |
| F-NODE-TEST-CLI | [Node.js 20 Test Runner](https://nodejs.org/download/release/v20.0.0/docs/api/test.html) | execução de testes a partir de caminhos explícitos |
| F-NPM-TRUSTED-PUBLISHERS | [npm Trusted Publishing](https://docs.npmjs.com/trusted-publishers/) | autenticação OIDC e configuração do publicador no GitHub Actions |
| F-NPM-DIST-TAGS | [npm dist-tags](https://docs.npmjs.com/cli/v11/commands/npm-dist-tag/) | canais `latest` e `next` para versões publicadas |
| F-GITHUB-ACTIONS-CONCURRENCY | [GitHub Actions workflow concurrency](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency) | fila de publicações na `main` |
| F-VSCODE-DEVCONTAINERS | [Create a Dev Container](https://code.visualstudio.com/docs/devcontainers/create-dev-container) | configuração, instalação e portas do Dev Container |
| F-VSCODE-DEVCONTAINERS-VOLUMES | [Improve disk performance](https://code.visualstudio.com/remote/advancedcontainers/improve-performance) | volume para isolar `node_modules` e permissões do usuário |
| F-DEVCONTAINERS-CLI | [Dev Container CLI](https://github.com/devcontainers/cli) | execução das evals em um Dev Container real |
| F-REPO-HISTORY | [fastify-boilerplate](https://github.com/PedroLLOliveira/fastify-boilerplate) | baseline, histórico de migração (v1 removida em v2.1.0, ver ADR-004) e rastreabilidade de decisões |

## Regra de atualização

Quando uma mudança depender de API ou versão nova, adicione uma fonte ou atualize a data de consulta. Não promova um comportamento de framework a padrão do boilerplate sem registrar a decisão local em ADR quando existir mais de uma opção válida.
