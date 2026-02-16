import type { BetStatus } from '@/domain/types.ts';
import { Container, InputField, OddsRow, SlideButton } from '@/ui';

import styles from './style.module.scss';

type BetInputsPanelProps = {
  stake: number;
  setStake: (value: number) => void;
  odds: number[];
  statuses: BetStatus[];
  onOddChange: (index: number, value: number) => void;
  onStatusChange: (index: number, status: BetStatus) => void;
  onCompute: () => void;
};

export const BetCalculatorPanel = ({
  stake,
  setStake,
  odds,
  statuses,
  onOddChange,
  onStatusChange,
  onCompute,
}: BetInputsPanelProps) => {
  return (
    <Container className="p-horiz-0">
      <div className={`${styles.statusGrid} ${styles.head}`}>
        <InputField
          label={`Total Stake`}
          type="number"
          value={stake}
          step="0.01"
          onChange={(val) => setStake(val)}
        />
        <span></span>
        <p>EUR</p>
      </div>
      <div className={`${styles.statusGrid} ${styles.body}`}>
        <div></div>
        <div></div>
        <div className={`${styles.statusHeader} ${styles.correct}`}>
          Correct
        </div>
        <div className={`${styles.statusHeader} ${styles.incorrect}`}>
          Incorrect
        </div>
        <div className={`${styles.statusHeader} ${styles.void}`}>Void</div>

        {odds?.map((odd, i) => (
          <OddsRow
            key={i}
            index={i}
            odd={odd}
            status={statuses[i]}
            onOddChange={(val) => onOddChange(i, val)}
            onStatusChange={(s) => onStatusChange(i, s)}
          />
        ))}
      </div>

      <div className={styles.buttonWrapper}>
        <SlideButton onClick={onCompute}>Compute</SlideButton>
      </div>
    </Container>
  );
};
