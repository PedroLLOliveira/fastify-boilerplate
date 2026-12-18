# Aceite — Publicação automática no npm

| Critério | Verificação | Resultado |
|---|---|---|
| CA-001 | Validação do workflow com actionlint 1.7.12 e execução local dos comandos de verificação em Ubuntu, Node 24 e Docker | Matriz em dia, 24 testes aprovados e 50 arquivos no pacote simulado. A sintaxe `concurrency.queue` foi conferida na documentação do GitHub porque essa versão do actionlint ainda não a reconhece. |
| CA-002 | Testes do planejador com versões estável e pré-release inéditas | Seleção de `latest` e `next`, respectivamente. |
| CA-003 | Testes de versão existente, erro do registro e SemVer inválida. Consulta ao registro público para `2.1.1` | A versão existente foi ignorada. Os erros interromperam o planejador. |
| CA-004 | Revisão das permissões do workflow e das instruções de ativação | OIDC restrito ao job `publish`. A publicação real depende da integração na `main` original e da configuração de [Trusted Publishing](../../docs/operations/release-compatibility.md#ativação-no-npm). |
