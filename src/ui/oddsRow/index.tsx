import type { BetStatus } from '@/domain/types.ts';
import { InputField } from '@/ui';

import styles from './style.module.scss';

interface OddsRowProps {
  index: number;
  odd: number;
  status: BetStatus;
  onOddChange: (val: number) => void;
  onStatusChange: (status: BetStatus) => void;
}

const statusOptions: BetStatus[] = ['correct', 'incorrect', 'void'];

export const OddsRow = ({
  index,
  odd,
  status,
  onOddChange,
  onStatusChange,
}: OddsRowProps) => {
  return (
    <>
      <InputField
        label={`Odds ${index + 1}`}
        type="number"
        value={odd}
        step="0.01"
        onChange={onOddChange}
      />
      {statusOptions.map((s) => (
        <label key={`${index}-${s}`} className={styles.radioContainer}>
          <input
            type="radio"
            name={`status-${index}`}
            checked={status === s}
            onChange={() => onStatusChange(s)}
          />
          <span className={styles.checkmark}></span>
        </label>
      ))}
    </>
  );
};
