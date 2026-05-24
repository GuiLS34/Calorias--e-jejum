import { AuthForm } from "@/components/AuthForm";
import { Topbar } from "@/components/Topbar";

export default function LoginPage() {
  return (
    <main className="page-shell">
      <Topbar />
      <div className="container">
        <AuthForm mode="login" />
      </div>
    </main>
  );
}
