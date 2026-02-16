import styles from './style.module.scss';

type Props = {
  result: {
    totalReturn: number;
    stakePerCombo: number;
  };
  stake: number;
};

export const CalculateResult = ({ result, stake }: Props) => {
  return (
    <div className={styles.summaryCard}>
      <div className={styles.summaryItem}>
        <span>Total Winnings</span>
        <strong>{result.totalReturn.toFixed(2)}</strong>
      </div>
      <div className={styles.summaryItem}>
        <span>Stake</span> <strong>{stake.toFixed(2)}</strong>
      </div>
      <div className={styles.summaryItem}>
        <span>Stake / Combo</span>
        <strong>{result.stakePerCombo.toFixed(2)}</strong>
      </div>
    </div>
  );
};
