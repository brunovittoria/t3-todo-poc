# TaskFlow - T3 Stack Challenge

Aplicação full stack SaaS para gerenciamento de tarefas, desenvolvida com o T3 Stack aplicando Clean Architecture, Composition Pattern e boas práticas de desenvolvimento.

## 🚀 Stack Tecnológica

| Tecnologia | Descrição |
|------------|-----------|
| **Next.js 16** | Framework React com App Router para SSR/SSG |
| **TypeScript** | Tipagem estática end-to-end |
| **tRPC v11** | API type-safe sem geração de código |
| **Drizzle ORM** | ORM TypeScript-first com migrations |
| **Turso/LibSQL** | Banco de dados SQLite edge-ready |
| **Better Auth** | Autenticação moderna e flexível |
| **Zod** | Validação de schemas e tipos |
| **Tailwind CSS** | Estilização utility-first |
| **shadcn/ui** | Componentes acessíveis e customizáveis |
| **Jest** | Framework de testes |

## 📁 Estrutura do Projeto (Clean Architecture)

```
src/
├── app/                      # Next.js App Router
│   ├── (auth)/               # Rotas públicas (sign-in, sign-up)
│   ├── (dashboard)/          # Rotas protegidas (dashboard, tasks, users)
│   └── api/                  # API routes (tRPC, auth)
│
├── components/               # Componentes React
│   ├── ui/                   # Componentes base (shadcn/ui)
│   ├── layout/               # Layout (Sidebar, Header) - Composition Pattern
│   ├── auth/                 # Formulários de autenticação
│   └── tasks/                # Componentes de tasks
│
├── server/                   # Backend (Clean Architecture)
│   ├── domain/               # Camada de Domínio
│   │   ├── entities/         # Entidades e schemas Zod
│   │   └── repositories/     # Interfaces de repositório
│   ├── application/          # Camada de Aplicação
│   │   └── use-cases/        # Casos de uso
│   ├── infrastructure/       # Camada de Infraestrutura
│   │   ├── db/               # Drizzle ORM, schema, repositories
│   │   └── auth/             # Better Auth config
│   └── trpc/                 # tRPC routers e context
│
├── lib/                      # Utilitários
│   ├── auth-client.ts        # Cliente Better Auth
│   ├── trpc-client.ts        # Cliente tRPC (React)
│   ├── trpc-server.ts        # Server caller + hydration
│   └── query-client.ts       # React Query config
│
└── hooks/                    # Custom hooks
```

## 🏗️ Decisões Arquiteturais

### Clean Architecture

A aplicação segue os princípios da Clean Architecture com separação clara de camadas:

1. **Domain Layer**: Entidades de negócio e interfaces de repositório (sem dependências externas)
2. **Application Layer**: Use Cases que orquestram a lógica de negócio
3. **Infrastructure Layer**: Implementações concretas (Drizzle, Better Auth)
4. **Presentation Layer**: Componentes React e rotas Next.js

### Composition Pattern (Sidebar)

A sidebar utiliza o Composition Pattern para máxima flexibilidade:

```tsx
<Sidebar>
  <Sidebar.Header><Logo /></Sidebar.Header>
  <Sidebar.Nav>
    <Sidebar.NavItem href="/dashboard" icon={Home}>Dashboard</Sidebar.NavItem>
  </Sidebar.Nav>
  <Sidebar.Footer><UserMenu /></Sidebar.Footer>
  <Sidebar.Content>{children}</Sidebar.Content>
</Sidebar>
```

### Hidratação SSR (Diferencial)

Utilizamos prefetch no servidor para hidratação automática:

```tsx
// Servidor: prefetch dos dados
await api.task.list();

// Cliente: dados já disponíveis, sem loading
const { data } = trpc.task.list.useQuery();
```

### Tipagem End-to-End

O tRPC garante tipagem completa do backend ao frontend:

```tsx
// Input tipado automaticamente pelo schema Zod
const mutation = trpc.task.create.useMutation();
mutation.mutate({ title: "Nova task" }); // ✅ Type-safe
```

## 🔧 Configuração

### Pré-requisitos

- Node.js 18+
- npm ou pnpm

### Instalação

```bash
# Clone o repositório
git clone <repo-url>
cd t3-challenge

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env
```

### Variáveis de Ambiente

```env
# Banco de dados (SQLite local para dev)
DATABASE_URL=file:./dev.db

# Better Auth
BETTER_AUTH_SECRET=sua-chave-secreta-min-32-caracteres
BETTER_AUTH_URL=http://localhost:3000

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Banco de Dados

```bash
# Gerar migrations
npm run db:generate

# Aplicar migrations
npm run db:push

# Visualizar dados (opcional)
npm run db:studio
```

### Executar

```bash
# Desenvolvimento
npm run dev

# Build de produção
npm run build
npm run start
```

## ✅ Funcionalidades

### Autenticação
- [x] Sign Up (cadastro com email/senha)
- [x] Sign In (login)
- [x] Logout
- [x] Proteção de rotas autenticadas
- [x] Validação Zod em todos os formulários

### Dashboard
- [x] Layout responsivo com sidebar
- [x] Exibição de estatísticas (total, concluídas, pendentes)
- [x] Informações do usuário autenticado

### CRUD de Tasks
- [x] Criar task
- [x] Listar tasks do usuário
- [x] Editar task (título, descrição, status)
- [x] Excluir task
- [x] Toggle de conclusão
- [x] Validação Zod ponta a ponta

### UI/UX
- [x] Dark Mode com persistência
- [x] Componentes shadcn/ui
- [x] Design responsivo (mobile-first)
- [x] Feedback visual (loading, toasts)

## 🧪 Testes

```bash
# Executar todos os testes
npm test

# Modo watch
npm run test:watch

# Com coverage
npm run test:coverage
```

### Testes Implementados

- **Unit Tests**: Use Cases (CreateTask, ListTasks, UpdateTask, DeleteTask)
- **Domain Tests**: Validação de schemas Zod (Task entity)

## 📝 Endpoints tRPC

| Procedure | Tipo | Descrição |
|-----------|------|-----------|
| `task.list` | Query | Lista todas as tasks do usuário |
| `task.get` | Query | Busca uma task por ID |
| `task.create` | Mutation | Cria uma nova task |
| `task.update` | Mutation | Atualiza uma task |
| `task.delete` | Mutation | Exclui uma task |
| `task.toggleComplete` | Mutation | Alterna status de conclusão |

## 🔒 Segurança

- Autenticação via Better Auth com sessões seguras
- Tasks isoladas por usuário (row-level security)
- Validação de inputs no cliente e servidor
- CSRF protection via cookies httpOnly

## 📦 Scripts Disponíveis

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Inicia servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Inicia servidor de produção |
| `npm run lint` | Executa ESLint |
| `npm test` | Executa testes |
| `npm run test:watch` | Testes em modo watch |
| `npm run test:coverage` | Testes com coverage |
| `npm run db:generate` | Gera migrations Drizzle |
| `npm run db:push` | Aplica schema ao banco |
| `npm run db:studio` | Abre Drizzle Studio |

## 🎨 Temas

A aplicação suporta três modos de tema:
- **Light**: Tema claro
- **Dark**: Tema escuro
- **System**: Segue preferência do sistema

O tema é persistido via cookies e aplicado sem flash durante o carregamento.

---

Desenvolvido como Code Challenge para demonstrar domínio do T3 Stack com boas práticas de arquitetura e desenvolvimento.
