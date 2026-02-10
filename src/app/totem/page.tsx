'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, LoaderCircle } from 'lucide-react';
import { QrCodePlaceholder } from '@/components/qr-code-placeholder';
import { Logo } from '@/components/logo';
import { CustomerSignUpForm } from '@/components/customer-signup-form';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

const bakerySlug = "pao-de-forno";

const benefits = [
    { text: 'Pão sempre quentinho, na hora marcada.' },
    { text: 'Sem mais filas e tempo perdido.' },
    { text: 'Pagamento rápido e seguro via PIX.' },
    { text: 'Acompanhe seu pedido em tempo real.' },
  ];

type Bakery = {
  id: string;
  name: string;
  customUrl: string;
};

export default function TotemPage() {
  const firestore = useFirestore();

  const bakeryQuery = useMemoFirebase(() => {
    if (!firestore || !bakerySlug) return null;
    return query(collection(firestore, 'bakeries'), where('customUrl', '==', bakerySlug));
  }, [firestore]);

  const { data: bakeries, isLoading: isBakeryLoading } = useCollection<Bakery>(bakeryQuery);
  const bakery = bakeries?.[0];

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
                    {isBakeryLoading && (
                        <div className="flex justify-center items-center h-64">
                            <LoaderCircle className="h-8 w-8 animate-spin text-primary" />
                        </div>
                    )}
                    {bakery && <CustomerSignUpForm bakeryId={bakery.id} />}
                    {!isBakeryLoading && !bakery && (
                        <p className="text-center text-destructive">Configuração de padaria não encontrada.</p>
                    )}
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
