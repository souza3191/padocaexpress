import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/logo';

export default function Login() {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-sm mx-auto shadow-2xl">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <Logo />
          </div>
          <CardTitle className="text-2xl font-bold">Acessar Painel</CardTitle>
          <CardDescription>Entre com seu email e senha de parceiro.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="contato@paodeforno.com" required defaultValue="contato@paodeforno.com" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center">
                <Label htmlFor="password">Senha</Label>
                <Link href="#" className="ml-auto inline-block text-sm underline text-primary">
                  Esqueceu sua senha?
                </Link>
              </div>
              <Input id="password" type="password" required defaultValue="paodeforno" />
            </div>
            <Button asChild className="w-full font-bold">
              <Link href="/dashboard">Entrar</Link>
            </Button>
          </div>
          <div className="mt-4 text-center text-sm">
            Não tem uma conta?{' '}
            <Link href="/cadastro-padaria" className="underline text-primary">
              Cadastre sua padaria
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
