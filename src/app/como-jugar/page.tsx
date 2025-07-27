
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useEffect } from 'react';

export default function HowToPlayPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/iniciar-sesion');
    }
  }, [user, loading, router]);
  
  if (loading || !user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto max-w-4xl py-12 px-4">
      <h1 className="text-4xl font-extrabold tracking-tight text-center mb-4 text-primary">
        Guía para Jugar a la Lotería
      </h1>
      <p className="text-center text-muted-foreground mb-12 text-lg">
        Todo lo que necesitas saber para jugar Powerball y Mega Millions como un experto.
      </p>

      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>¿Cómo Jugar?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-foreground/80">
            <div className="flex flex-col md:flex-row gap-6 items-center">
              <Image src="https://placehold.co/600x400.png" data-ai-hint="lottery ticket person" alt="Persona con boleto de lotería" width={200} height={133} className="rounded-lg shadow-md" />
              <div>
                <p><strong>Powerball:</strong> Elige 5 números del 1 al 69 (bolas blancas) y 1 número del 1 al 26 (la Powerball roja). Puedes seleccionar tus propios números o pedir una jugada rápida (Quick Pick) para que la terminal los elija al azar.</p>
                <p className="mt-2"><strong>Mega Millions:</strong> Elige 5 números del 1 al 70 (bolas blancas) y 1 número del 1 al 25 (la Mega Ball dorada). Al igual que en Powerball, tienes la opción de selección manual o Quick Pick.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Probabilidades de Ganar</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-foreground/80">
            <p>Ganar el premio mayor es un desafío, ¡pero hay muchos otros premios! Aquí un resumen:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li><strong>Jackpot Powerball:</strong> 1 en 292,201,338</li>
              <li><strong>Cualquier premio Powerball:</strong> 1 en 24.87</li>
              <li><strong>Jackpot Mega Millions:</strong> 1 en 302,575,350</li>
              <li><strong>Cualquier premio Mega Millions:</strong> 1 en 24</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Opciones de Pago: Anualidad vs. Efectivo</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-foreground/80">
            <p><strong>Opción de Anualidad (Annuity):</strong> Recibes un pago inicial seguido de 29 pagos anuales. Cada pago es un 5% más grande que el anterior para protegerte contra la inflación.</p>
            <p><strong>Opción en Efectivo (Lump Sum):</strong> Recibes un único pago por el monto total del pozo de premios en efectivo. Es una cantidad menor que el jackpot anunciado, pero la recibes toda de una vez.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Consejos para un Juego Responsable</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-foreground/80">
            <div className="flex flex-col md:flex-row gap-6 items-center">
              <p>Jugar a la lotería debe ser divertido. Aquí tienes algunos consejos para mantenerlo así:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Establece un presupuesto y no lo excedas.</li>
                <li>Juega por entretenimiento, no como una forma de ganar dinero.</li>
                <li>Comprende las probabilidades.</li>
                <li>Si juegas en grupo, ten un acuerdo por escrito.</li>
              </ul>
               <Image src="https://placehold.co/600x400.png" data-ai-hint="piggy bank money" alt="Ahorro de dinero" width={150} height={100} className="rounded-lg shadow-md" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

