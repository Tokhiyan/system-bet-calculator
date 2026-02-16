import type { SystemBetResult } from '@/domain/types.ts';

import styles from './style.module.scss';

type Props = {
  result: SystemBetResult;
}

export const BetsCalculatorTable = ({
  result
}: Props) => {

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>#</th>
              <th>Combinations</th>
              <th>Odds</th>
              <th>Winnings</th>
            </tr>
          </thead>
          <tbody>
            {result.combinations.map((combo, i) => (
              <tr key={i}>
                <td className={styles.indexCell}>{i + 1}</td>
                <td>
                  <div className={styles.badgeList}>
                    {combo.indices.map((idx, j) => {
                      const statusClass = styles[result.statuses[idx]] || '';
                      return (
                        <span
                          key={j}
                          className={`${styles.comboBadge} ${statusClass}`}
                        >
                          {result.odds[idx]?.toFixed(2) ?? '—'}
                        </span>
                      );
                    })}
                  </div>
                </td>
                <td className={styles.numeric}>{combo.displayOdds.toFixed(2)}</td>
                <td className={styles.numeric}>{combo.payout.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
