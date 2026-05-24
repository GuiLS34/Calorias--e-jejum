# Sistema de Registro de Calorias e Jejum

Aplicação web full-stack acadêmica em Next.js 14 com TypeScript, Supabase Authentication, rota protegida, registros locais por usuário e gráficos semanais.

## Recursos

- Cadastro, login, logout e recuperação de senha por Supabase Auth.
- Rota `/app` protegida por sessão.
- Registro de refeições com nome, categoria, calorias e data.
- Meta diária de calorias.
- Início e encerramento de ciclos de jejum.
- Gráficos semanais de calorias e horas de jejum.
- Aviso ético na tela inicial e no rodapé do painel.

## Como rodar

1. Instale as dependências:

```bash
npm install
```

2. Crie um projeto no Supabase e habilite autenticação por e-mail/senha.

3. Copie `.env.example` para `.env.local` e preencha:

```bash
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

4. Rode o projeto:

```bash
npm run dev
```

5. Acesse `http://localhost:3000`.

## Observação ética

Este sistema é um exercício acadêmico e não substitui orientação médica, nutricional ou psicológica.
