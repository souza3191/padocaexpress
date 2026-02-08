import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Bell, UtensilsCrossed, CheckCircle, PackageCheck, LogOut } from 'lucide-react';
import { Logo } from '@/components/logo';
import Link from 'next/link';

const orders = {
  proximos: [
    { id: 'PF-1A2B', time: '09:00', name: 'Juliana Paes', items: ['2x Focaccia', '1x Café Coado'], total: 'R$ 35,00' },
    { id: 'PF-3C4D', time: '09:15', name: 'Marcos Alves', items: ['1x Pão Italiano', '3x Sonho de Creme'], total: 'R$ 33,00' },
    { id: 'PF-9I0J', time: '09:15', name: 'Ricardo Neves', items: ['5x Pão de Queijo', '1x Suco de Laranja'], total: 'R$ 28,00' },
  ],
  emPreparo: [
    { id: 'PF-5E6F', time: '08:45', name: 'Beatriz Martins', items: ['2x Sanduíche Natural'], total: 'R$ 20,00' },
  ],
  prontos: [
    { id: 'PF-7G8H', time: '08:30', name: 'Leonardo Faria', items: ['1x Bolo de Fubá'], total: 'R$ 8,50' },
  ]
};

const StatusColumn = ({ title, count, children, className }: { title: string, count: number, children: React.ReactNode, className?: string }) => (
    <div className={className}>
        <div className="p-4 sticky top-16 bg-muted z-10">
            <h2 className="text-2xl font-bold">{title} ({count})</h2>
        </div>
        <div className="p-4 space-y-4">
            {children}
        </div>
    </div>
);


const OrderCard = ({ order, actionButton, statusColor }: { order: any, actionButton: React.ReactNode, statusColor: string }) => (
  <Card className="shadow-xl border-l-8" style={{ borderLeftColor: statusColor }}>
    <CardHeader className="flex-row items-start justify-between">
      <div>
        <CardTitle className="text-3xl font-bold">{order.time}</CardTitle>
        <CardDescription className="text-base">{order.id} - {order.name}</CardDescription>
      </div>
      <Badge variant="secondary" className="text-xl px-4 py-1">
        {order.total}
      </Badge>
    </CardHeader>
    <CardContent>
      <ul className="space-y-2 text-base text-muted-foreground list-disc pl-5">
        {order.items.map((item: string, index: number) => <li key={index}>{item}</li>)}
      </ul>
    </CardContent>
    <CardFooter>
      {actionButton}
    </CardFooter>
  </Card>
);

export default function OperationPanelPage() {
  return (
    <div className="min-h-screen bg-muted">
        <header className="py-2 px-6 border-b flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-sm z-20">
            <Logo />
            <div className="flex items-center gap-4">
                 <Button variant="outline">
                    <Bell className="mr-2 h-4 w-4" /> Alertas Sonoros
                </Button>
                <Button variant="destructive" asChild>
                    <Link href="/operacao/login">
                        <LogOut className="mr-2 h-4 w-4" /> Sair
                    </Link>
                </Button>
            </div>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-3 min-h-[calc(100vh-65px)]">
            <StatusColumn title="Próximos" count={orders.proximos.length} className="border-r bg-sky-50">
                 {orders.proximos.map(order => (
                    <OrderCard key={order.id} order={order} statusColor="hsl(var(--primary))" actionButton={
                        <Button size="lg" className="w-full font-bold text-lg">
                        <UtensilsCrossed className="mr-2 h-5 w-5" /> Iniciar Preparo
                        </Button>
                    } />
                ))}
            </StatusColumn>

             <StatusColumn title="Em Preparo" count={orders.emPreparo.length} className="border-r bg-amber-50">
                {orders.emPreparo.map(order => (
                    <OrderCard key={order.id} order={order} statusColor="hsl(var(--accent))" actionButton={
                        <Button size="lg" variant="secondary" className="w-full font-bold text-lg">
                            <PackageCheck className="mr-2 h-5 w-5" /> Marcar como Pronto
                        </Button>
                    }/>
                ))}
            </StatusColumn>

            <StatusColumn title="Pronto p/ Retirada" count={orders.prontos.length} className="bg-green-50">
                {orders.prontos.map(order => (
                    <OrderCard key={order.id} order={order} statusColor="hsl(var(--ring))" actionButton={
                        <Button size="lg" className="w-full font-bold text-lg bg-green-600 hover:bg-green-700">
                            <CheckCircle className="mr-2 h-5 w-5" /> Entregar Pedido
                        </Button>
                    } />
                ))}
            </StatusColumn>
        </main>
    </div>
  );
}
