'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/product-card';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { useBakery } from '@/context/bakery-context';
import { useCart } from '@/context/cart-context';

type Product = {
  id: string;
  name: string;
  price: number;
  description?: string;
  isAvailable: boolean;
  imageUrl?: string;
  imageId?: string;
};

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

export default function BakeryPage() {
  const firestore = useFirestore();
  const bakery = useBakery();
  const { itemCount } = useCart();
  
  const productsQuery = useMemoFirebase(() => {
    if (!bakery) return null;
    return collection(firestore, 'bakeries', bakery.id, 'products');
  }, [firestore, bakery]);

  const { data: products, isLoading: areProductsLoading } = useCollection<Product>(productsQuery);

  const { name, logoUrl, customUrl } = bakery;

  return (
    <div className="flex flex-col min-h-screen">
      <header className="py-4 px-6 md:px-10 border-b flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-sm z-10">
        <div className="flex items-center gap-4">
          {logoUrl && <Image src={logoUrl} alt={`Logo da ${name}`} width={40} height={40} className="rounded-full" unoptimized /> }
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
      
      {itemCount > 0 && (
        <div className="sticky bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background to-transparent">
            <div className="container mx-auto">
            <Button asChild size="lg" className="w-full md:w-auto md:float-right font-bold text-lg shadow-lg">
                <Link href={`/${customUrl}/pedido`}>
                <ShoppingCart className="mr-2 h-5 w-5" />
                Ver carrinho ({itemCount} {itemCount === 1 ? 'item' : 'itens'})
                </Link>
            </Button>
            </div>
        </div>
      )}
    </div>
  );
}
