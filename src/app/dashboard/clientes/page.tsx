import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { MoreHorizontal, FileText, Users, Crown } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const customers = [
  {
    id: 'cust_01',
    name: 'Juliana Paes',
    phone: '(11) 98765-4321',
    totalSpent: 35.00,
    orderCount: 1,
    lastOrder: 'Hoje',
    avatarId: 'avatar-juliana'
  },
  {
    id: 'cust_05',
    name: 'Carla Dias',
    phone: '(51) 97777-3333',
    totalSpent: 128.75,
    orderCount: 5,
    lastOrder: 'Semana passada',
    avatarId: 'avatar-carla'
  },
  {
    id: 'cust_02',
    name: 'Marcos Alves',
    phone: '(21) 99999-8888',
    totalSpent: 33.00,
    orderCount: 1,
    lastOrder: 'Hoje',
    avatarId: 'avatar-marcos'
  },
  {
    id: 'cust_03',
    name: 'Beatriz Martins',
    phone: '(31) 91234-5678',
    totalSpent: 20.00,
    orderCount: 1,
    lastOrder: 'Ontem',
    avatarId: 'avatar-beatriz'
  },
  {
    id: 'cust_04',
    name: 'Leonardo Faria',
    phone: '(41) 95555-4444',
    totalSpent: 8.50,
    orderCount: 1,
    lastOrder: '2 dias atrás',
    avatarId: 'avatar-leonardo'
  },
];

export default function CustomersPage() {
    const sortedCustomers = [...customers].sort((a, b) => b.totalSpent - a.totalSpent);
    const mostValuableCustomer = sortedCustomers[0];

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Base de Clientes</h2>
          <p className="text-muted-foreground">
            Veja o histórico e o valor total gasto por cada cliente.
          </p>
        </div>
        <Button>Adicionar Cliente</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Clientes</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{customers.length}</div>
            <p className="text-xs text-muted-foreground">+2 novos este mês</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cliente Mais Valioso</CardTitle>
            <Crown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mostValuableCustomer.name}</div>
            <p className="text-xs text-muted-foreground">
                Total gasto: {mostValuableCustomer.totalSpent.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Cliente</TableHead>
                <TableHead className="hidden sm:table-cell">Contato</TableHead>
                <TableHead className="hidden md:table-cell">Último Pedido</TableHead>
                <TableHead className="text-right">Pedidos</TableHead>
                <TableHead className="text-right">Total Gasto</TableHead>
                <TableHead>
                  <span className="sr-only">Ações</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedCustomers.map((customer) => {
                const avatar = PlaceHolderImages.find(img => img.id === customer.avatarId);
                return (
                  <TableRow key={customer.id}>
                    <TableCell>
                      <div className="flex items-center gap-4">
                        <Avatar className="hidden h-9 w-9 sm:flex">
                          <AvatarImage src={avatar?.imageUrl} alt={avatar?.description} />
                          <AvatarFallback>{customer.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div className="font-medium">{customer.name}</div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">{customer.phone}</TableCell>
                    <TableCell className="hidden md:table-cell">{customer.lastOrder}</TableCell>
                    <TableCell className="text-right">{customer.orderCount}</TableCell>
                    <TableCell className="text-right">
                      {customer.totalSpent.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    </TableCell>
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
                          <DropdownMenuItem>
                            <FileText className="mr-2 h-4 w-4" />
                            Ver Histórico de Pedidos
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
      </div>
    </div>
  );
}
