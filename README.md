# Sistema de Registro de Calorias e Jejum

Aplicacao web academica para acompanhamento de consumo calorico e ciclos de jejum intermitente, criada com Next.js, TypeScript e Supabase Auth.

> Aviso: este sistema e um exercicio academico e nao substitui orientacao medica, nutricional ou psicologica.

## Sobre o projeto

O sistema permite que cada usuario crie uma conta, acesse uma area protegida e registre informacoes pessoais de acompanhamento diario. A interface foi pensada para ser neutra e informativa, evitando linguagem de dieta restritiva ou metas agressivas.

## Funcionalidades

- Cadastro com e-mail e senha.
- Login e logout.
- Recuperacao de senha.
- Rotas protegidas para usuarios autenticados.
- Dados separados por usuario.
- Edicao do nome exibido no perfil.
- Registro de refeicoes com nome, categoria, data e calorias.
- Meta diaria de calorias.
- Inicio e encerramento de ciclos de jejum.
- Resumo diario de calorias, refeicoes e jejum atual.
- Grafico semanal de calorias.
- Grafico semanal de horas de jejum.
- Aviso etico na tela inicial e no rodape do painel.

## Tecnologias

- Next.js 14
- React
- TypeScript
- Supabase Authentication
- LocalStorage por usuario autenticado
- Recharts
- Lucide React
- CSS global

## Estrutura principal

```txt
app/
  api/status/          Rota de status da aplicacao
  app/                 Painel protegido
  cadastro/            Tela de cadastro
  login/               Tela de login
  recuperar-senha/     Tela de recuperacao de senha
components/            Componentes da interface
lib/                   Tipos, Supabase client e armazenamento local
middleware.ts          Protecao de rotas com Supabase
```

## Como rodar localmente

Clone o repositorio:

```bash
git clone https://github.com/GuiLS34/Calorias--e-jejum.git
```

Entre na pasta:

```bash
cd Calorias--e-jejum
```

Instale as dependencias:

```bash
npm install
```

Crie o arquivo `.env.local` com base no `.env.example`:

```txt
NEXT_PUBLIC_SUPABASE_URL=sua-url-do-supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-publica-do-supabase
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Acesse:

```txt
http://localhost:3000
```

## Build de producao

Para gerar a versao de producao:

```bash
npm run build
```

Para iniciar o servidor de producao:

```bash
npm start
```

## Deploy

O projeto pode ser publicado na Vercel.

No painel da Vercel, configure as variaveis de ambiente:

```txt
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
```

Depois conecte este repositorio do GitHub e faca o deploy.

## Observacao sobre os dados

A autenticacao usa Supabase Auth. Os registros de refeicoes, metas, perfil e jejum ficam salvos no navegador com uma chave baseada no ID do usuario autenticado.

Isso atende ao isolamento por usuario no contexto academico do projeto, mas os dados nao sincronizam automaticamente entre computadores diferentes.

## Status

Projeto funcional para apresentacao academica.
