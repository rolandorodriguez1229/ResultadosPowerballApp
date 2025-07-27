"use client";

import { useState } from 'react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useLocalStorage } from '@/hooks/use-local-storage';
import type { FavoriteNumberSet, LotteryType } from '@/lib/types';
import { Star, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface FavoriteNumbersProps {
  lotteryType: LotteryType;
}

export function FavoriteNumbers({ lotteryType }: FavoriteNumbersProps) {
  const [favorites, setFavorites] = useLocalStorage<FavoriteNumberSet[]>(`${lotteryType}-favorites`, []);
  const [name, setName] = useState('');
  const [numbers, setNumbers] = useState<(string | number)[]>(Array(5).fill(''));
  const [specialBall, setSpecialBall] = useState<string | number>('');
  const { toast } = useToast();
  
  const handleNumberChange = (index: number, value: string) => {
    const newNumbers = [...numbers];
    newNumbers[index] = value;
    setNumbers(newNumbers);
  };
  
  const addFavorite = () => {
    const parsedNumbers = numbers.map(n => parseInt(n as string, 10));
    const parsedSpecial = parseInt(specialBall as string, 10);
    if (name && parsedNumbers.every(n => !isNaN(n)) && !isNaN(parsedSpecial)) {
      const newFavorite: FavoriteNumberSet = {
        id: Date.now().toString(),
        name,
        numbers: parsedNumbers,
        specialBall: parsedSpecial,
      };
      setFavorites([...favorites, newFavorite]);
      setName('');
      setNumbers(Array(5).fill(''));
      setSpecialBall('');
      toast({ title: 'Éxito', description: 'Número favorito guardado.' });
    } else {
       toast({ variant: 'destructive', title: 'Error', description: 'Por favor, completa todos los campos.' });
    }
  };
  
  const removeFavorite = (id: string) => {
    setFavorites(favorites.filter(fav => fav.id !== id));
  };
  
  const specialBallLabel = lotteryType === 'Powerball' ? 'PB' : 'MB';

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline"><Star className="mr-2 h-4 w-4" />Favoritos</Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Números Favoritos</h4>
            <p className="text-sm text-muted-foreground">
              Guarda y gestiona tus números frecuentes.
            </p>
          </div>
          <div className="grid gap-2">
            {favorites.length > 0 ? (
              favorites.map(fav => (
                <div key={fav.id} className="flex items-center justify-between p-2 bg-muted/50 rounded-md">
                   <div>
                    <p className="font-semibold">{fav.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {fav.numbers.join(', ')} - <span className="font-bold">{fav.specialBall}</span>
                    </p>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => removeFavorite(fav.id)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground text-center">No tienes números guardados.</p>
            )}
          </div>
           <div className="grid gap-4 border-t pt-4">
            <h4 className="font-medium">Añadir Nuevo Favorito</h4>
            <Input placeholder="Nombre (ej. Mi Suerte)" value={name} onChange={e => setName(e.target.value)} />
            <div className="grid grid-cols-5 gap-2">
              {numbers.map((n, i) => <Input key={i} type="number" placeholder="N" value={n} onChange={e => handleNumberChange(i, e.target.value)} />)}
            </div>
            <Input placeholder={specialBallLabel} type="number" value={specialBall} onChange={e => setSpecialBall(e.target.value)} />
            <Button onClick={addFavorite}>Guardar</Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
