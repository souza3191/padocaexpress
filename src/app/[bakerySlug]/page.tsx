'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ProductCard } from '@/components/product-card';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

// Define types based on Firestore schema
type Bakery = {
  id: string;
  name: string;
  customUrl: string;
  logoUrl?: string;
};

type Product = {
  id: string;
  name: string;
  price: number;
  description?: string;
  isAvailable: boolean;
  imageUrl?: string;
  imageId?: string;
};

function BakeryPageSkeleton() {
    return (
        <div className="flex flex-col min-h-screen">
            <header className="py-4 px-6 md:px-10 border-b flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-sm z-10">
                <div className="flex items-center gap-4">
                    <Skeleton className="h-10 w-10 rounded-full" />
                    <Skeleton className="h-7 w-40" />
                </div>
                <div className='flex items-center gap-4'>
                    <Skeleton className="h-6 w-16 rounded-full" />
                    <Skeleton className="h-10 w-24 rounded-md" />
                </div>
            </header>
            <main className="flex-1 container mx-auto p-4 md:p-8">
                <div className="mb-8">
                    <Skeleton className="h-9 w-64 mb-2" />
                    <Skeleton className="h-5 w-80" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {[...Array(8)].map((_, i) => (
                        <CardSkeleton key={i} />
                    ))}
                </div>
            </main>
        </div>
    );
}

function CardSkeleton() {
    return (
        <div className="flex flex-col overflow-hidden rounded-lg border bg-card shadow-md">
            <Skeleton className="aspect-video w-full" />
            <div className="p-4 flex-1">
                <Skeleton className="h-5 w-3/4 mb-2" />
                <Skeleton className="h-4 w-full" />
            </div>
            <div className="p-4 flex items-center justify-between bg-muted/50">
                <Skeleton className="h-7 w-20" />
                <Skeleton className="h-10 w-32" />
            </div>
        </div>
    );
}

export default function BakeryPage({ params }: { params: { bakerySlug: string } }) {
  const firestore = useFirestore();

  const bakeryQuery = useMemoFirebase(() => {
    return query(collection(firestore, 'bakeries'), where('customUrl', '==', params.bakerySlug));
  }, [firestore, params.bakerySlug]);

  const { data: bakeries, isLoading: isBakeryLoading } = useCollection<Bakery>(bakeryQuery);
  const bakeryData = bakeries?.[0];

  const productsQuery = useMemoFirebase(() => {
    if (!bakeryData) return null;
    return collection(firestore, 'bakeries', bakeryData.id, 'products');
  }, [firestore, bakeryData]);

  const { data: products, isLoading: areProductsLoading } = useCollection<Product>(productsQuery);

  if (isBakeryLoading) {
    return <BakeryPageSkeleton />;
  }

  if (!bakeryData) {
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

  const { name, logoUrl, customUrl } = bakeryData;
  const logoImage = PlaceHolderImages.find(p => p.id === 'logo-pao-forno'); // Keep a fallback/default

  return (
    <div className="flex flex-col min-h-screen">
      <header className="py-4 px-6 md:px-10 border-b flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-sm z-10">
        <div className="flex items-center gap-4">
          <Image src={logoUrl || logoImage?.imageUrl || ''} alt={`Logo da ${name}`} width={40} height={40} className="rounded-full" />
          <h1 className="text-2xl font-bold">{name}</h1>
        </div>
        <div className='flex items-center gap-4'>
            <Badge variant="secondary">Aberto</Badge>
            <Button asChild variant="outline">
                <Link href="/">
                    Início
                </Link>
            </Button>
        </div>
      </header>
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <div className="mb-8">
            <h2 className="text-3xl font-bold font-headline">Nossos Produtos</h2>
            <p className="text-muted-foreground">Escolha seus itens favoritos e agende a retirada.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {areProductsLoading && [...Array(8)].map((_, i) => <CardSkeleton key={i} />)}
          {products && products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
          {!areProductsLoading && (!products || products.length === 0) && (
              <p className="col-span-full text-center text-muted-foreground">Nenhum produto disponível no momento.</p>
          )}
        </div>
      </main>
      
      <div className="sticky bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background to-transparent">
        <div className="container mx-auto">
          <Button asChild size="lg" className="w-full md:w-auto md:float-right font-bold text-lg shadow-lg">
            <Link href={`/${customUrl}/pedido`}>
              <ShoppingCart className="mr-2 h-5 w-5" />
              Ver carrinho (0 itens)
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
