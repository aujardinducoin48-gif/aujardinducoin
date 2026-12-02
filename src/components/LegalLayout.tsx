import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export function LegalLayout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b px-5 py-4">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <Link to="/" className="font-serif text-xl">Au Jardin du Coin</Link>
          <Link to="/" className="text-sm underline">Retour au site</Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-5 py-12">
        <h1 className="text-4xl leading-tight">{title}</h1>
        <div className="mt-8 space-y-4 leading-relaxed opacity-90">{children}</div>
      </main>
      <footer className="border-t px-5 py-8 text-sm">
        <div className="mx-auto flex max-w-3xl flex-wrap gap-6">
          <Link to="/mentions-legales" className="underline">Mentions légales</Link>
          <Link to="/confidentialite" className="underline">Confidentialité et cookies</Link>
        </div>
      </footer>
    </div>
  );
}
