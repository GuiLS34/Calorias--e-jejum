"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { LogIn, Mail, UserPlus } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type AuthMode = "login" | "signup" | "reset";

export function AuthForm({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isLogin = mode === "login";
  const isSignup = mode === "signup";
  const isReset = mode === "reset";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const supabase = createClient();

      if (isSignup) {
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/app`,
          },
        });

        if (signUpError) throw signUpError;
        setMessage("Cadastro criado. Confira seu e-mail caso a confirmação esteja ativa no Supabase.");
      }

      if (isLogin) {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (signInError) throw signInError;
        const next = new URLSearchParams(window.location.search).get("next");
        router.push(next ?? "/app");
        router.refresh();
      }

      if (isReset) {
        const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/login`,
        });

        if (resetError) throw resetError;
        setMessage("Enviamos as instruções de recuperação para o e-mail informado.");
      }
    } catch (caught) {
      setError(formatAuthError(caught));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-layout">
      <div className="auth-card">
        <p className="eyebrow">
          {isSignup ? "Criar conta" : isReset ? "Recuperar senha" : "Entrar"}
        </p>
        <h1 style={{ fontSize: "2.1rem", lineHeight: 1.08 }}>
          {isSignup
            ? "Comece seu registro"
            : isReset
              ? "Acesso à conta"
              : "Bem-vindo de volta"}
        </h1>
        <p className="helper">
          Use e-mail e senha. Suas informações só aparecem quando a sessão está ativa.
        </p>

        <form className="form" onSubmit={handleSubmit}>
          <label className="field">
            <span>E-mail</span>
            <input
              className="input"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>

          {!isReset && (
            <label className="field">
              <span>Senha</span>
              <input
                className="input"
                type="password"
                autoComplete={isSignup ? "new-password" : "current-password"}
                minLength={6}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </label>
          )}

          {error && <p className="error">{error}</p>}
          {message && <p className="success">{message}</p>}

          <button className="button" type="submit" disabled={loading}>
            {isSignup ? <UserPlus size={18} /> : isReset ? <Mail size={18} /> : <LogIn size={18} />}
            {loading ? "Aguarde..." : isSignup ? "Cadastrar" : isReset ? "Enviar e-mail" : "Entrar"}
          </button>
        </form>

        <p className="helper" style={{ marginTop: 18 }}>
          {isLogin && (
            <>
              Sem conta? <Link href="/cadastro">Cadastre-se</Link> ·{" "}
              <Link href="/recuperar-senha">Esqueci a senha</Link>
            </>
          )}
          {isSignup && (
            <>
              Já tem conta? <Link href="/login">Entrar</Link>
            </>
          )}
          {isReset && <Link href="/login">Voltar para login</Link>}
        </p>
      </div>
    </div>
  );
}

function formatAuthError(caught: unknown) {
  if (!(caught instanceof Error)) {
    return "Nao foi possivel concluir a acao.";
  }

  const message = caught.message.toLowerCase();

  if (message.includes("email rate limit exceeded")) {
    return "Limite de envio de e-mails do Supabase atingido. Aguarde alguns minutos e tente novamente, ou desative a confirmacao de e-mail durante os testes.";
  }

  if (message.includes("already registered") || message.includes("user already registered")) {
    return "Este e-mail ja esta cadastrado. Use a tela de login ou recupere a senha.";
  }

  if (message.includes("invalid login credentials")) {
    return "E-mail ou senha incorretos.";
  }

  if (message.includes("password should be")) {
    return "A senha precisa ter pelo menos 6 caracteres.";
  }

  return caught.message;
}
