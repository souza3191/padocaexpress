
'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Component for the FAQ Item Logic
const FaqItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-dark-800 rounded-xl border border-white/5 overflow-hidden faq-item">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none"
      >
        <span className="font-semibold text-white">{question}</span>
        <span
          className={`text-brand-gold transform transition-transform duration-300 ${
            isOpen ? 'rotate-45' : ''
          }`}
        >
          +
        </span>
      </button>
      <div
        className="max-h-0 overflow-hidden transition-all duration-300 ease-in-out bg-dark-900 faq-content"
        style={{ maxHeight: isOpen ? '100px' : '0px' }}
      >
        <p className="px-6 pb-4 text-gray-400 text-sm leading-relaxed">{answer}</p>
      </div>
    </div>
  );
};

export default function Home() {
  // Effect for reveal-on-scroll animation
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); // Only animate once
        }
      });
    }, observerOptions);

    document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
      observer.observe(el);
    });

    // Cleanup observer on component unmount
    return () => observer.disconnect();
  }, []);

  // Effect for navbar transparency on scroll
  useEffect(() => {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    const handleScroll = () => {
      if (window.scrollY > 50) {
        navbar.classList.add('shadow-lg', 'bg-dark-900/95');
        navbar.classList.remove('bg-dark-900/80');
      } else {
        navbar.classList.remove('shadow-lg', 'bg-dark-900/95');
        navbar.classList.add('bg-dark-900/80');
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Effect for FAQ
    useEffect(() => {
        const faqItems = document.querySelectorAll('.faq-item');
        
        faqItems.forEach(item => {
            const button = item.querySelector('button');
            if (!button) return;

            const content = item.querySelector('.faq-content') as HTMLElement;
            const icon = item.querySelector('.icon-plus');

            const handleClick = () => {
                const isOpen = content.style.maxHeight;

                // Close all others
                faqItems.forEach(otherItem => {
                    if (otherItem === item) return;
                    const otherContent = otherItem.querySelector('.faq-content') as HTMLElement;
                    const otherIcon = otherItem.querySelector('.icon-plus');
                    if (otherContent) otherContent.style.maxHeight = '';
                    if (otherIcon) {
                        otherIcon.style.transform = 'rotate(0deg)';
                        otherIcon.textContent = '+';
                    }
                });

                if (isOpen) {
                    content.style.maxHeight = '';
                    if (icon) {
                       icon.style.transform = 'rotate(0deg)';
                       icon.textContent = '+';
                    }
                } else {
                    content.style.maxHeight = content.scrollHeight + 'px';
                    if (icon) {
                        icon.style.transform = 'rotate(45deg)';
                        icon.textContent = '+';
                    }
                }
            };
            button.addEventListener('click', handleClick);

            return () => {
                button.removeEventListener('click', handleClick)
            }
        });
    }, []);


  const features = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
      ),
      title: 'Gestão de Pedidos Inteligente',
      description: 'Receba pedidos de WhatsApp, App próprio e balcão em um painel unificado. Nunca mais perca um pedido por confusão.',
      gridClass: 'md:col-span-2 md:row-span-2'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
      ),
      title: 'Financeiro Automatizado',
      description: 'Conciliação automática via PIX. O dinheiro cai direto na sua conta.',
      gridClass: 'md:col-span-1 md:row-span-1'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
      ),
      title: 'Analytics de Vendas',
      description: 'Saiba quais pães vendem mais em cada horário do dia.',
      gridClass: 'md:col-span-1 md:row-span-1'
    }
  ];

  const testimonials = [
    {
      quote: "Implementamos o Padoca Express há seis meses. O resultado foi extraordinário: aumentamos as vendas em 42% e reduzimos o desperdício de produção em 35%.",
      author: "João Carlos F.",
      location: "Padaria Central, SP",
      initials: "JCF"
    },
    {
      quote: "Como padaria artesanal, precisávamos de uma solução que respeitasse nossa qualidade. O sistema permitiu que planejássemos nossa produção com antecedência.",
      author: "Ana Beatriz S.",
      location: "Panif. Artesanal, BH",
      initials: "ABS"
    },
    {
      quote: "A tecnologia transformou completamente nossa relação com clientes. O agendamento trouxe organização para o caixa e nossa equipe trabalha com menos estresse.",
      author: "Roberto H. M.",
      location: "Conf. do Povo, RJ",
      initials: "RHM"
    },
     {
      quote: "Inicialmente resistimos, mas a simplicidade do sistema nos surpreendeu. Em duas semanas, 60% dos nossos clientes já haviam feito pedidos online.",
      author: "Mariana da C.",
      location: "Padaria Nova, PR",
      initials: "MCL"
    }
  ];

  const faqs = [
    { question: "Quanto tempo leva para implementar?", answer: "O processo completo pode ser concluído em menos de 24 horas. Cadastro básico em 10 minutos, personalização visual em 1 hora, e sua padaria pronta para receber pedidos no mesmo dia." },
    { question: "Como funciona o pagamento?", answer: "Integração nativa com PIX. O cliente paga no momento do pedido e você recebe diretamente na conta da padaria. Sem intermediários, sem taxas extras sobre transações." },
    { question: "Meus clientes terão dificuldade?", answer: "Absolutamente não. A interface foi projetada pensando em simplicidade máxima. Pesquisas indicam que 94% dos clientes conseguem fazer o primeiro pedido sem ajuda, incluindo clientes mais experientes." }
  ];

  return (
    <>
      {/* Background Elements */}
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-gold/10 rounded-full mix-blend-screen filter blur-[100px] animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-orange/10 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-purple-500/5 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000"></div>
      </div>

      {/* 1. Navbar */}
      <nav id="navbar" className="fixed w-full z-50 top-0 transition-all duration-300 border-b border-white/5 bg-dark-900/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative w-10 h-10 overflow-hidden rounded-lg bg-dark-700 border border-white/10 p-1.5 group-hover:border-brand-gold/50 transition-colors">
              <Image src="https://z-cdn-media.chatglm.cn/files/d84b785a-2acf-4a80-a77c-18f1f350273c.png" alt="Padoca Express" width={40} height={40} className="w-full h-full object-cover"/>
            </div>
            <span className="text-xl font-bold tracking-tight text-white group-hover:text-brand-gold transition-colors">Padoca<span className="font-light text-gray-400">Express</span></span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm text-gray-400 hover:text-white transition-colors">Recursos</Link>
            <Link href="#app-preview" className="text-sm text-gray-400 hover:text-white transition-colors">App</Link>
            <Link href="#testimonials" className="text-sm text-gray-400 hover:text-white transition-colors">Clientes</Link>
            <Link href="#faq" className="text-sm text-gray-400 hover:text-white transition-colors">Dúvidas</Link>
          </div>
          <div className="flex items-center gap-4">
             <Link href="/login" className="hidden md:block text-sm font-medium text-white hover:text-brand-gold transition-colors">Login</Link>
             <Link href="/cadastro-padaria" className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-bold text-white transition-all duration-200 bg-white/10 border border-white/10 rounded-full hover:bg-brand-gold hover:border-brand-gold hover:text-dark-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-gold focus:ring-offset-dark-900">
              Criar Conta Grátis
            </Link>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        {/* 2. Hero Section */}
        <section id="app-preview" className="relative py-20 md:py-32 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
                <div className="text-center lg:text-left z-10 reveal-on-scroll is-visible">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-gold/20 bg-brand-gold/5 mb-8">
                        <span className="flex h-2 w-2 relative">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-gold opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-gold"></span>
                        </span>
                        <span className="text-xs font-semibold text-brand-light uppercase tracking-widest">Novo: Integração com iFood</span>
                    </div>
                    <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6 text-white">
                        O cérebro digital <br />
                        da sua <span className="text-gradient-gold">Padaria</span>.
                    </h1>
                    <p className="text-lg text-gray-400 font-light mb-10 leading-relaxed max-w-lg mx-auto lg:mx-0">
                        Transforme o caos do atendimento em uma máquina de vendas organizada. Gestão de pedidos, estoque e clientes em um único aplicativo.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                        <Link href="/cadastro-padaria" className="h-14 px-8 flex items-center justify-center text-base font-bold text-dark-900 bg-gradient-to-r from-brand-gold to-brand-orange rounded-xl shadow-lg shadow-brand-orange/20 hover:shadow-brand-orange/40 hover:-translate-y-1 transition-all duration-300">
                            Começar Teste Grátis
                        </Link>
                        <button className="h-14 px-8 flex items-center justify-center text-base font-bold text-white border border-white/10 bg-dark-700/50 rounded-xl hover:bg-dark-700 hover:border-brand-gold/30 transition-all duration-300 group">
                            <svg className="w-5 h-5 mr-2 text-gray-400 group-hover:text-brand-gold transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            Ver Demo
                        </button>
                    </div>
                    <div className="mt-10 flex items-center justify-center lg:justify-start gap-4 text-sm text-gray-500">
                        <div className="flex -space-x-2">
                            <div className="w-8 h-8 rounded-full border-2 border-dark-900 bg-gray-700"></div>
                            <div className="w-8 h-8 rounded-full border-2 border-dark-900 bg-gray-600"></div>
                            <div className="w-8 h-8 rounded-full border-2 border-dark-900 bg-gray-500"></div>
                        </div>
                        <p>Junte-se a <span className="text-white font-semibold">500+ padarias</span></p>
                    </div>
                </div>

                <div className="relative h-[600px] w-full flex items-center justify-center lg:justify-end reveal-on-scroll delay-200">
                    <div className="absolute inset-0 bg-brand-gold/5 blur-[120px] rounded-full"></div>
                    <div className="relative w-[300px] h-[580px] bg-dark-900 rounded-[3rem] phone-mockup overflow-hidden animate-float border border-white/5 z-10">
                        <div className="notch"></div>
                        <div className="h-full w-full flex flex-col pt-10 px-5 bg-dark-800">
                            <div className="flex justify-between items-center mb-6">
                                <div>
                                    <div className="text-xs text-gray-500">Bom dia,</div>
                                    <div className="text-sm font-bold text-white">Padaria Central</div>
                                </div>
                                <div className="w-8 h-8 rounded-full bg-brand-gold/20 flex items-center justify-center text-brand-gold">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3 mb-6">
                                <div className="bg-dark-700 p-3 rounded-2xl border border-white/5">
                                    <div className="text-[10px] text-gray-400 uppercase">Pedidos Hoje</div>
                                    <div className="text-xl font-bold text-white mt-1">48</div>
                                    <div className="text-[10px] text-green-400 flex items-center">↑ 12%</div>
                                </div>
                                <div className="bg-dark-700 p-3 rounded-2xl border border-white/5">
                                    <div className="text-[10px] text-gray-400 uppercase">Faturamento</div>
                                    <div className="text-xl font-bold text-brand-gold mt-1">R$ 3,4k</div>
                                </div>
                            </div>
                            <div className="flex-1 overflow-hidden relative">
                                <div className="text-xs font-bold text-gray-300 mb-3 uppercase tracking-wider">Pedidos Recentes</div>
                                <div className="bg-dark-700/80 p-3 rounded-xl border border-white/5 mb-3 animate-slide-up" style={{animationDelay: '0.2s'}}>
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <div className="text-sm font-bold text-white">#1024 - João</div>
                                            <div className="text-xs text-gray-400 mt-1">2x Pão Francês, 1x Café</div>
                                        </div>
                                        <div className="px-2 py-1 rounded bg-brand-gold/10 text-[10px] text-brand-gold font-bold uppercase">Pronto</div>
                                    </div>
                                </div>
                                <div className="bg-dark-700/80 p-3 rounded-xl border border-white/5 mb-3 animate-slide-up" style={{animationDelay: '0.4s'}}>
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <div className="text-sm font-bold text-white">#1025 - Maria</div>
                                            <div className="text-xs text-gray-400 mt-1">1x Sonho, 1x Suco</div>
                                        </div>
                                        <div className="px-2 py-1 rounded bg-brand-orange/10 text-[10px] text-brand-orange font-bold uppercase">Prep.</div>
                                    </div>
                                </div>
                            </div>
                            <div className="h-14 border-t border-white/5 flex justify-around items-center px-2">
                                <div className="text-brand-gold"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg></div>
                                <div className="text-gray-600"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg></div>
                                <div className="text-gray-600"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* 4. Features Bento Grid */}
        <section id="features" className="py-24 relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Tudo o que você precisa, <span className="text-brand-gold">em um só lugar.</span></h2>
              <p className="text-gray-400 text-lg max-w-2xl">Deixe as planilhas para trás. Nosso sistema une pedidos, delivery e gestão financeira.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-auto md:h-[600px]">
              {features.map((feature, index) => (
                <div key={index} className={`${feature.gridClass} group relative rounded-3xl overflow-hidden border border-white/5 bg-dark-700 hover:border-brand-gold/30 transition-all duration-500 reveal-on-scroll`} style={{ animationDelay: `${index * 100}ms`}}>
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="h-full p-8 flex flex-col justify-between relative z-10">
                    <div className="w-14 h-14 bg-dark-800 rounded-2xl flex items-center justify-center border border-white/10 text-brand-gold group-hover:scale-110 transition-transform duration-300">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-2 group-hover:text-brand-gold transition-colors">{feature.title}</h3>
                      <p className="text-gray-400 max-w-md">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Testimonials */}
        <section id="testimonials" className="py-24 bg-dark-800/30">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl font-bold mb-2">Quem usa, <span className="text-brand-gold">recomenda.</span></h2>
                <p className="text-gray-400">Veja o que donos de padaria estão dizendo.</p>
              </div>
            </div>
            <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-10 no-scrollbar">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="min-w-[85%] md:min-w-[400px] snap-center bg-dark-700 rounded-2xl p-8 border border-white/5 hover:border-brand-gold/20 transition-colors relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-gold to-transparent"></div>
                  <div className="flex text-brand-gold mb-4">★★★★★</div>
                  <p className="text-gray-300 italic mb-6">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-4 border-t border-white/10 pt-4">
                    <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center font-bold text-white text-sm">{testimonial.initials}</div>
                    <div>
                      <div className="text-white font-bold text-sm">{testimonial.author}</div>
                      <div className="text-gray-500 text-xs">{testimonial.location}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. FAQ Section */}
        <section id="faq" className="py-24 relative max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Perguntas <span className="text-brand-gold">Frequentes</span></h2>
            <p className="text-gray-400">Tire suas dúvidas antes de começar.</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <FaqItem key={index} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </section>

        {/* 7. CTA Section */}
        <section id="cta" className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-brand-gold/5"></div>
          <div className="max-w-4xl mx-auto px-6 text-center relative z-10 reveal-on-scroll">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Pronto para modernizar <br /><span className="text-brand-gold">sua padaria?</span></h2>
            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">Junte-se às centenas de padarias que já aumentaram seus lucros e reduziram filas com o Padoca Express.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/cadastro-padaria" className="h-14 px-8 flex items-center justify-center text-base font-bold text-dark-900 bg-gradient-to-r from-brand-gold to-brand-orange rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                Começar Gratuitamente
              </Link>
              <Link href="/login" className="h-14 px-8 flex items-center justify-center text-base font-bold text-white border border-white/20 bg-dark-800/50 backdrop-blur rounded-xl hover:bg-dark-800 hover:border-brand-gold/30 transition-all duration-300">
                Falar com Consultor
              </Link>
            </div>
            <div className="mt-8 flex items-center justify-center gap-6 text-sm text-gray-500">
                <span className="flex items-center gap-1"><svg className="w-4 h-4 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> Sem compromisso</span>
                <span className="flex items-center gap-1"><svg className="w-4 h-4 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> Setup gratuito</span>
                <span className="flex items-center gap-1"><svg className="w-4 h-4 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> Suporte via WhatsApp</span>
            </div>
          </div>
        </section>
      </main>

      {/* 8. Footer */}
      <footer className="border-t border-white/5 bg-dark-900 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <Image src="https://z-cdn-media.chatglm.cn/files/d84b785a-2acf-4a80-a77c-18f1f350273c.png" alt="Padoca Express" width={32} height={32} className="h-8 w-8 rounded-md bg-white/10 p-1" />
                <span className="text-xl font-bold text-white">Padoca Express</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">Modernizando o setor de panificação, um pãozinho de cada vez.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Produto</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-brand-gold transition-colors">Recursos</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Integrações</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Preços</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Atualizações</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-brand-gold transition-colors">Sobre nós</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Carreiras</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Contato</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-brand-gold transition-colors">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Privacidade</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Segurança</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 text-xs">© 2024 Padoca Express Tecnologia Ltda. Todos os direitos reservados.</p>
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 rounded-full bg-dark-800 flex items-center justify-center text-gray-400 hover:bg-brand-gold hover:text-dark-900 transition-all">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-dark-800 flex items-center justify-center text-gray-400 hover:bg-brand-gold hover:text-dark-900 transition-all">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
