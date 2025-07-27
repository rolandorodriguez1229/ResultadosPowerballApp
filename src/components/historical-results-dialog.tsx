"use client";

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import { History } from 'lucide-react';
import type { LotteryResult } from '@/lib/types';
import { NumberBall } from './number-ball';

interface HistoricalResultsDialogProps {
  results: LotteryResult[];
}

export function HistoricalResultsDialog({ results }: HistoricalResultsDialogProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline"><History className="mr-2 h-4 w-4" />Historial</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>Historial de Sorteos de {results[0].lotteryType}</DialogTitle>
          <DialogDescription>
            Resultados de sorteos anteriores.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-96">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Fecha</TableHead>
                <TableHead>Números Ganadores</TableHead>
                <TableHead className="text-right">Jackpot</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {results.map((result) => (
                <TableRow key={result.id}>
                  <TableCell>
                    {new Date(result.date + 'T00:00:00').toLocaleDateString('es-ES', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 flex-wrap">
                      {result.winningNumbers.numbers.map((n) => (
                        <span key={n} className="flex items-center justify-center w-6 h-6 rounded-full bg-white text-primary border text-xs font-bold">{n}</span>
                      ))}
                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-yellow-500 text-primary border text-xs font-bold">{result.winningNumbers.specialBall}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-semibold">${(result.jackpotAnnuity / 1_000_000).toLocaleString()}M</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
