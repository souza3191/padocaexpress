import Image from 'next/image';
import { MoreHorizontal } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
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

const products = [
    { id: 'prod_01', name: 'Pão Italiano', price: 'R$ 12,00', status: 'Disponível', imageId: 'pao-italiano' },
    { id: 'prod_02', name: 'Focaccia', price: 'R$ 15,00', status: 'Disponível', imageId: 'focaccia' },
    { id: 'prod_03', name: 'Sanduíche Natural', price: 'R$ 10,00', status: 'Disponível', imageId: 'sanduiche-natural' },
    { id: 'prod_04', name: 'Bolo de Fubá', price: 'R$ 8,50', status: 'Esgotado', imageId: 'bolo-fuba' },
    { id: 'prod_05', name: 'Sonho de Creme', price: 'R$ 7,00', status: 'Disponível', imageId: 'sonho-creme' },
    { id: 'prod_06', name: 'Café Coado', price: 'R$ 5,00', status: 'Disponível', imageId: 'cafe-expresso' },
];

export default function ProductsPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Meus Produtos</h2>
          <p className="text-muted-foreground">Adicione, edite e gerencie os itens da sua padaria.</p>
        </div>
        <Button>Adicionar Produto</Button>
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
            {products.map((product) => {
              const image = PlaceHolderImages.find((img) => img.id === product.imageId);
              return (
                <TableRow key={product.id}>
                  <TableCell className="hidden sm:table-cell">
                    {image && (
                      <Image
                        alt={product.name}
                        className="aspect-square rounded-md object-cover"
                        height="64"
                        src={image.imageUrl}
                        width="64"
                        data-ai-hint={image.imageHint}
                      />
                    )}
                  </TableCell>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Switch 
                        id={`status-${product.id}`} 
                        checked={product.status === 'Disponível'}
                        aria-label="Disponibilidade do produto"
                      />
                       <Label htmlFor={`status-${product.id}`} className={product.status === 'Disponível' ? 'text-green-600' : 'text-red-600'}>
                         {product.status}
                       </Label>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">{product.price}</TableCell>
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
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
