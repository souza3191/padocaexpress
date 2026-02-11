'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc } from 'firebase/firestore';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Logo } from '@/components/logo';
import { useAuth, useFirestore, setDocumentNonBlocking } from '@/firebase';
import { useToast } from '@/hooks/use-toast';

const signUpSchema = z.object({
  bakeryName: z.string().min(2, { message: 'O nome da padaria é obrigatório.' }),
  ownerName: z.string().min(2, { message: 'Seu nome é obrigatório.' }),
  email: z.string().email({ message: 'Por favor, insira um email válido.' }),
  password: z.string().min(6, { message: 'A senha deve ter pelo menos 6 caracteres.' }),
});

export default function BakerySignUp() {
  const router = useRouter();
  const auth = useAuth();
  const firestore = useFirestore();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof signUpSchema>>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      bakeryName: 'Pão de Mel',
      ownerName: 'Felipe Souza',
      email: 'contato@paodemel.com',
      password: 'paodemel',
    },
  });

  async function onSubmit(values: z.infer<typeof signUpSchema>) {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, values.email, values.password);
      const user = userCredential.user;

      const bakeryData = {
        id: user.uid,
        ownerId: user.uid,
        name: values.bakeryName,
        contactEmail: values.email,
        customUrl: values.bakeryName.toLowerCase().replace(/\s+/g, '-'),
        phoneNumber: '',
        address: '',
        operatingHours: '06:00-20:00',
      };

      const bakeryDocRef = doc(firestore, 'bakeries', user.uid);
      
      setDocumentNonBlocking(bakeryDocRef, bakeryData, { merge: false });

      toast({
        title: "Conta criada com sucesso!",
        description: "Você será redirecionado para o seu painel.",
      });

      router.push('/dashboard');

    } catch (error: any) {
      console.error("Sign-up Error", error);
      toast({
        variant: "destructive",
        title: "Erro ao criar conta",
        description: error.code === 'auth/email-already-in-use' 
          ? 'Este email já está em uso. Tente fazer login.'
          : 'Ocorreu um erro. Por favor, tente novamente.',
      });
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-lg mx-auto shadow-2xl">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <Logo />
          </div>
          <CardTitle className="text-2xl font-bold">Crie sua conta de parceiro</CardTitle>
          <CardDescription>Preencha os dados abaixo para começar a vender online.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="bakeryName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome da Padaria</FormLabel>
                    <FormControl><Input placeholder="Padoca Express" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="ownerName"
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
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl><Input type="email" placeholder="contato@padoca.express" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Senha</FormLabel>
                    <FormControl><Input type="password" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full font-bold" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? 'Criando conta...' : 'Criar Conta'}
              </Button>
            </form>
          </Form>
          <div className="mt-4 text-center text-sm">
            Já tem uma conta?{' '}
            <Link href="/login" className="underline text-primary">
              Entrar
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

    