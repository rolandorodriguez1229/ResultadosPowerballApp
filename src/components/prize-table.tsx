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

const powerballPayouts: Payout[] = [
    { match: '5 + PB', prize: 'Jackpot' },
    { match: '5', prize: '$1,000,000' },
    { match: '4 + PB', prize: '$50,000' },
    { match: '4', prize: '$100' },
    { match: '3 + PB', prize: '$100' },
    { match: '3', prize: '$7' },
    { match: '2 + PB', prize: '$7' },
    { match: '1 + PB', prize: '$4' },
    { match: '0 + PB', prize: '$4' },
];

const megaMillionsPayouts: Payout[] = [
    { match: '5 + MB', prize: 'Jackpot' },
    { match: '5', prize: '$1,000,000' },
    { match: '4 + MB', prize: '$10,000' },
    { match: '4', prize: '$500' },
    { match: '3 + MB', prize: '$200' },
    { match: '3', prize: '$10' },
    { match: '2 + MB', prize: '$10' },
    { match: '1 + MB', prize: '$4' },
    { match: '0 + MB', prize: '$2' },
];

interface PrizeTableProps {
  lotteryType: LotteryType;
}

export function PrizeTable({ lotteryType }: PrizeTableProps) {
  const payouts = lotteryType === 'Powerball' ? powerballPayouts : megaMillionsPayouts;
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
