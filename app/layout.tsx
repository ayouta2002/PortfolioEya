import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";

export const metadata: Metadata = {
  title: "Eya ben slimane - Full Stack & AI Engineer",
  description: "Portfolio professionnel de Eya Ben Slimane - Étudiante en dernière année d'ingénierie informatique à ESPRIT, spécialisée en Full Stack & AI Engineering",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}

