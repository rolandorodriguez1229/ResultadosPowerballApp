
"use client";

import Link from 'next/link';
import { Ticket, LogOut, User, Shield } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { useRouter } from 'next/navigation';


export function Header() {
    const { user, userProfile } = useAuth();
    const router = useRouter();

    const handleSignOut = async () => {
        await signOut(auth);
        router.push('/');
    };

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
                    {userProfile?.role === 'admin' && (
                         <Link href="/admin" className="text-foreground/60 transition-colors hover:text-foreground/80 flex items-center">
                           <Shield className="mr-1 h-4 w-4" /> Admin
                        </Link>
                    )}
                </nav>
                <div className="flex items-center gap-4">
                    {user ? (
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                                    <Avatar className="h-8 w-8">
                                         <AvatarImage src={user.photoURL || undefined} alt={user.email || 'User'} />
                                        <AvatarFallback>{user.email ? user.email[0].toUpperCase() : 'U'}</AvatarFallback>
                                    </Avatar>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-56" align="end" forceMount>
                                <DropdownMenuLabel className="font-normal">
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium leading-none">Mi Cuenta</p>
                                        <p className="text-xs leading-none text-muted-foreground">
                                            {user.email}
                                        </p>
                                    </div>
                                </DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={handleSignOut}>
                                    <LogOut className="mr-2 h-4 w-4" />
                                    <span>Cerrar Sesión</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    ) : (
                        <>
                            <Button asChild variant="ghost" size="sm">
                                <Link href="/iniciar-sesion">Iniciar Sesión</Link>
                            </Button>
                            <Button asChild size="sm">
                                <Link href="/registrarse">Registrarse</Link>
                            </Button>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
}
