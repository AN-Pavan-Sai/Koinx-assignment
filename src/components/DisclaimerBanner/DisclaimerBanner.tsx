import { useState } from 'react';
import styles from './DisclaimerBanner.module.css';

const DISCLAIMER_ITEMS = [
  'Tax loss harvesting is currently not allowed under Indian tax regulations. Please consult your tax advisor before making any decisions.',
  'Tax harvesting does not apply to derivatives or futures. These are handled separately as business income under tax rules.',
  'Price and market value data is fetched from Coingecko, not from individual exchanges. As a result, values may slightly differ from the ones on your exchange.',
  'Some countries do not have a short-term / long-term bifurcation. For now, we are calculating everything as long-term.',
  'Only realized losses are considered for harvesting. Unrealized losses in held assets are not counted.',
];

export default function DisclaimerBanner() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className={styles.banner} role="note" aria-label="Important disclaimer">
      <div
        className={styles.header}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && setIsOpen((prev) => !prev)}
      >
        <div className={styles.iconWrapper}>
          <span className={styles.icon}>i</span>
        </div>
        <p className={styles.headerText}>
          Important notes on the below simulation
        </p>
        <span className={`${styles.chevron} ${isOpen ? styles.open : ''}`} aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>

      {isOpen && (
        <div className={styles.content}>
          <div className={styles.divider} />
          <ul className={styles.list}>
            {DISCLAIMER_ITEMS.map((item, idx) => (
              <li key={idx} className={styles.listItem}>
                <span className={styles.bullet} aria-hidden="true" />
                <span>{item}{' '}
                  {idx === 0 && (
                    <a href="https://koinx.com" target="_blank" rel="noopener noreferrer" className={styles.link}>
                      Know More
                    </a>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
