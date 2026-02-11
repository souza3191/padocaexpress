'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { CreditCard, LoaderCircle, Trash2 } from 'lucide-react';
import TimeSlotPicker from '@/components/time-slot-picker';
import Image from 'next/image';

import { useCart } from '@/context/cart-context';
import { useBakery } from '@/context/bakery-context';
import { useFirestore } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import { collection, addDoc, query, where, getDocs, writeBatch, doc } from 'firebase/firestore';


const checkoutSchema = z.object({
  name: z.string().min(3, { message: 'O nome é obrigatório.' }),
  phone: z.string().min(10, { message: 'O celular é obrigatório e deve incluir o DDD.' }),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice, itemCount, removeFromCart, clearCart } = useCart();
  const bakery = useBakery();
  const firestore = useFirestore();
  const { toast } = useToast();

  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | undefined>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { name: '', phone: '' },
  });

  const generatePickupCode = () => {
    return Math.random().toString(36).substring(2, 6).toUpperCase();
  }

  async function onSubmit(values: CheckoutFormValues) {
    setIsSubmitting(true);
    if (itemCount === 0) {
      toast({ variant: 'destructive', title: 'Carrinho vazio', description: 'Adicione produtos antes de finalizar.' });
      setIsSubmitting(false);
      return;
    }
    if (!selectedTimeSlot) {
        toast({ variant: 'destructive', title: 'Horário não selecionado', description: 'Por favor, escolha um horário de retirada.' });
        setIsSubmitting(false);
        return;
    }

    try {
        // 1. Find or create customer
        const customersRef = collection(firestore, 'bakeries', bakery.id, 'customers');
        const q = query(customersRef, where('phoneNumber', '==', values.phone));
        const customerSnapshot = await getDocs(q);
        let customerId: string;

        if (customerSnapshot.empty) {
            const newCustomerDoc = await addDoc(customersRef, {
                bakeryId: bakery.id,
                name: values.name,
                phoneNumber: values.phone,
            });
            customerId = newCustomerDoc.id;
        } else {
            customerId = customerSnapshot.docs[0].id;
        }

        // 2. Create order and order items in a batch
        const pickupCode = generatePickupCode();
        const batch = writeBatch(firestore);

        // Create Order
        const newOrderRef = doc(collection(firestore, 'bakeries', bakery.id, 'orders'));
        const orderData = {
            bakeryId: bakery.id,
            customerId: customerId,
            customerName: values.name, // denormalize for easy display
            orderDate: new Date().toISOString(),
            pickupSlotStart: selectedTimeSlot,
            totalAmount: totalPrice,
            paymentMethod: 'PIX',
            paymentStatus: 'PAID', // Simulating successful payment
            orderStatus: 'CONFIRMED',
            pickupCode: pickupCode,
            itemCount: itemCount,
        };
        batch.set(newOrderRef, orderData);

        // Create Order Items
        for (const item of items) {
            const orderItemRef = doc(collection(newOrderRef, 'orderItems'));
            batch.set(orderItemRef, {
                productId: item.id,
                productName: item.name, // denormalize
                quantity: item.quantity,
                unitPrice: item.price,
            });
        }
        
        await batch.commit();
        
        toast({
            title: 'Pedido realizado com sucesso!',
            description: `Seu código de retirada é ${pickupCode}.`,
        });

        clearCart();
        router.push(`/${bakery.customUrl}/confirmacao/${pickupCode}`);

    } catch (error) {
        console.error("Checkout error:", error);
        toast({
            variant: "destructive",
            title: "Erro ao finalizar pedido",
            description: "Ocorreu um problema ao salvar seu pedido. Tente novamente."
        });
    } finally {
        setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-muted/40">
      <div className="container mx-auto p-4 md:p-8">
        <h1 className="text-3xl font-bold font-headline mb-6">Finalizar Pedido</h1>
        {itemCount === 0 ? (
             <Card className="text-center">
                 <CardHeader>
                     <CardTitle>Seu carrinho está vazio</CardTitle>
                     <CardDescription>Adicione alguns produtos da nossa vitrine para continuar.</CardDescription>
                 </CardHeader>
                 <CardContent>
                     <Button asChild>
                         <Link href={`/${bakery.customUrl}`}>Voltar para a vitrine</Link>
                     </Button>
                 </CardContent>
             </Card>
        ) : (
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-8">
                    <Card>
                    <CardHeader>
                        <CardTitle>Horário de Retirada</CardTitle>
                        <CardDescription>Selecione o melhor horário para buscar seu pedido.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <TimeSlotPicker selectedSlot={selectedTimeSlot} onSlotChange={setSelectedTimeSlot} />
                    </CardContent>
                    </Card>

                    <Card>
                    <CardHeader>
                        <CardTitle>Seus Dados</CardTitle>
                        <CardDescription>Para identificação e confirmação do pedido.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Nome</FormLabel>
                                <FormControl>
                                    <Input placeholder="Seu nome completo" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Celular (com DDD)</FormLabel>
                                <FormControl>
                                    <Input type="tel" placeholder="(99) 99999-9999" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                    </CardContent>
                    </Card>
                </div>

                <div className="md:col-span-1">
                    <Card className="sticky top-8">
                    <CardHeader>
                        <CardTitle>Resumo do Pedido</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <ul className="space-y-3">
                        {items.map(item => (
                            <li key={item.id} className="flex justify-between items-center text-sm">
                                <div className="flex items-center gap-3">
                                    <Image src={item.imageUrl || `https://picsum.photos/seed/${item.id}/100/100`} alt={item.name} width={40} height={40} className="rounded-md" unoptimized />
                                    <div>
                                        <span>{item.quantity}x {item.name}</span>
                                        <p className="text-muted-foreground">R$ {item.price.toFixed(2)}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="font-medium">R$ {(item.quantity * item.price).toFixed(2)}</span>
                                    <Button type="button" variant="ghost" size="icon" className="h-8 w-8" onClick={() => removeFromCart(item.id)}>
                                        <Trash2 className="h-4 w-4 text-destructive" />
                                    </Button>
                                </div>
                            </li>
                        ))}
                        </ul>
                        <Separator />
                        <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Subtotal</span>
                            <span>R$ {totalPrice.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Taxas</span>
                            <span>R$ 0.00</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between font-bold text-lg">
                            <span>Total</span>
                            <span>R$ {totalPrice.toFixed(2)}</span>
                        </div>
                        </div>
                        <Button type="submit" size="lg" className="w-full font-bold" disabled={isSubmitting}>
                            {isSubmitting ? <LoaderCircle className="animate-spin" /> : <CreditCard className="mr-2 h-5 w-5" />}
                            {isSubmitting ? 'Finalizando...' : 'Pagar com PIX'}
                        </Button>
                    </CardContent>
                    </Card>
                </div>
            </form>
            </Form>
        )}
      </div>
    </div>
  );
}
