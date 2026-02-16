export interface IBetInput {
  odds: number[];
  statuses: BetStatus[];
  stake: number;
  system: string;
}

export type SystemBetResult = {
  combinations: {
    indices: number[];
    displayOdds: number;
    payout: number;
    isWinning: boolean;
  }[];
  totalReturn: number;
  stakePerCombo: number;
  statuses: BetStatus[];
  odds: number[];
};


export type BetStatus = 'correct' | 'incorrect' | 'void';
