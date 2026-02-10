import { Logo } from "./logo";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-4 py-6 gap-4">
        <Logo />
        <p className="text-sm text-muted-foreground text-center">
          &copy; {new Date().getFullYear()} Padoca Express. Todos os direitos reservados.
        </p>
        <Link href="/operacao/login" className="text-sm font-medium text-primary hover:underline underline-offset-4">
          Painel de Operação
        </Link>
      </div>
    </footer>
  );
}
