import { AuthForm } from "@/components/AuthForm";
import { Topbar } from "@/components/Topbar";

export default function RecuperarSenhaPage() {
  return (
    <main className="page-shell">
      <Topbar />
      <div className="container">
        <AuthForm mode="reset" />
      </div>
    </main>
  );
}
