import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

function QrCodePlaceholder({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Placeholder QR Code for registration"
    >
      <path
        fill="currentColor"
        d="M0 0h35v35H0z m10 10h15v15H10z M65 0h35v35H65z m10 10h15v15H75z M0 65h35v35H0z m10 10h15v15H10z M45 45h10v10H45z m10 10h10v10H55z M45 65h10v10H45z M65 45h10v10H65z m10 0h10v10H75z m10 10h10v10H85z M65 65h10v10H65z m20 20h10v10H85z m-20 0h10v10H65z"
      />
    </svg>
  );
}

export default function OrderConfirmationPage({ params }: { params: { bakerySlug: string, orderId: string } }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 bg-muted/40">
      <Card className="w-full max-w-md text-center shadow-xl">
        <CardHeader>
          <div className="mx-auto w-fit rounded-full bg-green-100 p-3">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>
          <CardTitle className="text-2xl font-bold mt-4">Pedido Confirmado!</CardTitle>
          <CardDescription>Seu pedido quentinho está garantido.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2 rounded-lg border border-dashed border-border p-4">
            <p className="text-sm text-muted-foreground">Seu código de retirada é:</p>
            <p className="text-4xl font-bold tracking-widest text-primary">{params.orderId.toUpperCase()}</p>
          </div>
          
          <p className="text-sm text-muted-foreground">
            Apresente este código no balcão da padaria para retirar seu pedido no horário agendado.
          </p>
          <Button asChild className="w-full font-bold">
            <Link href={`/${params.bakerySlug}`}>Voltar para a padaria</Link>
          </Button>
        </CardContent>
      </Card>
      
      <Card className="w-full max-w-md text-center mt-8 shadow-xl">
          <CardHeader>
            <CardTitle>Peça mais rápido da próxima vez!</CardTitle>
            <CardDescription>Crie uma conta para salvar seus dados. Aponte a câmera para o QR Code ou clique no botão.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center space-y-4">
             <Link href={`/${params.bakerySlug}/cadastro`} aria-label="Criar conta">
                 <QrCodePlaceholder className="h-40 w-40 text-foreground" />
             </Link>
             <Button asChild className="w-full font-bold">
                <Link href={`/${params.bakerySlug}/cadastro`}>
                    Criar conta grátis
                </Link>
            </Button>
          </CardContent>
      </Card>
    </div>
  );
}