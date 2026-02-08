'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { User, ArrowLeft, Camera } from 'lucide-react';

function AvatarUpload() {
  return (
    <div className="flex flex-col items-center space-y-4">
        <div className="relative">
            <div className="w-32 h-32 rounded-full bg-muted flex items-center justify-center border">
                <User className="w-16 h-16 text-muted-foreground" />
            </div>
            <Button asChild size="icon" variant="outline" className="absolute -bottom-2 -right-2 rounded-full border-2 border-background bg-card hover:bg-muted">
                 <Label htmlFor="photo-upload" className="cursor-pointer h-full w-full flex items-center justify-center">
                    <Camera className="w-5 h-5" />
                    <Input id="photo-upload" type="file" className="sr-only" accept="image/*" />
                 </Label>
            </Button>
        </div>
        <p className="text-sm text-muted-foreground">Foto (opcional)</p>
    </div>
  );
}

export default function CustomerSignUpPage({ params }: { params: { bakerySlug: string } }) {
  return (
    <div className="flex min-h-screen items-center justify-center p-4 bg-muted/40">
        <div className="absolute top-4 left-4 z-10">
            <Button asChild variant="outline" className="bg-background/80">
                <Link href={`/${params.bakerySlug}`}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Voltar para a padaria
                </Link>
            </Button>
        </div>
      <Card className="w-full max-w-md mx-auto shadow-xl">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl font-bold">Crie sua Conta</CardTitle>
          <CardDescription>É rápido e seus próximos pedidos serão ainda mais fáceis.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-6">
            <div className="flex justify-center">
                <AvatarUpload />
            </div>
            <div className="space-y-2">
              <Label htmlFor="name">Seu Nome</Label>
              <Input id="name" placeholder="Seu nome completo" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Celular</Label>
              <Input id="phone" type="tel" placeholder="(99) 99999-9999" required />
               <p className="text-xs text-muted-foreground">Usado para identificar seus pedidos.</p>
            </div>
            <Button type="submit" className="w-full font-bold">
              Criar Conta
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}