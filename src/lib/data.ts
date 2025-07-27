import type { LotteryResult } from './types';

export const powerballResults: LotteryResult[] = [
  {
    id: 'pb-1',
    lotteryType: 'Powerball',
    date: '2024-08-03',
    jackpotAnnuity: 120000000,
    jackpotCash: 58800000,
    winningNumbers: {
      numbers: [4, 15, 33, 45, 61],
      specialBall: 21,
    },
    multiplierName: 'Power Play',
    multiplierValue: 2,
    nextDrawingDate: '2024-08-05T22:59:00-04:00',
    nextJackpotAnnuity: 135000000,
    payouts: [
        { match: '5 + PB', prize: 'Grand Prize' },
        { match: '5', prize: '$1,000,000' },
        { match: '4 + PB', prize: '$50,000' },
        { match: '4', prize: '$100' },
        { match: '3 + PB', prize: '$100' },
        { match: '3', prize: '$7' },
        { match: '2 + PB', prize: '$7' },
        { match: '1 + PB', prize: '$4' },
        { match: 'PB only', prize: '$4' },
    ]
  },
  {
    id: 'pb-2',
    lotteryType: 'Powerball',
    date: '2024-08-01',
    jackpotAnnuity: 105000000,
    jackpotCash: 51200000,
    winningNumbers: {
      numbers: [10, 22, 29, 50, 68],
      specialBall: 3,
    },
    multiplierName: 'Power Play',
    multiplierValue: 3,
    nextDrawingDate: '2024-08-03T22:59:00-04:00',
    nextJackpotAnnuity: 120000000,
    payouts: [
        { match: '5 + PB', prize: 'Grand Prize' },
        { match: '5', prize: '$1,000,000' },
        { match: '4 + PB', prize: '$50,000' },
    ]
  },
];

export const megaMillionsResults: LotteryResult[] = [
  {
    id: 'mm-1',
    lotteryType: 'Mega Millions',
    date: '2024-08-02',
    jackpotAnnuity: 340000000,
    jackpotCash: 161100000,
    winningNumbers: {
      numbers: [8, 19, 42, 48, 62],
      specialBall: 11,
    },
    multiplierName: 'Megaplier',
    multiplierValue: 4,
    nextDrawingDate: '2024-08-06T23:00:00-04:00',
    nextJackpotAnnuity: 362000000,
    payouts: [
        { match: '5 + MB', prize: 'Grand Prize' },
        { match: '5', prize: '$1,000,000' },
        { match: '4 + MB', prize: '$10,000' },
        { match: '4', prize: '$500' },
        { match: '3 + MB', prize: '$200' },
        { match: '3', prize: '$10' },
        { match: '2 + MB', prize: '$10' },
        { match: '1 + MB', prize: '$4' },
        { match: 'MB only', prize: '$2' },
    ]
  },
  {
    id: 'mm-2',
    lotteryType: 'Mega Millions',
    date: '2024-07-30',
    jackpotAnnuity: 315000000,
    jackpotCash: 148900000,
    winningNumbers: {
      numbers: [3, 16, 27, 55, 69],
      specialBall: 25,
    },
    multiplierName: 'Megaplier',
    multiplierValue: 2,
    nextDrawingDate: '2024-08-02T23:00:00-04:00',
    nextJackpotAnnuity: 340000000,
    payouts: [
        { match: '5 + MB', prize: 'Grand Prize' },
        { match: '5', prize: '$1,000,000' },
        { match: '4 + MB', prize: '$10,000' },
    ]
  },
];
