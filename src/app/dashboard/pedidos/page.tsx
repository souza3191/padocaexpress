'use client';

import { useMemo, useState } from 'react';
import { doc } from 'firebase/firestore';
import { useUser, useFirestore, useCollection, useMemoFirebase, updateDocumentNonBlocking } from '@/firebase';
import { collection, query, where, orderBy } from 'firebase/firestore';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Bell, UtensilsCrossed, CheckCircle, PackageCheck, LoaderCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { OrderCard } from '@/components/order-card';
import { type Order, type OrderStatus } from '@/types/order';
import { Skeleton } from '@/components/ui/skeleton';

function OrderSkeleton() {
    return (
        <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6 space-y-4">
            <div className="flex justify-between items-start">
                <div>
                    <Skeleton className="h-7 w-20 mb-2" />
                    <Skeleton className="h-4 w-40" />
                </div>
                <Skeleton className="h-8 w-24" />
            </div>
            <div className="space-y-2">
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-4 w-3/5" />
            </div>
            <Skeleton className="h-10 w-full" />
        </div>
    );
}


export default function OrdersPage() {
  const { user } = useUser();
  const firestore = useFirestore();
  const [isUpdating, setIsUpdating] = useState<Record<string, boolean>>({});

  const ordersQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
        collection(firestore, 'bakeries', user.uid, 'orders'),
        where('orderStatus', '!=', 'DELIVERED'),
        orderBy('orderStatus'),
        orderBy('pickupSlotStart')
    );
  }, [user, firestore]);

  const { data: orders, isLoading } = useCollection<Order>(ordersQuery);

  const handleStatusUpdate = (orderId: string, newStatus: OrderStatus) => {
    if (!user) return;
    setIsUpdating(prev => ({...prev, [orderId]: true}));
    const orderRef = doc(firestore, 'bakeries', user.uid, 'orders', orderId);
    updateDocumentNonBlocking(orderRef, { orderStatus: newStatus });
    
    setTimeout(() => {
        setIsUpdating(prev => ({...prev, [orderId]: false}));
    }, 500);
  };
  
  const confirmed = useMemo(() => orders?.filter(o => o.orderStatus === 'CONFIRMED') || [], [orders]);
  const preparing = useMemo(() => orders?.filter(o => o.orderStatus === 'PREPARING') || [], [orders]);
  const ready = useMemo(() => orders?.filter(o => o.orderStatus === 'READY') || [], [orders]);

  const renderOrderList = (orderList: Order[], nextStatus: OrderStatus, buttonText: string, ButtonIcon: React.ElementType) => {
    if (isLoading) {
        return [...Array(2)].map((_, i) => <OrderSkeleton key={i} />);
    }
    if (orderList.length === 0) {
        return <p className="text-muted-foreground col-span-full text-center pt-8">Nenhum pedido nesta etapa.</p>
    }
    return orderList.map(order => (
        <OrderCard 
            key={order.id} 
            order={order} 
            actionButton={
                <Button 
                    className="w-full font-bold"
                    variant={nextStatus === 'READY' ? 'secondary' : 'default'}
                    disabled={isUpdating[order.id]}
                    onClick={() => handleStatusUpdate(order.id, nextStatus)}
                >
                    {isUpdating[order.id] ? <LoaderCircle className="animate-spin" /> : <ButtonIcon className="mr-2 h-4 w-4" />}
                    {buttonText}
                </Button>
            }
        />
    ));
  };


  return (
    <div className="flex-1 space-y-4 p-4 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Painel de Operação</h2>
          <p className="text-muted-foreground">Gerencie os pedidos agendados para hoje.</p>
        </div>
        <Button variant="outline">
          <Bell className="mr-2 h-4 w-4" /> Alertas Sonoros Ativados
        </Button>
      </div>
      <Tabs defaultValue="proximos" className="space-y-4">
        <TabsList>
          <TabsTrigger value="proximos">Próximos ({isLoading ? '...' : confirmed.length})</TabsTrigger>
          <TabsTrigger value="em-preparo">Em Preparo ({isLoading ? '...' : preparing.length})</TabsTrigger>
          <TabsTrigger value="prontos">Pronto para Retirada ({isLoading ? '...' : ready.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="proximos" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {renderOrderList(confirmed, 'PREPARING', 'Iniciar Preparo', UtensilsCrossed)}
          </div>
        </TabsContent>
        <TabsContent value="em-preparo" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {renderOrderList(preparing, 'READY', 'Marcar como Pronto', PackageCheck)}
            </div>
        </TabsContent>
        <TabsContent value="prontos" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {renderOrderList(ready, 'DELIVERED', 'Entregar Pedido', CheckCircle)}
            </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
