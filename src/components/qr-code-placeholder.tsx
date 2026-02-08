import { cn } from '@/lib/utils';

export function QrCodePlaceholder({ className }: { className?: string }) {
  return (
    <svg
      className={cn("text-foreground", className)}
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
