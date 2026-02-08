import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from './ui/badge';
import { PlusCircle } from 'lucide-react';

type Product = {
  id: string;
  name: string;
  price: string;
  description: string;
  imageId: string;
  available: boolean;
};

export function ProductCard({ product }: { product: Product }) {
  const image = PlaceHolderImages.find((img) => img.id === product.imageId);

  return (
    <Card className="flex flex-col overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="p-0 relative">
        {image && (
          <Image
            src={image.imageUrl}
            alt={image.description}
            data-ai-hint={image.imageHint}
            width={600}
            height={400}
            className="aspect-video object-cover"
          />
        )}
        {!product.available && (
          <Badge variant="destructive" className="absolute top-2 right-2">Esgotado</Badge>
        )}
      </CardHeader>
      <CardContent className="p-4 flex-1">
        <CardTitle className="text-lg mb-1">{product.name}</CardTitle>
        <CardDescription className="text-sm">{product.description}</CardDescription>
      </CardContent>
      <CardFooter className="p-4 flex items-center justify-between bg-muted/50">
        <p className="text-xl font-bold text-primary">R$ {parseFloat(product.price).toFixed(2)}</p>
        <Button disabled={!product.available}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Adicionar
        </Button>
      </CardFooter>
    </Card>
  );
}
