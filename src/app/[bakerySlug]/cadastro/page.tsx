'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, LoaderCircle } from 'lucide-react';
import { CustomerSignUpForm } from '@/components/customer-signup-form';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

type Bakery = {
  id: string;
  name: string;
  customUrl: string;
};

function CustomerSignUpPageSkeleton() {
    return (
        <Card className="w-full max-w-md mx-auto shadow-xl">
            <CardHeader className="space-y-1 text-center">
                <CardTitle className="text-2xl font-bold">Crie sua Conta</CardTitle>
                <CardDescription>É rápido e seus próximos pedidos serão ainda mais fáceis.</CardDescription>
            </CardHeader>
            <CardContent>
                 <div className="flex justify-center">
                    <Skeleton className="w-32 h-32 rounded-full" />
                 </div>
                 <div className="space-y-6 mt-6">
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                    <Skeleton className="h-10 w-full" />
                 </div>
            </CardContent>
        </Card>
    )
}

export default function CustomerSignUpPage({ params }: { params: { bakerySlug: string } }) {
  const router = useRouter();
  const firestore = useFirestore();

  const bakeryQuery = useMemoFirebase(() => {
    if (!firestore || !params.bakerySlug) return null;
    return query(collection(firestore, 'bakeries'), where('customUrl', '==', params.bakerySlug));
  }, [firestore, params.bakerySlug]);

  const { data: bakeries, isLoading: isBakeryLoading } = useCollection<Bakery>(bakeryQuery);
  const bakery = bakeries?.[0];
  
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
      
        {isBakeryLoading && <CustomerSignUpPageSkeleton />}

        {!isBakeryLoading && bakery && (
            <Card className="w-full max-w-md mx-auto shadow-xl">
                <CardHeader className="space-y-1 text-center">
                    <CardTitle className="text-2xl font-bold">Crie sua Conta</CardTitle>
                    <CardDescription>É rápido e seus próximos pedidos serão ainda mais fáceis.</CardDescription>
                </CardHeader>
                <CardContent>
                    <CustomerSignUpForm bakeryId={bakery.id} onSuccess={handleSuccess} />
                </CardContent>
            </Card>
        )}

        {!isBakeryLoading && !bakery && (
            <Card className="w-full max-w-md mx-auto shadow-xl">
                 <CardHeader className="space-y-1 text-center">
                    <CardTitle className="text-2xl font-bold text-destructive">Erro</CardTitle>
                    <CardDescription>Padaria não encontrada.</CardDescription>
                </CardHeader>
                 <CardContent>
                    <p className="text-center text-muted-foreground">O link que você acessou pode estar incorreto.</p>
                 </CardContent>
            </Card>
        )}
    </div>
  );
}
