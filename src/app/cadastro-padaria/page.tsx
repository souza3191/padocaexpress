import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/logo';

export default function BakerySignUp() {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-lg mx-auto shadow-2xl">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <Logo />
          </div>
          <CardTitle className="text-2xl font-bold">Crie sua conta de parceiro</CardTitle>
          <CardDescription>Preencha os dados abaixo para começar a vender online.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="bakery-name">Nome da Padaria</Label>
              <Input id="bakery-name" placeholder="Pão de Forno" required defaultValue="Pão de Forno" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="owner-name">Seu Nome</Label>
              <Input id="owner-name" placeholder="Ana Cláudia" required defaultValue="Marcos Alves" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="contato@paodeforno.com" required defaultValue="contato@paodeforno.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <Input id="password" type="password" required defaultValue="paodeforno" />
            </div>
            <Button type="submit" className="w-full font-bold">
              Criar Conta
            </Button>
          </div>
          <div className="mt-4 text-center text-sm">
            Já tem uma conta?{' '}
            <Link href="/login" className="underline text-primary">
              Entrar
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
