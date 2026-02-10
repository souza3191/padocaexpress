'use client';

import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { BakeryProvider, type Bakery } from '@/context/bakery-context';
import { CartProvider } from '@/context/cart-context';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

function BakeryLayoutSkeleton() {
    return (
        <div className="flex flex-col min-h-screen">
            <header className="py-4 px-6 md:px-10 border-b flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-sm z-10">
                <div className="flex items-center gap-4">
                    <Skeleton className="h-10 w-10 rounded-full" />
                    <Skeleton className="h-7 w-40" />
                </div>
                 <Skeleton className="h-10 w-24 rounded-md" />
            </header>
            <main className="flex-1 container mx-auto p-4 md:p-8">
                 <div className="flex items-center justify-center pt-20">
                    <Skeleton className="h-10 w-64" />
                 </div>
            </main>
        </div>
    );
}

export default function BakeryLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { bakerySlug: string };
}) {
  const firestore = useFirestore();

  const bakeryQuery = useMemoFirebase(() => {
    if (!firestore || !params.bakerySlug) return null;
    return query(collection(firestore, 'bakeries'), where('customUrl', '==', params.bakerySlug));
  }, [firestore, params.bakerySlug]);

  const { data: bakeries, isLoading: isBakeryLoading } = useCollection<Bakery>(bakeryQuery);
  const bakery = bakeries?.[0];

  if (isBakeryLoading) {
    return <BakeryLayoutSkeleton />;
  }

  if (!bakery) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Padaria não encontrada</h1>
          <p className="text-muted-foreground">O link que você acessou pode estar incorreto.</p>
          <Button asChild className="mt-4">
            <Link href="/">Voltar para o Início</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <BakeryProvider bakery={bakery}>
        <CartProvider>
            {children}
        </CartProvider>
    </BakeryProvider>
  );
}
