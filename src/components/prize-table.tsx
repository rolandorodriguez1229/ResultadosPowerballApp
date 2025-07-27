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
    { match: '5 + PB', prize: 'Jackpot', prizeValue: 0 },
    { match: '5', prize: '$1,000,000', prizeValue: 1000000 },
    { match: '4 + PB', prize: '$50,000', prizeValue: 50000 },
    { match: '4', prize: '$100', prizeValue: 100 },
    { match: '3 + PB', prize: '$100', prizeValue: 100 },
    { match: '3', prize: '$7', prizeValue: 7 },
    { match: '2 + PB', prize: '$7', prizeValue: 7 },
    { match: '1 + PB', prize: '$4', prizeValue: 4 },
    { match: '0 + PB', prize: '$4', prizeValue: 4 },
];

const megaMillionsPayouts: Payout[] = [
    { match: '5 + MB', prize: 'Jackpot', prizeValue: 0 },
    { match: '5', prize: '$1,000,000', prizeValue: 1000000 },
    { match: '4 + MB', prize: '$10,000', prizeValue: 10000 },
    { match: '4', prize: '$500', prizeValue: 500 },
    { match: '3 + MB', prize: '$200', prizeValue: 200 },
    { match: '3', prize: '$10', prizeValue: 10 },
    { match: '2 + MB', prize: '$10', prizeValue: 10 },
    { match: '1 + MB', prize: '$4', prizeValue: 4 },
    { match: '0 + MB', prize: '$2', prizeValue: 2 },
];

interface PrizeTableProps {
  lotteryType: LotteryType;
  multiplier?: number;
}

export function PrizeTable({ lotteryType, multiplier }: PrizeTableProps) {
  const payouts = lotteryType === 'Powerball' ? powerballPayouts : megaMillionsPayouts;
  const specialBallName = lotteryType === 'Powerball' ? 'PB' : 'MB';
  const multiplierName = lotteryType === 'Powerball' ? 'Power Play' : 'Megaplier';

  const formatPrize = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  }

  const getMultiplierPrize = (payout: Payout) => {
      if (payout.prize === 'Jackpot') return 'Jackpot';
      if (!multiplier) return '-';
      
      // Powerball specific rule: 5 matching numbers prize is always $2,000,000 with Power Play
      if (lotteryType === 'Powerball' && payout.match === '5') {
          return formatPrize(2000000);
      }

      return formatPrize(payout.prizeValue * multiplier);
  }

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
            {multiplier && (
                <TableHead className="text-right">Premio con {multiplierName}</TableHead>
            )}
          </TableRow>
        </TableHeader>
        <TableBody>
          {payouts.map((payout, index) => (
            <TableRow key={index}>
              <TableCell className="font-medium">{payout.match.replace('PB', specialBallName).replace('MB', specialBallName)}</TableCell>
              <TableCell className="text-right">{payout.prize}</TableCell>
               {multiplier && (
                <TableCell className="text-right">{getMultiplierPrize(payout)}</TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
