'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import { CustomerSignUpForm } from '@/components/customer-signup-form';
import { useBakery } from '@/context/bakery-context';

export default function CustomerSignUpPage({ params }: { params: { bakerySlug: string } }) {
  const router = useRouter();
  const bakery = useBakery();
  
  const handleSuccess = () => {
    router.push(`/${params.bakerySlug}`);
  };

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
                <CustomerSignUpForm bakeryId={bakery.id} onSuccess={handleSuccess} />
            </CardContent>
        </Card>
    </div>
  );
}
