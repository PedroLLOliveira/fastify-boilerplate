# Release e compatibilidade

## Política de versões

- Adotar semver para o pacote público.
- Breaking changes de CLI, profile, layout gerado ou versões mínimas de Node/Fastify exigem major ou política de migração equivalente.
- Usar sufixos como `-beta.1` ou `-rc.1` para validar pré-releases no canal `next`
  antes de promover uma versão estável.

## Publicação automática no npm

O workflow [Publish to npm](../../.github/workflows/publish-npm.yml) roda a cada push
na `main` de `PedroLLOliveira/fastify-boilerplate`, inclusive ao fazer merge de um PR.
A versão em `package.json` define a publicação.

Para publicar uma versão, atualize o campo `version` em `package.json`.
PRs que só integram mudanças podem manter a versão publicada. O workflow
escolhe o canal pela versão ao receber o push na `main`.

| Exemplo de versão | Canal no npm | Instalação |
|---|---|---|
| `2.2.0` | `latest` | `npm install fastify-boilerplate` |
| `2.2.0-rc.1` | `next` | `npm install fastify-boilerplate@next` |

Mantenha o canal `next` durante as iterações de pré-release. Para promover uma
pré-release, versione o pacote com o número estável e integre essa mudança na
`main`. Se a versão já existir, o workflow termina sem republicá-la. Versões
inéditas passam pela checagem da matriz, pela suíte completa e por
`npm pack --dry-run` antes da publicação.

### Ativação no npm

Um mantenedor deve configurar um Trusted Publisher do pacote `fastify-boilerplate`
nas configurações do npm. Selecione **GitHub Actions** e informe estes valores.

| Campo | Valor |
|---|---|
| Organization or user | `PedroLLOliveira` |
| Repository | `fastify-boilerplate` |
| Workflow filename | `publish-npm.yml` |
| Environment name | Em branco |
| Allowed actions | Habilitar publicação direta com `npm publish` |

O job de publicação usa OIDC com credenciais temporárias e os jobs de
verificação têm acesso de leitura. Se o primeiro push com versão inédita
ocorrer antes de configurar o npm, ajuste o Trusted Publisher e reexecute o
workflow com falha. [Trusted Publishing no npm](https://docs.npmjs.com/trusted-publishers/)

## Política de Node

Projetos gerados devem suportar apenas versões Node em Active LTS ou Maintenance LTS. Na data de consulta, Node 24 e Node 22 aparecem como LTS; Node 20 está EOL. Ver [F-NODE-RELEASES].

## Checklist pré-release

- [ ] matriz de profiles verdes;
- [ ] lockfile e catálogo de dependências atualizados;
- [ ] changelog e migration guide revisados;
- [ ] pacote verificado antes de publicação;
- [ ] documentação não anuncia profile experimental como suportado;
- [ ] revisão humana de publicação aprovada.

## Compatibilidade da app gerada

O repositório deve publicar, por release, uma tabela com:

- versão do generator;
- versões de Node/Fastify/TypeScript suportadas;
- profiles suportados;
- dependências de persistência;
- breaking changes;
- caminho de upgrade.
