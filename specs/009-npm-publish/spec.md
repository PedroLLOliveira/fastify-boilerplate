# 009 — Publicação automática no npm

Os mantenedores precisam publicar versões de `fastify-boilerplate` ao integrar uma mudança na `main` do repositório original. A versão em `package.json` determina o canal da publicação.

- CA-001. Um push na `main` de `PedroLLOliveira/fastify-boilerplate` com versão inédita inicia a publicação após as verificações do projeto.
- CA-002. Uma versão estável como `2.2.0` usa `latest`. Uma pré-release como `2.2.0-rc.1` usa `next`.
- CA-003. Uma versão que já existe no registro encerra o fluxo com sucesso e sem republicar. Erros na consulta ao registro interrompem o fluxo.
- CA-004. Somente o job de publicação recebe permissão OIDC. O mantenedor habilita o workflow como Trusted Publisher do pacote no npm.
