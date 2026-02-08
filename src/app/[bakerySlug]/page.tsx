import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ProductCard } from '@/components/product-card';
import { Logo } from '@/components/logo';

const bakeryData = {
  name: "Pão de Forno",
  slug: "pao-de-forno",
  logo: PlaceHolderImages.find(p => p.id === 'logo-pao-forno'),
  products: [
    { id: 'prod_01', name: 'Pão Italiano', price: '12.00', description: 'Casca rústica e miolo macio.', imageId: 'pao-italiano', available: true },
    { id: 'prod_02', name: 'Focaccia', price: '15.00', description: 'Com alecrim e sal grosso.', imageId: 'focaccia', available: true },
    { id: 'prod_03', name: 'Sanduíche Natural', price: '10.00', description: 'Frango com cenoura e maionese.', imageId: 'sanduiche-natural', available: true },
    { id: 'prod_04', name: 'Bolo de Fubá', price: '8.50', description: 'Com goiabada cremosa.', imageId: 'bolo-fuba', available: false },
    { id: 'prod_05', name: 'Sonho de Creme', price: '7.00', description: 'Fofinho e recheado.', imageId: 'sonho-creme', available: true },
    { id: 'prod_06', name: 'Café Coado', price: '5.00', description: 'Saboroso e na medida certa.', imageId: 'cafe-expresso', available: true },
  ]
};

export default function BakeryPage({ params }: { params: { bakerySlug: string } }) {
  // In a real app, you would fetch bakeryData based on params.bakerySlug
  
  const { name, logo, products, slug } = bakeryData;

  return (
    <div className="flex flex-col min-h-screen">
      <header className="py-4 px-6 md:px-10 border-b flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-sm z-10">
        <div className="flex items-center gap-4">
          {logo && <Image src={logo.imageUrl} alt={logo.description} width={40} height={40} className="rounded-full" />}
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
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
      
      {/* Floating Cart Button */}
      <div className="sticky bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background to-transparent">
        <div className="container mx-auto">
          <Button asChild size="lg" className="w-full md:w-auto md:float-right font-bold text-lg shadow-lg">
            <Link href={`/${slug}/pedido`}>
              <ShoppingCart className="mr-2 h-5 w-5" />
              Ver carrinho (2 itens)
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
