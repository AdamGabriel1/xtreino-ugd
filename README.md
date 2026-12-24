> [!IMPORTANT]
> Este projeto foi arquivado. Ele continua na [Central de Xtreinos](https://adamgabriel1.github.io/central-xtreinos/) ([código](https://github.com/AdamGabriel1/central-xtreinos)).

# ⚔️ Xtreino UGD

Site do **Xtreino do clã Underground**: gestão de xtreinos, campeonatos, clãs, jogadores, scrims e rankings, com painel administrativo e integração com Google Forms para inscrições.

## 🧰 Stack

- **Frontend:** React + TypeScript + Vite, Tailwind CSS e componentes shadcn/ui (Radix UI)
- **API:** Hono no servidor Node, com tRPC para as chamadas tipadas
- **Banco:** SQLite via `better-sqlite3`, com schema e migrations do **Drizzle ORM**
- **Auth:** JWT (`jsonwebtoken`) e hash de senha com `bcryptjs`

## 📁 Estrutura

```
api/
├── boot.ts              # entrada do servidor (Hono)
├── router.ts            # agrega os routers do tRPC
├── routers/             # auth, championships, clans, players, rankings,
│                        # scrims, settings, xtreinos, xtreinoInscricoes,
│                        # unified-stats, webhook-google-forms, ...
├── lib/                 # auth, env, pontuação, vite (dev), http
db/
├── schema.ts            # tabelas do Drizzle
├── seed.ts              # dados iniciais
└── migrations/          # migrations geradas pelo drizzle-kit
src/                     # frontend React
contracts/               # tipos e erros compartilhados entre API e front
```

Endpoints úteis:

- `POST /api/webhook/google-forms`: recebe inscrições vindas de um formulário do Google
- `/api/trpc/*`: procedures tipadas do tRPC
- Demais rotas `/api/*` retornam `404`

## ▶️ Como rodar

```bash
npm install
npm run db:push     # cria/atualiza o banco SQLite
npm run seed        # (opcional) popula com dados iniciais
npm run dev         # front em modo dev (Vite)
```

Produção:

```bash
npm run build       # db:push + build do front + bundle da API em dist/
npm start           # sobe a API em modo produção
```

Outros scripts: `npm test` (Vitest), `npm run check` (TypeScript), `npm run lint`, `npm run format`.

Configure as variáveis de ambiente lendo `api/lib/env.ts` antes de subir a API.
