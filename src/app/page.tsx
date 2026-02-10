import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChefHat, Smartphone, Store, CheckCircle } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-image');
  const customerImage = PlaceHolderImages.find((img) => img.id === 'customer-ordering');

  const features = [
    {
      icon: <Store className="h-10 w-10 text-primary" />,
      title: 'Sua Padaria, Sua Marca',
      description: 'Plataforma white-label com sua logo, cores e um link exclusivo para seus clientes.',
    },
    {
      icon: <ChefHat className="h-10 w-10 text-primary" />,
      title: 'Otimize sua Produção',
      description: 'Saiba a demanda com antecedência e reduza o desperdício, assando a quantidade certa de pão.',
    },
    {
      icon: <Smartphone className="h-10 w-10 text-primary" />,
      title: 'Fim das Filas',
      description: 'Ofereça a conveniência do agendamento e retirada, garantindo pão quentinho sem espera para seus clientes.',
    },
  ];

  const customerBenefits = [
    { text: 'Pão sempre quentinho, na hora marcada.' },
    { text: 'Sem mais filas e tempo perdido.' },
    { text: 'Pagamento rápido e seguro via PIX.' },
    { text: 'Faça seu pedido de qualquer lugar.' },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="relative w-full pt-40 md:pt-52 lg:pt-60 pb-20 md:pb-32 lg:pb-40 bg-card">
          <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6 text-center md:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-headline tracking-tight text-primary">
                Sua padaria online. Seu cliente sem fila.
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                Com o Padoca Express, sua padaria oferece a melhor experiência de compra. Agendamento fácil, retirada rápida e pão sempre quentinho.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Button asChild size="lg" className="font-bold">
                  <Link href="/cadastro-padaria">Começar Agora</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="font-bold">
                  <Link href="#features">Saiba Mais</Link>
                </Button>
              </div>
            </div>
            <div className="relative h-64 md:h-auto md:w-full aspect-video rounded-xl overflow-hidden shadow-2xl">
              {heroImage && (
                 <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    data-ai-hint={heroImage.imageHint}
                    fill
                    className="object-cover"
                    priority
                  />
              )}
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="space-y-4 text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-headline">Transforme a gestão do seu negócio</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Veja como o Padoca Express ajuda sua padaria a vender mais, reduzir custos e fidelizar clientes.
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-3">
              {features.map((feature, index) => (
                <Card key={index} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardHeader>
                    <div className="mx-auto bg-accent/20 p-4 rounded-full w-fit">
                      {feature.icon}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <h3 className="text-xl font-bold">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full py-20 md:py-32 bg-card">
          <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold font-headline">A experiência que seu cliente merece</h2>
              <p className="text-muted-foreground">
                Proporcione a conveniência que o mundo moderno exige. Comprar pão nunca foi tão fácil e prazeroso.
              </p>
              <ul className="space-y-4">
                {customerBenefits.map((benefit, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-6 w-6 text-accent" />
                    <span className="text-lg">{benefit.text}</span>
                  </li>
                ))}
              </ul>
              <Button asChild size="lg" className="font-bold">
                  <Link href="/pao-de-forno">Ver Exemplo de Loja</Link>
              </Button>
            </div>
            <div className="relative aspect-[6/7] w-full max-w-[600px] mx-auto">
              {customerImage && (
                <Image
                  src={customerImage.imageUrl}
                  alt={customerImage.description}
                  data-ai-hint={customerImage.imageHint}
                  fill
                  className="rounded-xl shadow-2xl object-cover"
                />
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
