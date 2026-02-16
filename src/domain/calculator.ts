import { generateCombinations } from '@/domain/combinatorics.ts';
import type { IBetInput } from '@/domain/types.ts';

export function calculateSystemBet(input: IBetInput) {
  const { odds, statuses, stake, system } = input;
  const [pickSize] = system.split('/').map(Number);

  const indices = odds?.map((_, i) => i);
  const combos = generateCombinations(indices, pickSize);

  const stakePerCombo = stake / combos.length;

  let totalReturn = 0;

  const detailed = combos.map((combo) => {
    let displayOdds = 1;
    let settleOdds = 1;
    let isWinning = true;

    for (const i of combo) {
      const status = statuses[i];

      if (status === 'incorrect') {
        isWinning = false;
        displayOdds = 0;
        settleOdds = 0;
        break;
      }

      if (status === 'void') {
        continue;
      }

      displayOdds *= odds[i];
      settleOdds *= odds[i];
    }

    const payout = isWinning ? settleOdds * stakePerCombo : 0;

    totalReturn += payout;

    return {
      indices: combo,
      displayOdds,
      payout,
      isWinning,
    };
  });

  return {
    combinations: detailed,
    totalReturn,
    stakePerCombo,
  };
}
