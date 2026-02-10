'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { User, Camera, LoaderCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useFirestore, setDocumentNonBlocking } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

const customerSchema = z.object({
  name: z.string().min(2, { message: 'O nome é obrigatório.' }),
  phone: z.string().min(10, { message: 'O celular é obrigatório e deve incluir o DDD.' }),
});

type CustomerFormValues = z.infer<typeof customerSchema>;

function AvatarUpload() {
  return (
    <div className="flex flex-col items-center space-y-4">
        <div className="relative">
            <div className="w-32 h-32 rounded-full bg-muted flex items-center justify-center border">
                <User className="w-16 h-16 text-muted-foreground" />
            </div>
            <Button asChild size="icon" variant="outline" className="absolute -bottom-2 -right-2 rounded-full border-2 border-background bg-card hover:bg-muted">
                 <Label htmlFor="photo-upload" className="cursor-pointer h-full w-full flex items-center justify-center">
                    <Camera className="w-5 h-5" />
                    <Input id="photo-upload" type="file" className="sr-only" accept="image/*" />
                 </Label>
            </Button>
        </div>
        <p className="text-sm text-muted-foreground">Foto (opcional)</p>
    </div>
  );
}

export function CustomerSignUpForm({ bakeryId, onSuccess }: { bakeryId: string; onSuccess?: () => void }) {
  const firestore = useFirestore();
  const { toast } = useToast();

  const form = useForm<CustomerFormValues>({
    resolver: zodResolver(customerSchema),
    defaultValues: {
      name: '',
      phone: '',
    },
  });

  async function onSubmit(values: CustomerFormValues) {
    if (!bakeryId) {
        toast({ variant: "destructive", title: "Erro", description: "Identificador da padaria não encontrado." });
        return;
    }
    try {
      const customersRef = collection(firestore, 'bakeries', bakeryId, 'customers');
      const newCustomerRef = doc(customersRef);
      
      const customerData = {
        id: newCustomerRef.id,
        bakeryId: bakeryId,
        name: values.name,
        phoneNumber: values.phone,
        email: '' // Not collected in this form
      };
      
      setDocumentNonBlocking(newCustomerRef, customerData, { merge: false });

      toast({
        title: "Conta criada com sucesso!",
        description: "Seus dados foram salvos para a próxima compra.",
      });

      form.reset();
      if (onSuccess) {
        onSuccess();
      }

    } catch (error: any) {
        console.error("Customer sign-up Error", error);
        toast({
          variant: "destructive",
          title: "Erro ao criar conta",
          description: "Não foi possível salvar seus dados. Tente novamente.",
        });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="flex justify-center">
            <AvatarUpload />
        </div>
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Seu Nome</FormLabel>
              <FormControl><Input placeholder="Seu nome completo" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Celular</FormLabel>
              <FormControl><Input type="tel" placeholder="(99) 99999-9999" {...field} /></FormControl>
              <p className="text-xs text-muted-foreground">Usado para identificar seus pedidos.</p>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full font-bold" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? <LoaderCircle className="animate-spin" /> : 'Criar Conta'}
        </Button>
      </form>
    </Form>
  );
}
