'use client';

import Image from 'next/image';
import { MoreHorizontal } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useUser, useFirestore, useCollection, useMemoFirebase, updateDocumentNonBlocking } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { AddProductDialog } from '@/components/add-product-dialog';

type Product = {
  id: string;
  name: string;
  price: number;
  isAvailable: boolean;
  imageId?: string;
  imageUrl?: string;
  description?: string;
};

function ProductRowSkeleton() {
  return (
    <TableRow>
      <TableCell className="hidden sm:table-cell">
        <Skeleton className="aspect-square rounded-md h-[64px] w-[64px]" />
      </TableCell>
      <TableCell className="font-medium">
        <Skeleton className="h-5 w-32" />
      </TableCell>
      <TableCell>
        <div className="flex items-center space-x-2">
          <Skeleton className="h-6 w-11 rounded-full" />
          <Skeleton className="h-5 w-20" />
        </div>
      </TableCell>
      <TableCell className="hidden md:table-cell">
        <Skeleton className="h-5 w-16" />
      </TableCell>
      <TableCell>
        <Skeleton className="h-8 w-8 rounded-md" />
      </TableCell>
    </TableRow>
  );
}


export default function ProductsPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const productsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return collection(firestore, 'bakeries', user.uid, 'products');
  }, [firestore, user]);

  const { data: products, isLoading } = useCollection<Product>(productsQuery);

  const handleStatusChange = (productId: string, newStatus: boolean) => {
    if (!user) return;
    const productRef = doc(firestore, 'bakeries', user.uid, 'products', productId);
    updateDocumentNonBlocking(productRef, { isAvailable: newStatus });
  };
  
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Meus Produtos</h2>
          <p className="text-muted-foreground">Adicione, edite e gerencie os itens da sua padaria.</p>
        </div>
        <AddProductDialog />
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="hidden w-[100px] sm:table-cell">
                <span className="sr-only">Imagem</span>
              </TableHead>
              <TableHead>Nome</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden md:table-cell">Preço</TableHead>
              <TableHead>
                <span className="sr-only">Ações</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading && (
                <>
                    <ProductRowSkeleton />
                    <ProductRowSkeleton />
                    <ProductRowSkeleton />
                </>
            )}
            {products && products.map((product) => {
              const image = product.imageId ? PlaceHolderImages.find((img) => img.id === product.imageId) : null;
              const imageUrl = image ? image.imageUrl : product.imageUrl;

              return (
                <TableRow key={product.id}>
                  <TableCell className="hidden sm:table-cell">
                    {imageUrl ? (
                      <Image
                        alt={product.name}
                        className="aspect-square rounded-md object-cover"
                        height="64"
                        src={imageUrl}
                        width="64"
                        data-ai-hint={image?.imageHint}
                        unoptimized
                      />
                    ) : (
                        <div className="aspect-square h-16 w-16 rounded-md bg-muted flex items-center justify-center text-xs text-muted-foreground">Sem Imagem</div>
                    )}
                  </TableCell>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Switch 
                        id={`status-${product.id}`} 
                        checked={product.isAvailable}
                        onCheckedChange={(checked) => handleStatusChange(product.id, checked)}
                        aria-label="Disponibilidade do produto"
                      />
                       <Label htmlFor={`status-${product.id}`} className={product.isAvailable ? 'text-green-600' : 'text-red-600'}>
                         {product.isAvailable ? 'Disponível' : 'Esgotado'}
                       </Label>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">{product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Ações</DropdownMenuLabel>
                        <DropdownMenuItem>Editar</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive focus:text-destructive-foreground focus:bg-destructive">Excluir</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            })}
             {!isLoading && (!products || products.length === 0) && (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center">
                  Nenhum produto encontrado. Clique em "Adicionar Produto" para começar.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
