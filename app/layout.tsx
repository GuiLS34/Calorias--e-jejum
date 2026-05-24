import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Calorias e Jejum",
  description: "Acompanhamento neutro de refeições, metas e ciclos de jejum.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
