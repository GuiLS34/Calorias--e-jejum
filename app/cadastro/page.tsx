import { AuthForm } from "@/components/AuthForm";
import { Topbar } from "@/components/Topbar";

export default function CadastroPage() {
  return (
    <main className="page-shell">
      <Topbar />
      <div className="container">
        <AuthForm mode="signup" />
      </div>
    </main>
  );
}
