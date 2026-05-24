import { DashboardClient } from "@/components/DashboardClient";
import { Topbar } from "@/components/Topbar";

export default function AppPage() {
  return (
    <main className="page-shell">
      <Topbar signedIn />
      <DashboardClient />
      <footer className="container notice">
        Esta aplicação é um exercício acadêmico e não substitui orientação médica, nutricional ou
        psicológica.
      </footer>
    </main>
  );
}
