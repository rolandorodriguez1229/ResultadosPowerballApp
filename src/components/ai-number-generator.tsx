"use client";

import { useState } from 'react';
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
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { generateLuckyNumbers, type GenerateLuckyNumbersInput } from '@/ai/flows/ai-powered-number-generator';
import type { LotteryType } from '@/lib/types';
import { Sparkles } from 'lucide-react';
import { NumberBall } from './number-ball';

export function AiNumberGenerator({ lotteryType }: { lotteryType: LotteryType }) {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [generatedSets, setGeneratedSets] = useState<number[][]>([]);
  const [numSets, setNumSets] = useState(1);
  const { toast } = useToast();

  const handleGenerate = async () => {
    setIsLoading(true);
    setGeneratedSets([]);
    try {
      const input: GenerateLuckyNumbersInput = {
        lotteryType: lotteryType,
        numberOfSets: numSets,
      };
      const result = await generateLuckyNumbers(input);
      if (result && result.luckyNumbers) {
         setGeneratedSets(result.luckyNumbers[0]);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'No se pudieron generar los números. Inténtalo de nuevo.',
        });
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error de IA',
        description: 'Ocurrió un error al contactar al generador de números.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline"><Sparkles className="mr-2 h-4 w-4" />Generar Números</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Generador de Números con IA</DialogTitle>
          <DialogDescription>
            Usa nuestra IA para generar tus números de la suerte para {lotteryType}.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="num-sets" className="text-right">
              Cantidad
            </Label>
            <Input
              id="num-sets"
              type="number"
              min="1"
              max="5"
              value={numSets}
              onChange={(e) => setNumSets(Math.max(1, Math.min(5, parseInt(e.target.value, 10) || 1)))}
              className="col-span-3"
            />
          </div>
          <Button onClick={handleGenerate} disabled={isLoading}>
            {isLoading ? 'Generando...' : 'Generar mis números'}
          </Button>
        </div>
        {generatedSets.length > 0 && (
          <div>
            <h4 className="font-semibold mb-2">Tus números de la suerte:</h4>
            <div className="space-y-4">
                {generatedSets.map((set, index) => (
                    <div key={index} className="flex flex-wrap gap-2 items-center p-2 bg-muted rounded-md">
                        {set.slice(0, 5).map((num) => (
                            <NumberBall key={num} number={num} type="regular" />
                        ))}
                        <NumberBall number={set[5]} type={lotteryType} />
                    </div>
                ))}
            </div>
          </div>
        )}
        <DialogFooter>
          <Button variant="secondary" onClick={() => setOpen(false)}>Cerrar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
