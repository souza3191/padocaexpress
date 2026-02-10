import { ChefHat } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2", className)} aria-label="Página inicial do Padoca Express">
      <ChefHat className="h-7 w-7 text-primary" />
      <span className="text-2xl font-bold tracking-tight font-headline text-primary">
        Padoca Express
      </span>
    </Link>
  );
}
