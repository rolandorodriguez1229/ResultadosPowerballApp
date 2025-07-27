import Link from 'next/link';
import { Ticket } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Ticket className="h-6 w-6 text-primary" />
            <span className="font-bold sm:inline-block">LottoVision Hispana</span>
          </Link>
        </div>
        <nav className="flex flex-1 items-center space-x-6 text-sm font-medium">
            <Link href="/como-jugar" className="text-foreground/60 transition-colors hover:text-foreground/80">
                ¿Cómo Jugar?
            </Link>
        </nav>
      </div>
    </header>
  );
}
