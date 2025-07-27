import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import type { Payout, LotteryType } from '@/lib/types';
import { Award } from 'lucide-react';

interface PrizeTableProps {
  payouts: Payout[];
  lotteryType: LotteryType;
}

export function PrizeTable({ payouts, lotteryType }: PrizeTableProps) {
  const specialBallName = lotteryType === 'Powerball' ? 'PB' : 'MB';

  return (
    <div>
        <h3 className="text-lg font-semibold text-center mb-4 flex items-center justify-center gap-2">
            <Award className="text-accent" />
            Tabla de Premios
        </h3>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Aciertos</TableHead>
            <TableHead className="text-right">Premio</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {payouts.map((payout, index) => (
            <TableRow key={index}>
              <TableCell className="font-medium">{payout.match.replace('PB', specialBallName).replace('MB', specialBallName)}</TableCell>
              <TableCell className="text-right">{payout.prize}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
