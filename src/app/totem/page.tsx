'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { User, Camera, CheckCircle } from 'lucide-react';
import { QrCodePlaceholder } from '@/components/qr-code-placeholder';
import { Logo } from '@/components/logo';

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

const bakerySlug = "pao-de-forno";

const benefits = [
    { text: 'Pão sempre quentinho, na hora marcada.' },
    { text: 'Sem mais filas e tempo perdido.' },
    { text: 'Pagamento rápido e seguro via PIX.' },
    { text: 'Acompanhe seu pedido em tempo real.' },
  ];

export default function TotemPage() {
  return (
    <div className="min-h-screen w-full lg:grid lg:grid-cols-2 bg-muted/40">
        <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-md space-y-8">
                <div>
                    <Logo className="mb-6 justify-center" />
                    <h1 className="text-4xl lg:text-5xl font-bold font-headline text-center text-primary">
                        Que tal não ter que ficar na fila?
                    </h1>
                    <p className="mt-4 text-center text-lg text-muted-foreground">
                        Cadastre-se no Padoca Express e agende a retirada do seu pão quentinho.
                    </p>
                </div>

                <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                    <span className="text-lg text-foreground">{benefit.text}</span>
                  </li>
                ))}
              </ul>

                <Card className="bg-background/80">
                    <CardHeader>
                        <CardTitle>Aponte a câmera e cadastre-se</CardTitle>
                        <CardDescription>Ou preencha os dados ao lado.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex justify-center">
                        <Link href={`/${bakerySlug}/cadastro`}>
                            <QrCodePlaceholder className="h-48 w-48" />
                        </Link>
                    </CardContent>
                </Card>
            </div>
        </div>
        <div className="flex items-center justify-center p-4 bg-background">
            <Card className="w-full max-w-md mx-auto shadow-xl border-0 md:border md:shadow-2xl">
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
    </div>
  );
}
