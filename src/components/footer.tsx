import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container mx-auto flex items-center justify-between px-4 py-6 md:px-6">
        <Logo />
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} PãoNaHora. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
