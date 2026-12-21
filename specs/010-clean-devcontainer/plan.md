# Plano técnico — Dev Container opcional para Clean TypeScript

- Compor uma variante do manifesto `clean` com a capability de infraestrutura. Manter os scripts, arquivos de teste e dependências da variante base.
- Usar uma imagem oficial Dev Containers com Node 22, usuário `node`, encaminhamento da porta 3000 e instalação no `postCreateCommand`. Montar `node_modules` em volume próprio para isolar as dependências de cada ambiente.
- Fazer o ESLint gerado ignorar `dist/`, pois os dois ambientes compartilham o workspace e podem encontrar o build da execução anterior.
- Derivar a seção do README gerado da presença de `.devcontainer/devcontainer.json`. Registrar a opção na matriz gerada e atualizar o exemplo Clean.
- Estender os E2E com geração em diretório temporário, execução no host e dentro do container usando o CLI de referência. Usar uma versão exata do CLI compatível com os Nodes 20 e 22 do CI.

[Contrato do gerador](../../docs/architecture/generator-contract.md) · [Fontes técnicas](../../docs/references/sources.md)
