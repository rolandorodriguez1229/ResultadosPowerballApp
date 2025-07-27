import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { NumberBall } from '@/components/number-ball';
import { Countdown } from '@/components/countdown';
import { AiNumberGenerator } from '@/components/ai-number-generator';
import { TicketChecker } from '@/components/ticket-checker';
import { FavoriteNumbers } from '@/components/favorite-numbers';
import { SocialShare } from '@/components/social-share';
import { HistoricalResultsDialog } from '@/components/historical-results-dialog';
import type { LotteryResult } from '@/lib/types';
import { Calendar, Sparkles, Star, Ticket, History } from 'lucide-react';
import { PrizeTable } from './prize-table';
import { Separator } from './ui/separator';

interface LotteryCardProps {
  lotteryData: LotteryResult;
  historicalData: LotteryResult[];
  logoUrl: string;
  'data-ai-hint': string;
}

export function LotteryCard({ lotteryData, historicalData, logoUrl, 'data-ai-hint': dataAiHint }: LotteryCardProps) {
  const { 
    jackpotAnnuity, 
    jackpotCash, 
    date, 
    winningNumbers, 
    multiplierName, 
    multiplierValue,
    lotteryType,
    payouts,
  } = lotteryData;

  const formattedDate = new Date(date + 'T00:00:00').toLocaleDateString('es-ES', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  
  const formatJackpot = (amount: number) => {
    if (!amount || amount === 0) return `${amount}M`;
    // Format to show decimals only if they are not .00
    return amount.toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 1});
  }

  return (
    <Card className="w-full shadow-lg border-2">
      <CardHeader className="text-center bg-muted/30 rounded-t-lg p-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className='text-left'>
                <h2 className="text-2xl font-bold text-primary">Jackpot Estimado</h2>
                <p className="text-5xl font-extrabold text-accent-foreground tracking-tight">${formatJackpot(jackpotAnnuity)}M</p>
                <p className="text-muted-foreground font-medium">Valor en Efectivo: ${formatJackpot(jackpotCash)}M</p>
            </div>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <div className="text-center mb-6">
          <h3 className="text-lg font-semibold text-muted-foreground">Resultados del Sorteo - <span className="capitalize">{formattedDate}</span></h3>
        </div>
        <div className="flex justify-center items-center flex-wrap gap-2 md:gap-4 mb-6">
          {winningNumbers.numbers.map((num) => (
            <NumberBall key={num} number={num} type="regular" />
          ))}
          <NumberBall number={winningNumbers.specialBall} type={lotteryType} />
          {multiplierValue && multiplierName && (
             <NumberBall number={`${multiplierValue}x`} type="multiplier" label={multiplierName} />
          )}
        </div>
        {payouts && payouts.length > 0 && (
          <>
            <Separator className="my-6" />
            <PrizeTable payouts={payouts} lotteryType={lotteryType} />
          </>
        )}
      </CardContent>
       <CardFooter className="flex flex-col sm:flex-row flex-wrap justify-center gap-2 p-4 bg-muted/30 rounded-b-lg">
          <AiNumberGenerator lotteryType={lotteryType} />
          <TicketChecker latestResult={lotteryData} />
          <FavoriteNumbers lotteryType={lotteryType}/>
          <HistoricalResultsDialog results={historicalData} />
          <SocialShare result={lotteryData} />
      </CardFooter>
    </Card>
  );
}
