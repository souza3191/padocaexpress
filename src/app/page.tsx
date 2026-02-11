import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChefHat, Smartphone, Store, CheckCircle, Star, Users, TrendingUp, Clock, Heart, Shield } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-image');
  const customerImage = PlaceHolderImages.find((img) => img.id === 'customer-ordering');
  const paoFrancesImage = PlaceHolderImages.find((img) => img.id === 'pao-frances');
  const croissantImage = PlaceHolderImages.find((img) => img.id === 'croissant');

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

  const stats = [
    { value: '200+', label: 'Padarias Atendidas' },
    { value: '50k+', label: 'Pedidos Processados' },
    { value: '98%', label: 'Satisfação Cliente' },
    { value: '24/7', label: 'Suporte Técnico' },
  ];

  const testimonials = [
    {
      name: 'Carlos Silva',
      role: 'Dono da Padaria Central',
      content: 'Desde que usamos o Padoca Express, nossas vendas aumentaram 40% e reduzimos o desperdício em 30%. Recomendo!',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMG1hbnxlbnwwfHx8fDE3NzE0MTg2NjB8MA&ixlib=rb-4.1.0&q=80&w=100',
    },
    {
      name: 'Maria Oliveira',
      role: 'Gerente da Padaria São João',
      content: 'A plataforma é simples e intuitiva. Meus clientes adoram poder agendar seus pedidos com antecedência.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHdvbWFufGVufDB8fHx8fDE3NzE0MTg2MjJ8MA&ixlib=rb-4.1.0&q=80&w=100',
    },
    {
      name: 'Roberto Santos',
      role: 'Proprietário da Confeitaria Mineira',
      content: 'O sistema ajudou a organizar nossa produção e melhorar o fluxo de caixa. Valeu cada centavo investido!',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxwb3J0cmFpdCUyMG1hbnxlbnwwfHx8fDE3NzE0MTg2NjB8MA&ixlib=rb-4.1.0&q=80&w=100',
    },
  ];

  const faqs = [
    {
      question: 'Como funciona o agendamento?',
      answer: 'Seus clientes acessam o link personalizado da sua padaria, escolhem os produtos e horário de retirada. Você recebe o pedido com antecedência para se preparar.'
    },
    {
      question: 'É difícil para meus clientes usar?',
      answer: 'Não! A interface é extremamente simples e intuitiva. Mesmo clientes mais velhos conseguem fazer pedidos facilmente.'
    },
    {
      question: 'Quanto tempo leva para configurar?',
      answer: 'Menos de 10 minutos! Basta cadastrar sua padaria, adicionar seus produtos e começar a receber pedidos.'
    },
    {
      question: 'Posso personalizar com minha marca?',
      answer: 'Sim! A plataforma permite adicionar sua logo, cores e identidade visual para criar uma experiência única para seus clientes.'
    }
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full pt-32 md:pt-40 lg:pt-48 pb-20 md:pb-32 lg:pb-40 bg-gradient-to-br from-background to-card">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-1/2 -right-1/4 w-[800px] h-[800px] rounded-full bg-primary/5 blur-3xl"></div>
            <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] rounded-full bg-accent/5 blur-3xl"></div>
          </div>
          
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 text-center md:text-left">
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                  <Star className="h-4 w-4 fill-current" />
                  <span>Novo sistema de pedidos</span>
                </div>
                
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-headline tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                  Sua padaria online. Seu cliente sem fila.
                </h1>
                
                <p className="text-lg md:text-xl text-muted-foreground max-w-lg mx-auto md:mx-0">
                  Com o Padoca Express, sua padaria oferece a melhor experiência de compra. Agendamento fácil, retirada rápida e pão sempre quentinho.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                  <Button asChild size="lg" className="font-bold px-8 py-6 text-base bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl">
                    <Link href="/cadastro-padaria">Começar Agora</Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="font-bold px-8 py-6 text-base border-2">
                    <Link href="#features">Saiba Mais</Link>
                  </Button>
                </div>
                
                <div className="flex flex-wrap gap-6 justify-center md:justify-start pt-4">
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center md:text-left">
                      <div className="text-2xl md:text-3xl font-bold text-primary">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <div className="relative h-80 md:h-96 rounded-2xl overflow-hidden shadow-2xl border-8 border-background">
                  {heroImage && (
                     <Image
                        src={heroImage.imageUrl}
                        alt={heroImage.description}
                        data-ai-hint={heroImage.imageHint}
                        fill
                        className="object-cover"
                        priority
                        unoptimized
                      />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
                
                <div className="absolute -bottom-6 -left-6 bg-white dark:bg-card p-4 rounded-xl shadow-lg border">
                  <div className="flex items-center gap-3">
                    <div className="bg-green-100 dark:bg-green-900/30 p-2 rounded-lg">
                      <Clock className="h-6 w-6 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <div className="font-semibold">Tempo médio</div>
                      <div className="text-sm text-muted-foreground">1 min para pedido</div>
                    </div>
                  </div>
                </div>
                
                <div className="absolute -top-6 -right-6 bg-white dark:bg-card p-4 rounded-xl shadow-lg border">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg">
                      <Heart className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <div className="font-semibold">Satisfação</div>
                      <div className="text-sm text-muted-foreground">98% dos clientes</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="space-y-4 text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold font-headline">Transforme a gestão do seu negócio</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Veja como o Padoca Express ajuda sua padaria a vender mais, reduzir custos e fidelizar clientes.
              </p>
            </div>
            
            <div className="grid gap-8 sm:grid-cols-1 lg:grid-cols-3">
              {features.map((feature, index) => (
                <Card key={index} className="group relative overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <CardHeader className="relative z-10">
                    <div className="mx-auto bg-accent/20 p-4 rounded-full w-fit transition-transform duration-300 group-hover:scale-110">
                      {feature.icon}
                    </div>
                  </CardHeader>
                  <CardContent className="relative z-10 space-y-4 text-center">
                    <h3 className="text-xl font-bold">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                    <Button variant="link" className="p-0 h-auto text-primary font-medium">
                      Saiba mais →
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="w-full py-20 md:py-32 bg-gradient-to-br from-card to-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold font-headline">A experiência que seu cliente merece</h2>
                <p className="text-lg text-muted-foreground">
                  Proporcione a conveniência que o mundo moderno exige. Comprar pão nunca foi tão fácil e prazeroso.
                </p>
                <ul className="space-y-4">
                  {customerBenefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="mt-1 flex-shrink-0">
                        <CheckCircle className="h-6 w-6 text-accent" />
                      </div>
                      <span className="text-lg">{benefit.text}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild size="lg" className="font-bold mt-4">
                    <Link href="/pao-de-forno">Ver Exemplo de Loja</Link>
                </Button>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="relative h-80 rounded-2xl overflow-hidden shadow-xl border-4 border-background">
                  {paoFrancesImage && (
                    <Image
                      src={paoFrancesImage.imageUrl}
                      alt="Pães franceses frescos"
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="font-bold">Pães Frescos</div>
                    <div className="text-sm opacity-80">Todas as manhãs</div>
                  </div>
                </div>
                
                <div className="relative h-80 rounded-2xl overflow-hidden shadow-xl border-4 border-background mt-12">
                  {croissantImage && (
                    <Image
                      src={croissantImage.imageUrl}
                      alt="Croissants deliciosos"
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="font-bold">Croissants</div>
                    <div className="text-sm opacity-80">Amanteigados</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="w-full py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">O que dizem nossos clientes</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Padarias de todo o país já estão transformando suas operações com o Padoca Express
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="p-6 border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="flex items-center gap-4 mb-4">
                    <Image 
                      src={testimonial.avatar} 
                      alt={testimonial.name} 
                      width={50} 
                      height={50} 
                      className="rounded-full object-cover"
                      unoptimized
                    />
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic">"{testimonial.content}"</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-20 md:py-32 bg-gradient-to-r from-primary to-accent">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary-foreground mb-4">
              Pronto para transformar sua padaria?
            </h2>
            <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto mb-8">
              Junte-se a centenas de padarias que já estão otimizando sua produção e aumentando suas vendas
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-background text-primary hover:bg-background/90 font-bold px-8 py-6 text-base">
                <Link href="/cadastro-padaria">Comece Gratuitamente</Link>
              </Button>
              <Button asChild size="lg" variant="secondary" className="bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 font-bold px-8 py-6 text-base">
                <Link href="/#features">Ver Demonstração</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="w-full py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Perguntas Frequentes</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Tudo que você precisa saber sobre o Padoca Express
              </p>
            </div>
            
            <div className="max-w-3xl mx-auto space-y-6">
              {faqs.map((faq, index) => (
                <Card key={index}>
                  <CardHeader className="p-6">
                    <h3 className="text-lg font-semibold">{faq.question}</h3>
                  </CardHeader>
                  <CardContent className="px-6 pb-6">
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
