import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    name: "Sistema de Registro de Calorias e Jejum",
    status: "online",
    auth: "Supabase Authentication",
    storage: "local por usuário autenticado",
  });
}
