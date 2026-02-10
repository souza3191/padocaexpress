import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from './ui/badge';
import { PlusCircle } from 'lucide-react';

type Product = {
  id: string;
  name: string;
  price: number;
  description?: string;
  imageId?: string;
  imageUrl?: string;
  isAvailable: boolean;
};

export function ProductCard({ product }: { product: Product }) {
  const image = product.imageId ? PlaceHolderImages.find((img) => img.id === product.imageId) : null;
  const displayImageUrl = image?.imageUrl || product.imageUrl;

  return (
    <Card className="flex flex-col overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="p-0 relative">
        {displayImageUrl ? (
          <Image
            src={displayImageUrl}
            alt={product.name}
            data-ai-hint={image?.imageHint}
            width={600}
            height={400}
            className="aspect-video object-cover"
          />
        ) : (
          <div className="aspect-video bg-muted flex items-center justify-center">
            <span className="text-muted-foreground text-sm">Sem imagem</span>
          </div>
        )}
        {!product.isAvailable && (
          <Badge variant="destructive" className="absolute top-2 right-2">Esgotado</Badge>
        )}
      </CardHeader>
      <CardContent className="p-4 flex-1">
        <CardTitle className="text-lg mb-1">{product.name}</CardTitle>
        <CardDescription className="text-sm">{product.description}</CardDescription>
      </CardContent>
      <CardFooter className="p-4 flex items-center justify-between bg-muted/50">
        <p className="text-xl font-bold text-primary">
            {product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
        </p>
        <Button disabled={!product.isAvailable}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Adicionar
        </Button>
      </CardFooter>
    </Card>
  );
}
