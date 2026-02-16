import type { BetStatus } from '@/domain/types.ts';
import {
  BetCalculatorPanel,
  BetsCalculatorTable,
  CalculateResult,
  SystemSelectorPanel,
  useSystemBet,
} from '@/ui';

import styles from './style.module.scss';

export const BetCalculator = () => {
  const {
    system,
    setSystem,
    odds,
    setOdds,
    statuses,
    setStatuses,
    stake,
    setStake,
    result,
    handleCompute,
  } = useSystemBet();

  const updateOdd = (index: number, value: number) => {
    const copy = [...odds];
    copy[index] = value;
    setOdds(copy);
  };

  const updateStatus = (index: number, status: BetStatus) => {
    const copy = [...statuses];
    copy[index] = status;
    setStatuses(copy);
  };

  return (
    <div className={styles.betCalculator}>
      <h2 className={styles.title}>System Bets Calculator</h2>

      <div className={styles.calculatorLayout}>
        <SystemSelectorPanel system={system} setSystem={setSystem} />

        <BetCalculatorPanel
          stake={stake}
          setStake={setStake}
          odds={odds}
          statuses={statuses}
          onOddChange={updateOdd}
          onStatusChange={updateStatus}
          onCompute={handleCompute}
        />
      </div>

      {result && (
        <>
          <BetsCalculatorTable result={result} />
          <CalculateResult result={result} stake={stake} />
        </>
      )}
    </div>
  );
};
