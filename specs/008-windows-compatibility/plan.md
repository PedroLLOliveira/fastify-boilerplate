# Plano técnico — Compatibilidade dos testes com Windows

- Resolver os arquivos de teste antes de passar os argumentos ao Node. Compartilhar o executor de processos entre as evals, com argumentos separados para Node e Docker e limpeza da árvore de processos no Windows. Preservar a verificação de SIGTERM no Unix.
- Gerar um script de entrada por trait de testes. Configurar o ambiente em JavaScript e executar o runner com as dependências já declaradas pelo trait.
- Converter os caminhos de migrations Kysely em URLs de arquivo antes da importação dinâmica, inclusive em volumes com letra no Windows.
- Normalizar LF e CRLF ao comparar a matriz e documentar os comandos e requisitos do ambiente local.

Referências locais: [contrato do gerador](../../docs/architecture/generator-contract.md) e [estratégia de testes](../../docs/quality/test-strategy.md). Referência de plataforma: [processos filhos no Node.js](https://nodejs.org/api/child_process.html).
