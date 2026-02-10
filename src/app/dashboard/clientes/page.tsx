'use client';

import { useState, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { MoreHorizontal, FileText, Users, Crown, UserPlus, LoaderCircle } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

// Matching firestore data
type CustomerDoc = {
  id: string;
  name: string;
  phoneNumber: string;
  avatarId?: string;
};

type OrderDoc = {
  id: string;
  customerId: string;
  orderDate: string; // ISO String
  totalAmount: number;
};

// Type for the final data displayed
type AggregatedCustomer = CustomerDoc & {
  totalSpent: number;
  orderCount: number;
  lastOrder: string;
};

function CustomerRowSkeleton() {
    return (
        <TableRow>
            <TableCell>
                <div className="flex items-center gap-4">
                    <Skeleton className="h-9 w-9 rounded-full" />
                    <Skeleton className="h-5 w-32" />
                </div>
            </TableCell>
            <TableCell className="hidden sm:table-cell"><Skeleton className="h-5 w-24" /></TableCell>
            <TableCell className="hidden md:table-cell"><Skeleton className="h-5 w-20" /></TableCell>
            <TableCell className="text-right"><Skeleton className="h-5 w-8 ml-auto" /></TableCell>
            <TableCell className="text-right"><Skeleton className="h-5 w-16 ml-auto" /></TableCell>
            <TableCell><Skeleton className="h-8 w-8 ml-auto rounded-md" /></TableCell>
        </TableRow>
    )
}

export default function CustomersPage() {
  const { user } = useUser();
  const firestore = useFirestore();
  const [aggregatedCustomers, setAggregatedCustomers] = useState<AggregatedCustomer[]>([]);
  const [isAggregating, setIsAggregating] = useState(true);

  // 1. Fetch all customers for the current bakery
  const customersQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, 'bakeries', user.uid, 'customers'), orderBy('name'));
  }, [user, firestore]);
  const { data: customers, isLoading: areCustomersLoading } = useCollection<CustomerDoc>(customersQuery);

  // 2. Fetch all orders for the current bakery
  const ordersQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, 'bakeries', user.uid, 'orders'), orderBy('orderDate', 'desc'));
  }, [user, firestore]);
  const { data: orders, isLoading: areOrdersLoading } = useCollection<OrderDoc>(ordersQuery);

  // 3. Aggregate data when both fetches are complete
  useEffect(() => {
    const isLoading = areCustomersLoading || areOrdersLoading;
    setIsAggregating(isLoading);

    if (isLoading || !customers) {
      return;
    }

    if (!orders) {
        // Handle case with customers but no orders yet
        const initialCustomers = customers.map(c => ({
            ...c,
            totalSpent: 0,
            orderCount: 0,
            lastOrder: 'Nenhum pedido',
        }));
        setAggregatedCustomers(initialCustomers);
        return;
    }

    const ordersByCustomer = new Map<string, { totalSpent: number; orderCount: number; lastOrderDate: Date }>();

    for (const order of orders) {
        if (!order.customerId) continue;
        const existing = ordersByCustomer.get(order.customerId) || { totalSpent: 0, orderCount: 0, lastOrderDate: new Date(0) };
        
        existing.orderCount += 1;
        existing.totalSpent += order.totalAmount;

        const orderDate = new Date(order.orderDate);
        if (orderDate > existing.lastOrderDate) {
            existing.lastOrderDate = orderDate;
        }
        ordersByCustomer.set(order.customerId, existing);
    }
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const newAggregatedCustomers: AggregatedCustomer[] = customers.map(customer => {
        const stats = ordersByCustomer.get(customer.id);
        let lastOrderString = 'Nenhum pedido';

        if (stats?.lastOrderDate && stats.lastOrderDate.getTime() > 0) {
            const lastOrderDay = new Date(stats.lastOrderDate);
            lastOrderDay.setHours(0,0,0,0);

            if (lastOrderDay.getTime() === today.getTime()) {
                lastOrderString = 'Hoje';
            } else if (lastOrderDay.getTime() === yesterday.getTime()) {
                lastOrderString = 'Ontem';
            } else {
                lastOrderString = stats.lastOrderDate.toLocaleDateString('pt-BR');
            }
        }

        return {
            ...customer,
            totalSpent: stats?.totalSpent || 0,
            orderCount: stats?.orderCount || 0,
            lastOrder: lastOrderString,
        };
    }).sort((a, b) => b.totalSpent - a.totalSpent); // Sort by total spent
    
    setAggregatedCustomers(newAggregatedCustomers);

  }, [customers, orders, areCustomersLoading, areOrdersLoading]);

  const mostValuableCustomer = aggregatedCustomers[0];

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Base de Clientes</h2>
          <p className="text-muted-foreground">
            Veja o histórico e o valor total gasto por cada cliente.
          </p>
        </div>
        <Button>
          <UserPlus className="mr-2 h-4 w-4" />
          Adicionar Cliente
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Clientes</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {isAggregating ? <Skeleton className="h-8 w-12 mt-1" /> : (
                <div className="text-2xl font-bold">{aggregatedCustomers.length}</div>
            )}
            <p className="text-xs text-muted-foreground">Clientes cadastrados na sua loja.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cliente Mais Valioso</CardTitle>
            <Crown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
             {isAggregating ? <Skeleton className="h-8 w-40 mt-1" /> : (
                 <>
                    <div className="text-2xl font-bold">{mostValuableCustomer?.name || '-'}</div>
                    <p className="text-xs text-muted-foreground">
                        Total gasto: { (mostValuableCustomer?.totalSpent || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    </p>
                 </>
            )}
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
              {isAggregating && [...Array(5)].map((_, i) => <CustomerRowSkeleton key={i} />) }

              {!isAggregating && aggregatedCustomers.length > 0 && aggregatedCustomers.map((customer) => {
                const avatar = PlaceHolderImages.find(img => img.id === customer.avatarId);
                return (
                  <TableRow key={customer.id}>
                    <TableCell>
                      <div className="flex items-center gap-4">
                        <Avatar className="hidden h-9 w-9 sm:flex">
                          {avatar?.imageUrl && <AvatarImage src={avatar?.imageUrl} alt={avatar?.description} />}
                          <AvatarFallback>{customer.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div className="font-medium">{customer.name}</div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">{customer.phoneNumber}</TableCell>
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
              {!isAggregating && aggregatedCustomers.length === 0 && (
                <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center">
                        Nenhum cliente encontrado.
                    </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
      </div>
    </div>
  );
}
