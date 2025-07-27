export type LotteryType = 'Powerball' | 'Mega Millions';

export type WinningNumbers = {
  numbers: number[];
  specialBall: number;
};

export type Payout = {
  match: string;
  prize: string;
};

export type LotteryResult = {
  id: string;
  lotteryType: LotteryType;
  date: string;
  jackpotAnnuity: number;
  jackpotCash: number;
  winningNumbers: WinningNumbers;
  multiplierName?: 'Power Play' | 'Megaplier';
  multiplierValue?: number;
  nextDrawingDate: string;
  nextJackpotAnnuity: number;
  payouts: Payout[];
};

export type FavoriteNumberSet = {
  id: string;
  name: string;
  numbers: number[];
  specialBall: number;
};

export type UserRole = 'admin' | 'user';

export interface UserProfile {
  uid: string;
  email: string;
  role: UserRole;
  displayName?: string;
  photoURL?: string;
}
