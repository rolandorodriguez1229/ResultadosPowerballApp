"use client";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Share2 } from 'lucide-react';
import type { LotteryResult } from '@/lib/types';
import { Twitter, Facebook, MessageSquare } from 'lucide-react';

interface SocialShareProps {
  result: LotteryResult;
}

export function SocialShare({ result }: SocialShareProps) {
  const shareText = `¡Resultados de ${result.lotteryType}! Números: ${result.winningNumbers.numbers.join(', ')} - ${result.lotteryType === 'Powerball' ? 'PB' : 'MB'}: ${result.winningNumbers.specialBall}. Jackpot: $${(result.jackpotAnnuity / 1000000).toLocaleString()}M!`;
  const url = typeof window !== 'undefined' ? window.location.href : '';

  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(url)}`;
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(shareText)}`;
  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + ' ' + url)}`;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline"><Share2 className="mr-2 h-4 w-4" />Compartir</Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto">
        <div className="flex gap-2">
          <Button asChild variant="outline" size="icon">
            <a href={twitterUrl} target="_blank" rel="noopener noreferrer"><Twitter className="h-4 w-4" /></a>
          </Button>
          <Button asChild variant="outline" size="icon">
            <a href={facebookUrl} target="_blank" rel="noopener noreferrer"><Facebook className="h-4 w-4" /></a>
          </Button>
          <Button asChild variant="outline" size="icon">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageSquare className="h-4 w-4" /></a>
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
