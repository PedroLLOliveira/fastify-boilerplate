# 010 — Dev Container opcional para Clean TypeScript

## Problema

Quem gera o perfil `clean` precisa preparar o ambiente Node manualmente para desenvolver em um container. Um Dev Container opcional deve oferecer um ambiente pronto para usar e preservar o fluxo atual no host.

## Escopo

Perfil `clean` TypeScript sem persistência. O CLI oferece a flag `--devcontainer` e uma escolha no wizard personalizado. As duas entradas selecionam a mesma combinação.

## Critérios de aceite

- CA-001. Num diretório vazio, o `clean` gera `.devcontainer/devcontainer.json` somente com a opção habilitada. Pedir a opção para outro perfil resulta em erro antes de criar o diretório.
- CA-002. O app Clean gerado instala, passa lint, build e testes e responde a `GET /health` no host e dentro de um Dev Container real.
- CA-003. As dependências instaladas no host e no container ficam isoladas ao alternar entre os ambientes no mesmo projeto.
- CA-004. O README gerado ensina a abrir o Dev Container, e a matriz de suporte registra a combinação e seu E2E.

Origem: [issue #35](https://github.com/PedroLLOliveira/fastify-boilerplate/issues/35).
