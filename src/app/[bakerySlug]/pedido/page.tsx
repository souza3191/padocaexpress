import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CreditCard } from 'lucide-react';
import TimeSlotPicker from '@/components/time-slot-picker';

const orderSummary = {
  items: [
    { name: 'Pão Italiano', quantity: 1, price: 12.00 },
    { name: 'Sonho de Creme', quantity: 3, price: 7.00 },
  ],
  subtotal: 33.00,
  tax: 0.00,
  total: 33.00,
};

export default function CheckoutPage({ params }: { params: { bakerySlug: string } }) {
  const orderId = 'PF-3C4D';
  return (
    <div className="min-h-screen bg-muted/40">
      <div className="container mx-auto p-4 md:p-8">
        <h1 className="text-3xl font-bold font-headline mb-6">Finalizar Pedido</h1>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Horário de Retirada</CardTitle>
                <CardDescription>Selecione o melhor horário para buscar seu pedido.</CardDescription>
              </CardHeader>
              <CardContent>
                <TimeSlotPicker />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Seus Dados</CardTitle>
                <CardDescription>Para identificação e confirmação do pedido.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nome</Label>
                  <Input id="name" placeholder="Seu nome completo" defaultValue="Marcos Alves" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Celular</Label>
                  <Input id="phone" placeholder="(99) 99999-9999" />
                  <p className="text-xs text-muted-foreground">Você receberá um código de confirmação via SMS.</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="md:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>Resumo do Pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {orderSummary.items.map(item => (
                    <li key={item.name} className="flex justify-between text-sm">
                      <span>{item.quantity}x {item.name}</span>
                      <span>R$ {(item.quantity * item.price).toFixed(2)}</span>
                    </li>
                  ))}
                </ul>
                <Separator />
                <div className="space-y-2">
                   <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>R$ {orderSummary.subtotal.toFixed(2)}</span>
                  </div>
                   <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Taxas</span>
                    <span>R$ {orderSummary.tax.toFixed(2)}</span>
                  </div>
                  <Separator />
                   <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>R$ {orderSummary.total.toFixed(2)}</span>
                  </div>
                </div>
                <Button asChild size="lg" className="w-full font-bold">
                  <Link href={`/${params.bakerySlug}/confirmacao/${orderId}`}>
                    <CreditCard className="mr-2 h-5 w-5" />
                    Pagar com PIX
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}