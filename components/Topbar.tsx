"use client";

import Link from "next/link";
import { Activity, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function Topbar({ signedIn = false }: { signedIn?: boolean }) {
  const router = useRouter();

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <Link className="brand" href={signedIn ? "/app" : "/"}>
          <span className="brand-mark">
            <Activity size={22} />
          </span>
          Calorias e Jejum
        </Link>
        <nav className="nav-actions">
          {signedIn ? (
            <button className="button secondary" type="button" onClick={signOut}>
              <LogOut size={18} />
              Sair
            </button>
          ) : (
            <>
              <Link className="button secondary" href="/login">
                Entrar
              </Link>
              <Link className="button" href="/cadastro">
                Criar conta
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
