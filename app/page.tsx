import Link from "next/link";
import { BarChart3, Clock, ShieldCheck } from "lucide-react";
import { Topbar } from "@/components/Topbar";

export default function Home() {
  return (
    <main className="page-shell">
      <Topbar />
      <section className="container hero">
        <div className="hero-copy">
          <p className="eyebrow">Projeto acadêmico full-stack</p>
          <h1>Sistema de Registro de Calorias e Jejum</h1>
          <p className="lead">
            Registre refeições, ajuste uma meta diária, acompanhe ciclos de jejum e veja um resumo
            semanal com uma abordagem informativa, neutra e focada em organização pessoal.
          </p>
          <div className="nav-actions" style={{ marginTop: 28, justifyContent: "flex-start" }}>
            <Link className="button" href="/cadastro">
              Começar
            </Link>
            <Link className="button secondary" href="/login">
              Já tenho conta
            </Link>
          </div>
        </div>

        <div className="hero-panel" aria-label="Resumo de recursos">
          <div className="metric-stack">
            <div className="metric-row">
              <div>
                <div className="metric-label">Refeições</div>
                <div className="metric-value">Registro diário</div>
              </div>
              <BarChart3 color="#206c54" />
            </div>
            <div className="metric-row">
              <div>
                <div className="metric-label">Jejum</div>
                <div className="metric-value">Ciclos acompanhados</div>
              </div>
              <Clock color="#cc7a31" />
            </div>
            <div className="metric-row">
              <div>
                <div className="metric-label">Privacidade</div>
                <div className="metric-value">Dados por usuário</div>
              </div>
              <ShieldCheck color="#206c54" />
            </div>
          </div>
        </div>
      </section>
      <footer className="container notice">
        Esta aplicação é um exercício acadêmico e não substitui orientação médica, nutricional ou
        psicológica. Use os registros como apoio informativo, sem metas agressivas ou linguagem de
        restrição.
      </footer>
    </main>
  );
}
