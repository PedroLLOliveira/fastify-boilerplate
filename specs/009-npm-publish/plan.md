# Plano técnico — Publicação automática no npm

- Consultar a versão exata no registro público antes dos testes e novamente antes da publicação. Uma resposta 404 habilita a publicação. Outros erros interrompem o fluxo.
- Validar a matriz, executar a suíte completa e revisar a listagem de `npm pack --dry-run` em um job de leitura. Publicar do mesmo commit com credenciais de curta duração e scripts de ciclo de vida desabilitados.
- Enfileirar pushes do repositório original para serializar publicações. Usar o canal estável do npm ou passar `--tag next` para pré-releases.

Referências em [release e compatibilidade](../../docs/operations/release-compatibility.md) e [catálogo de fontes](../../docs/references/sources.md).
