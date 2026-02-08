import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Bell, UtensilsCrossed, CheckCircle, PackageCheck } from 'lucide-react';

const orders = {
  proximos: [
    { id: 'PD-8A2B', time: '08:00', name: 'Ana Souza', items: ['6x Pão Francês', '200g Queijo Mussarela'], total: 'R$ 22,50' },
    { id: 'PD-9C4D', time: '08:15', name: 'Carlos Lima', items: ['4x Croissant', '2x Suco de Laranja'], total: 'R$ 38,00' },
  ],
  emPreparo: [
    { id: 'PD-7E6F', time: '07:45', name: 'Mariana Costa', items: ['12x Pão de Queijo'], total: 'R$ 18,00' },
  ],
  prontos: [
    { id: 'PD-6G8H', time: '07:30', name: 'Rafael Santos', items: ['2x Pão Doce', '1x Café Expresso'], total: 'R$ 15,00' },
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
