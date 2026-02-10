'use client';

import { useMemo, useState, useEffect } from 'react';
import Link from 'next/link';
import { doc } from 'firebase/firestore';
import { useUser, useFirestore, useCollection, useMemoFirebase, updateDocumentNonBlocking, useAuth } from '@/firebase';
import { collection, query, where, orderBy } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { Bell, UtensilsCrossed, CheckCircle, PackageCheck, LogOut, LoaderCircle } from 'lucide-react';
import { Logo } from '@/components/logo';
import { OrderCard } from '@/components/order-card';
import { type Order, type OrderStatus } from '@/types/order';
import { Skeleton } from '@/components/ui/skeleton';

function OrderColumnSkeleton() {
    return (
        <div className="p-4 space-y-4">
            {[...Array(3)].map((_, i) => (
                 <div key={i} className="rounded-lg border bg-card text-card-foreground shadow-sm p-6 space-y-4">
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
            ))}
        </div>
    )
}

const StatusColumn = ({ title, count, children, className, isLoading }: { title: string, count: number, children: React.ReactNode, className?: string, isLoading: boolean }) => (
    <div className={className}>
        <div className="p-4 sticky top-16 bg-muted z-10">
            <h2 className="text-2xl font-bold">{title} ({isLoading ? <LoaderCircle className="h-6 w-6 inline animate-spin" /> : count})</h2>
        </div>
        <div className="p-4 space-y-4">
            {isLoading ? <OrderColumnSkeleton /> : children}
        </div>
    </div>
);


export default function OperationPanelPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const auth = useAuth();
  const router = useRouter();
  const [isUpdating, setIsUpdating] = useState<Record<string, boolean>>({});

  useEffect(() => {
    // Redirect to login if not loading and no user is found.
    // This protects the operator panel.
    if (!isUserLoading && !user) {
      router.replace('/login');
    }
  }, [user, isUserLoading, router]);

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

  const handleSignOut = async () => {
    await signOut(auth);
    router.push('/operacao/login');
  };

  const renderOrderList = (orderList: Order[], nextStatus: OrderStatus, buttonText: string, ButtonIcon: React.ElementType, statusColor: string, buttonVariant: "default" | "secondary" = "default", buttonBgClass?: string) => {
    if (orderList.length === 0 && !isLoading) {
        return <p className="text-muted-foreground text-center">Nenhum pedido aqui.</p>
    }
    return orderList.map(order => (
        <OrderCard 
            key={order.id} 
            order={order}
            statusColor={statusColor}
            className="text-left"
            actionButton={
                <Button 
                    size="lg"
                    className={`w-full font-bold text-lg ${buttonBgClass}`}
                    variant={buttonVariant}
                    disabled={isUpdating[order.id]}
                    onClick={() => handleStatusUpdate(order.id, nextStatus)}
                >
                    {isUpdating[order.id] ? <LoaderCircle className="animate-spin" /> : <ButtonIcon className="mr-2 h-5 w-5" />}
                    {buttonText}
                </Button>
            }
        />
    ));
  };
  
  if (isUserLoading || !user) {
    return (
       <div className="absolute inset-0 flex items-center justify-center bg-muted">
            <div className="flex flex-col items-center gap-4">
                <Logo />
                <LoaderCircle className="animate-spin h-8 w-8 text-primary" />
                <p className="text-muted-foreground">Carregando painel de operação...</p>
            </div>
        </div>
    )
  }

  return (
    <div className="min-h-screen bg-muted">
        <header className="py-2 px-6 border-b flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-sm z-20">
            <Logo />
            <div className="flex items-center gap-4">
                 <Button variant="outline">
                    <Bell className="mr-2 h-4 w-4" /> Alertas Sonoros
                </Button>
                <Button variant="destructive" onClick={handleSignOut}>
                    <LogOut className="mr-2 h-4 w-4" /> Sair
                </Button>
            </div>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-3 min-h-[calc(100vh-65px)]">
            <StatusColumn title="Próximos" count={confirmed.length} className="border-r bg-sky-50" isLoading={isLoading}>
                 {renderOrderList(confirmed, 'PREPARING', 'Iniciar Preparo', UtensilsCrossed, 'hsl(var(--primary))')}
            </StatusColumn>

             <StatusColumn title="Em Preparo" count={preparing.length} className="border-r bg-amber-50" isLoading={isLoading}>
                {renderOrderList(preparing, 'READY', 'Marcar como Pronto', PackageCheck, 'hsl(var(--accent))', 'secondary')}
            </StatusColumn>

            <StatusColumn title="Pronto p/ Retirada" count={ready.length} className="bg-green-50" isLoading={isLoading}>
                 {renderOrderList(ready, 'DELIVERED', 'Entregar Pedido', CheckCircle, 'hsl(var(--ring))', 'default', 'bg-green-600 hover:bg-green-700')}
            </StatusColumn>
        </main>
    </div>
  );
}
