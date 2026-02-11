import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Logo({ className }: { className?: string }) {
  const logoImage = PlaceHolderImages.find((p) => p.id === 'logo-padoca-express');

  return (
    <Link href="/" className={cn("flex items-center", className)} aria-label="Página inicial do Padoca Express">
      {logoImage ? (
        <div className="relative h-10 w-40">
            <Image 
              src={logoImage.imageUrl}
              alt={logoImage.description}
              fill
              className="object-contain"
              unoptimized
              priority
            />
        </div>
      ) : (
        <span className="text-2xl font-bold tracking-tight font-headline text-primary">
            Padoca Express
        </span>
      )}
    </Link>
  );
}
