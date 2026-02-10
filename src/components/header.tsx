'use client';

import Link from 'next/link';
import { Button } from './ui/button';
import { Logo } from './logo';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export function Header() {
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ease-in-out',
        hasScrolled
          ? 'border-b border-border bg-background/80 backdrop-blur-lg'
          : 'border-b border-transparent'
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Logo />
        <nav className="hidden items-center gap-6 md:flex">
          <Link
            href="/#features"
            className="text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
          >
            Para Padarias
          </Link>
          <Link
            href="/pao-de-forno"
            className="text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
          >
            Loja Exemplo
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" asChild>
            <Link href="/login">Entrar</Link>
          </Button>
          <Button asChild>
            <Link href="/cadastro-padaria">Começar Agora</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
