# Exemplo — Clean Architecture

> **Estado real vs. este documento**: o profile `clean` gerado hoje só tem `/health` (ver nota em
> `docs/architecture/clean.md`), com pastas `core/useCases/` e `infrastructure/web/...` — não a
> estrutura `domain/`/`application/`/`infra/`/`main/` abaixo. O CRUD de `users` é design-alvo para
> quando o profile ganhar uma capability de persistência — ainda não existe.

## Executar o exemplo gerado

```bash
npx fastify-boilerplate --profile clean --projectName clean-app --devcontainer
```

Abra a pasta `clean-app` no VS Code com Docker ativo e a extensão **Dev Containers**
instalada. Na paleta de comandos, execute **Dev Containers: Reopen in Container**.
Depois da instalação automática das dependências, rode `npm run dev` no terminal
do container e teste `http://localhost:3000/health`. O container usa um volume
próprio para `node_modules`.

Para desenvolver no host, rode `npm install` e `npm run dev` na pasta gerada.
O perfil também pode ser gerado omitindo a flag `--devcontainer`.

## Quando usar

Para domínios com invariantes relevantes, múltiplos adapters e necessidade real de substituir infraestrutura. Não use só para multiplicar camadas.

## Estrutura

```text
src/
  domain/
    users/
      user.ts
      users.repository.ts
  application/
    users/
      create-user.use-case.ts
  infra/
    persistence/
      users.repository.pg.ts
    http/
      users.routes.ts
  main/
    app.ts
    composition.ts
```

## Caso de uso

```ts
export class CreateUser {
  constructor(private readonly users: UsersRepository) {}

  async execute(input: CreateUserInput): Promise<User> {
    const existing = await this.users.findByEmail(input.email);
    if (existing) throw new EmailAlreadyInUseError(input.email);
    return this.users.save(User.create(input));
  }
}
```

## Adapter HTTP

```ts
app.post('/users', { schema: createUserSchema }, async (request, reply) => {
  const user = await createUser.execute(request.body);
  return reply.code(201).send(user.toJSON());
});
```

## Cuidados

- Domínio não importa Fastify, ORM ou driver de banco.
- Casos de uso dependem de portas/interfaces, não de adapters.
- A composição de dependências ocorre em `main`.
- Só publicar este profile depois de uma feature completa, testes e eval.

## Referências

- [F-FASTIFY-PLUGINS]
- [F-FASTIFY-VALIDATION]
- [F-FASTIFY-TESTING]
- [F-VSCODE-DEVCONTAINERS]
