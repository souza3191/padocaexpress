'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { type Order, type OrderItem } from '@/types/order';
import { Skeleton } from './ui/skeleton';
import { cn } from '@/lib/utils';

type OrderCardProps = {
  order: Order;
  actionButton: React.ReactNode;
  statusColor?: string;
  className?: string;
};

function ItemsList({ orderId, bakeryId }: { orderId: string, bakeryId: string }) {
  const firestore = useFirestore();

  const itemsQuery = useMemoFirebase(() => {
    return collection(firestore, 'bakeries', bakeryId, 'orders', orderId, 'orderItems');
  }, [firestore, bakeryId, orderId]);

  const { data: items, isLoading } = useCollection<OrderItem>(itemsQuery);

  if (isLoading) {
    return (
      <div className="space-y-2">
        <Skeleton className="h-4 w-4/5" />
        <Skeleton className="h-4 w-3/5" />
      </div>
    );
  }

  return (
    <ul className="space-y-1 text-sm text-muted-foreground list-disc pl-5">
      {items?.map((item) => (
        <li key={item.id}>
          {item.quantity}x {item.productName}
        </li>
      ))}
    </ul>
  );
}

export function OrderCard({ order, actionButton, statusColor, className }: OrderCardProps) {
  return (
    <Card className={cn("shadow-md", statusColor && "border-l-8", className)} style={{ borderLeftColor: statusColor }}>
        <CardHeader className="flex-row items-start justify-between">
            <div>
                <CardTitle className="text-xl font-bold">{order.pickupSlotStart}</CardTitle>
                <CardDescription>
                    {order.pickupCode} - {order.customerName}
                </CardDescription>
            </div>
            <Badge variant="secondary" className="text-lg">
                {order.totalAmount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </Badge>
        </CardHeader>
        <CardContent>
            <ItemsList orderId={order.id} bakeryId={order.bakeryId} />
        </CardContent>
        <CardFooter>
            {actionButton}
        </CardFooter>
    </Card>
  );
}
