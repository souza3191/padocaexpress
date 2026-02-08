import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Bell, UtensilsCrossed, CheckCircle, PackageCheck } from 'lucide-react';

const orders = {
  proximos: [
    { id: 'PF-1A2B', time: '09:00', name: 'Juliana Paes', items: ['2x Focaccia', '1x Café Coado'], total: 'R$ 35,00' },
    { id: 'PF-3C4D', time: '09:15', name: 'Marcos Alves', items: ['1x Pão Italiano', '3x Sonho de Creme'], total: 'R$ 33,00' },
  ],
  emPreparo: [
    { id: 'PF-5E6F', time: '08:45', name: 'Beatriz Martins', items: ['2x Sanduíche Natural'], total: 'R$ 20,00' },
  ],
  prontos: [
    { id: 'PF-7G8H', time: '08:30', name: 'Leonardo Faria', items: ['1x Bolo de Fubá'], total: 'R$ 8,50' },
  ]
};

const OrderCard = ({ order, actionButton }: { order: any, actionButton: React.ReactNode }) => (
  <Card className="shadow-md">
    <CardHeader className="flex-row items-start justify-between">
      <div>
        <CardTitle className="text-xl">{order.time}</CardTitle>
        <CardDescription>{order.id} - {order.name}</CardDescription>
      </div>
      <Badge variant="secondary" className="text-lg">
        {order.total}
      </Badge>
    </CardHeader>
    <CardContent>
      <ul className="space-y-1 text-sm text-muted-foreground list-disc pl-5">
        {order.items.map((item: string, index: number) => <li key={index}>{item}</li>)}
      </ul>
    </CardContent>
    <CardFooter>
      {actionButton}
    </CardFooter>
  </Card>
);

export default function OrdersPage() {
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
          <TabsTrigger value="proximos">Próximos ({orders.proximos.length})</TabsTrigger>
          <TabsTrigger value="em-preparo">Em Preparo ({orders.emPreparo.length})</TabsTrigger>
          <TabsTrigger value="prontos">Pronto para Retirada ({orders.prontos.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="proximos" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {orders.proximos.map(order => (
              <OrderCard key={order.id} order={order} actionButton={
                <Button className="w-full font-bold">
                  <UtensilsCrossed className="mr-2 h-4 w-4" /> Iniciar Preparo
                </Button>
              } />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="em-preparo" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {orders.emPreparo.map(order => (
                    <OrderCard key={order.id} order={order} actionButton={
                        <Button className="w-full font-bold bg-blue-600 hover:bg-blue-700">
                            <PackageCheck className="mr-2 h-4 w-4" /> Marcar como Pronto
                        </Button>
                    }/>
                ))}
            </div>
        </TabsContent>
        <TabsContent value="prontos" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {orders.prontos.map(order => (
                    <OrderCard key={order.id} order={order} actionButton={
                        <Button className="w-full font-bold bg-green-600 hover:bg-green-700">
                            <CheckCircle className="mr-2 h-4 w-4" /> Entregar Pedido
                        </Button>
                    } />
                ))}
            </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
