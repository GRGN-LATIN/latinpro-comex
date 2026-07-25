# Latin Pro Comex

Sistema de gestão para despacho aduaneiro e agenciamento de cargas internacionais.

Estado atual: **esqueleto**. O app compila, roda e tem o roteamento definido, mas
`/login` e `/app` são telas vazias — não há autenticação nem banco de dados ainda.

## Rodando localmente

Requer **Node.js >= 22.22** (o `react-router` 8 é o piso mais alto; o Vite 8 aceita 20.19+).

```bash
npm install
npm run dev
```

O app sobe em <http://localhost:5173> e redireciona `/` para `/app`.

Nenhuma variável de ambiente é necessária para rodar agora. Quando o Supabase entrar:

```bash
cp .env.example .env.local   # e preencha os valores
```

## Scripts

| script                 | o que faz                                      |
| ---------------------- | ---------------------------------------------- |
| `npm run dev`          | servidor de desenvolvimento com HMR            |
| `npm run build`        | `tsc -b` e depois build de produção em `dist/` |
| `npm run preview`      | serve o `dist/` já construído                  |
| `npm run typecheck`    | só a checagem de tipos                         |
| `npm run lint`         | ESLint, com regras que usam tipos              |
| `npm run lint:fix`     | ESLint corrigindo o que dá                     |
| `npm run format`       | Prettier escrevendo                            |
| `npm run format:check` | Prettier só verificando (para CI)              |

## Rotas

| rota           | acesso    | componente                                             |
| -------------- | --------- | ------------------------------------------------------ |
| `/`            | pública   | redireciona para `/app`                                |
| `/login`       | pública   | `features/auth/pages/LoginPage`                        |
| `/app`         | protegida | `AppLayout` + `features/dashboard/pages/DashboardPage` |
| qualquer outra | pública   | `routes/NotFoundPage`                                  |

`src/routes/ProtectedRoute.tsx` é o ponto onde a autenticação vai entrar. Hoje ele deixa
passar; o comentário no arquivo descreve o redirecionamento para `/login` que preserva a
rota de origem.

## Estrutura

Organização **por funcionalidade**: cada área do negócio é uma pasta em `src/features/`,
com suas próprias páginas, componentes e hooks. O que é compartilhado sai de lá.

```
src/
├── main.tsx           # BrowserRouter
├── App.tsx            # mapa de rotas
├── features/          # uma pasta por funcionalidade de negócio
│   ├── auth/
│   └── dashboard/
├── layouts/           # molduras de página (AppLayout)
├── routes/            # peças de roteamento (ProtectedRoute, NotFoundPage)
├── lib/               # infraestrutura (env, cliente Supabase)
└── shared/            # componentes e utilitários usados por várias features
```

Convenção de nomes: **domínio em português, técnico em inglês.** As pastas de feature e os
tipos de negócio usam os termos do comércio exterior como eles são
(`features/despachos`, `type Processo`, `numeroDi`, `ncm`); infraestrutura, hooks e
componentes genéricos ficam em inglês (`lib/`, `useAuth`, `ProtectedRoute`).

Próximas features de domínio provavelmente serão `features/despachos`,
`features/embarques` e `features/clientes` — cada uma nasce quando a primeira tela real
dela for construída, não antes.

O alias `@/` aponta para `src/`, configurado nos dois lugares que precisam saber:
`vite.config.ts` (runtime) e `tsconfig.app.json` (tipos).

## Por que o TypeScript está travado na 6.x

O TypeScript 7.0 (jul/2026) é o compilador reescrito em Go e **não expõe a Compiler API
pública**. O `typescript-eslint` depende dessa API e declara peer
`typescript >=4.8.4 <6.1.0`, então ESLint com regras que usam tipos simplesmente não roda
em TS 7. O template oficial do Vite resolveu isso trocando ESLint por oxlint; aqui a opção
foi manter o ESLint, e por isso o `typescript` está fixado em `~6.0.3`.

Para subir para o TS 7 no futuro, é preciso ou o `typescript-eslint` passar a suportá-lo
(depende da nova API prometida para o TS 7.1), ou trocar o linter por oxlint.

## Notas sobre as versões

- **`react-router` 8** removeu o pacote `react-router-dom`. Todos os imports de roteamento
  vêm de `react-router` — se encontrar exemplo na internet importando de
  `react-router-dom`, é código de v6/v7.
- **Vite 8** usa Rolldown e Oxc no lugar de Rollup e esbuild. Configuração de plugin não
  mudou, mas `esbuild` e `optimizeDeps.esbuildOptions` foram depreciados em favor de `oxc`
  e `optimizeDeps.rolldownOptions`.
- **TypeScript 6** liga `strict` por padrão, usa `types: []` por padrão (por isso
  `["vite/client"]` e `["node"]` são explícitos nos tsconfigs) e **depreciou `baseUrl`** —
  o alias usa `paths` com caminho relativo.
- **ESLint 10** só aceita flat config (`eslint.config.js`); `.eslintrc` não existe mais.
- **Supabase**: as chaves `anon` e `service_role` legadas são depreciadas até o fim de 2026.
  Este projeto já nasce com a chave _publishable_ (`sb_publishable_...`).
