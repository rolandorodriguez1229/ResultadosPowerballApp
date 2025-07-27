"use client";

import { useState, useMemo } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import type { LotteryResult } from '@/lib/types';
import { Ticket } from 'lucide-react';

interface TicketCheckerProps {
  latestResult: LotteryResult;
}

export function TicketChecker({ latestResult }: TicketCheckerProps) {
  const [open, setOpen] = useState(false);
  const [numbers, setNumbers] = useState<(string | number)[]>(Array(5).fill(''));
  const [specialBall, setSpecialBall] = useState<string | number>('');
  const [checkResult, setCheckResult] = useState<string | null>(null);
  const { toast } = useToast();
  
  const { winningNumbers, lotteryType } = latestResult;

  const handleNumberChange = (index: number, value: string) => {
    const newNumbers = [...numbers];
    newNumbers[index] = value;
    setNumbers(newNumbers);
  };

  const handleCheck = () => {
    const userNumbers = numbers.map(n => parseInt(n as string, 10)).filter(n => !isNaN(n));
    const userSpecialBall = parseInt(specialBall as string, 10);

    if (userNumbers.length < 5 || isNaN(userSpecialBall)) {
      toast({
        variant: 'destructive',
        title: 'Entrada inválida',
        description: 'Por favor, ingresa 5 números y el número especial.',
      });
      return;
    }

    const matchedNumbers = userNumbers.filter(n => winningNumbers.numbers.includes(n));
    const specialBallMatch = userSpecialBall === winningNumbers.specialBall;

    let resultMessage = `Has acertado ${matchedNumbers.length} números.`;
    if (specialBallMatch) {
      resultMessage += ` ¡y el ${lotteryType}!`;
    }

    setCheckResult(resultMessage);
  };

  const specialBallLabel = lotteryType === 'Powerball' ? 'Powerball' : 'Mega Ball';

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline"><Ticket className="mr-2 h-4 w-4" />Verificar Boleto</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Verificador de Boletos</DialogTitle>
          <DialogDescription>
            Ingresa tus números para compararlos con el último sorteo de {lotteryType}.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-5 gap-2">
            {numbers.map((num, i) => (
              <Input
                key={i}
                type="number"
                value={num}
                onChange={(e) => handleNumberChange(i, e.target.value)}
                className="text-center"
                placeholder="N"
              />
            ))}
          </div>
          <div>
            <Label htmlFor="special-ball">{specialBallLabel}</Label>
            <Input
              id="special-ball"
              type="number"
              value={specialBall}
              onChange={(e) => setSpecialBall(e.target.value)}
              className="text-center w-20"
            />
          </div>
          <Button onClick={handleCheck}>Verificar mis números</Button>
        </div>
        {checkResult && (
          <div className="mt-4 p-4 bg-accent/20 rounded-lg text-center">
            <p className="font-bold text-lg text-accent-foreground">{checkResult}</p>
          </div>
        )}
        <DialogFooter>
           <Button variant="secondary" onClick={() => { setOpen(false); setCheckResult(null); }}>Cerrar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
