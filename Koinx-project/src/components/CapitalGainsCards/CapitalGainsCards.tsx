import type { CapitalGains } from '../../types';
import { computeGains, formatCurrency } from '../../utils/calculations';
import styles from './CapitalGainsCards.module.css';

interface CapitalGainsCardsProps {
  preGains: CapitalGains;
  afterGains: CapitalGains;
  savings: number;
  loading?: boolean;
}

function GainsTable({
  gains,
  isAfter,
}: {
  gains: CapitalGains;
  isAfter: boolean;
}) {
  const { stcgNet, ltcgNet } = computeGains(gains);

  const formatSign = (val: number) =>
    val < 0 ? `- ₹${formatCurrency(Math.abs(val))}` : `₹${formatCurrency(val)}`;

  return (
    <table className={styles.table} aria-label={isAfter ? 'After harvesting capital gains' : 'Pre harvesting capital gains'}>
      <thead>
        <tr>
          <th></th>
          <th>Short-term</th>
          <th>Long-term</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Profits</td>
          <td>
            <span className={isAfter ? '' : styles.gainPositive}>
              ₹{formatCurrency(gains.stcg.profits)}
            </span>
          </td>
          <td>
            <span className={isAfter ? '' : styles.gainPositive}>
              ₹{formatCurrency(gains.ltcg.profits)}
            </span>
          </td>
        </tr>
        <tr>
          <td>Losses</td>
          <td>
            <span className={isAfter ? '' : styles.gainNegative}>
              - ₹{formatCurrency(gains.stcg.losses)}
            </span>
          </td>
          <td>
            <span className={isAfter ? '' : styles.gainNegative}>
              - ₹{formatCurrency(gains.ltcg.losses)}
            </span>
          </td>
        </tr>
        <tr>
          <td className={styles.tableNetLabel}>Net Capital Gains</td>
          <td>{formatSign(stcgNet)}</td>
          <td>{formatSign(ltcgNet)}</td>
        </tr>
      </tbody>
    </table>
  );
}

function SkeletonCard({ dark = false }: { dark?: boolean }) {
  return (
    <div className={dark ? styles.afterCard : styles.skeletonCard}>
      <div className={`${styles.skeletonRow} ${styles.skeletonTitle} skeleton`} />
      <div className={`${styles.skeletonRow} skeleton`} style={{ width: '100%' }} />
      <div className={`${styles.skeletonRow} skeleton`} style={{ width: '90%' }} />
      <div className={`${styles.skeletonRow} skeleton`} style={{ width: '95%' }} />
      <div className={`${styles.skeletonRow} skeleton`} style={{ width: '60%', marginTop: '1rem' }} />
    </div>
  );
}

export default function CapitalGainsCards({
  preGains,
  afterGains,
  savings,
  loading = false,
}: CapitalGainsCardsProps) {
  if (loading) {
    return (
      <div className={styles.wrapper}>
        <SkeletonCard />
        <SkeletonCard dark />
      </div>
    );
  }

  const preComputed = computeGains(preGains);
  const afterComputed = computeGains(afterGains);

  const formatRealisedSign = (val: number) =>
    val < 0 ? `- ₹${formatCurrency(Math.abs(val))}` : `₹${formatCurrency(val)}`;

  return (
    <div className={styles.wrapper}>
      {/* Pre Harvesting */}
      <div className={styles.preCard}>
        <h2 className={styles.cardTitle}>Pre Harvesting</h2>
        <GainsTable gains={preGains} isAfter={false} />
        <div className={styles.realisedSection}>
          <span className={styles.realisedLabel}>Realised Capital Gains:</span>
          <span className={styles.realisedValue}>
            {formatRealisedSign(preComputed.realisedGains)}
          </span>
        </div>
      </div>

      {/* After Harvesting */}
      <div className={styles.afterCard}>
        <h2 className={styles.afterCardTitle}>After Harvesting</h2>
        <GainsTable gains={afterGains} isAfter={true} />
        <div className={styles.realisedSection}>
          <span className={styles.realisedLabel}>Effective Capital Gains:</span>
          <span className={styles.realisedValue}>
            {formatRealisedSign(afterComputed.realisedGains)}
          </span>
        </div>

        {savings > 0 && (
          <div className={styles.savingsBadge} role="status" aria-live="polite">
            <span className={styles.savingsEmoji}>🎉</span>
            <span className={styles.savingsText}>
              You are going to save upto{' '}
              <span className={styles.savingsAmount}>₹{formatCurrency(savings)}</span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
