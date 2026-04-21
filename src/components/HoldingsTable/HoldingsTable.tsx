import { useRef, useState } from 'react';
import { useHarvesting } from '../../context/HarvestingContext';
import { HoldingRow } from './HoldingRow';
import styles from './HoldingsTable.module.css';

const INITIAL_VISIBLE = 5;

function SkeletonRows() {
  return (
    <>
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className={styles.skeletonRow}>
          <div className={`${styles.skeletonCircle} skeleton`} />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div className={`${styles.skeletonLine} skeleton`} style={{ width: '30%' }} />
            <div className={`${styles.skeletonLine} skeleton`} style={{ width: '50%' }} />
          </div>
          <div className={`${styles.skeletonLine} skeleton`} style={{ width: '80px' }} />
          <div className={`${styles.skeletonLine} skeleton`} style={{ width: '80px' }} />
          <div className={`${styles.skeletonLine} skeleton`} style={{ width: '80px' }} />
        </div>
      ))}
    </>
  );
}

export default function HoldingsTable() {
  const { state, toggleHolding, toggleAll } = useHarvesting();
  const { holdings, selectedIndices, loading } = state;
  const [showAll, setShowAll] = useState(false);
  const tableRef = useRef<HTMLDivElement>(null);

  const displayedHoldings = showAll ? holdings : holdings.slice(0, INITIAL_VISIBLE);

  const allSelected =
    holdings.length > 0 && selectedIndices.size === holdings.length;
  const someSelected = selectedIndices.size > 0 && !allSelected;

  const selectAllRef = useRef<HTMLInputElement>(null);
  if (selectAllRef.current) {
    selectAllRef.current.indeterminate = someSelected;
  }

  const handleViewAll = () => {
    setShowAll((prev) => !prev);
    if (showAll && tableRef.current) {
      tableRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className={styles.tableWrapper} ref={tableRef} id="holdings-table">
      <div className={styles.tableHeader}>
        <h2 className={styles.tableTitle}>Holdings</h2>
      </div>

      {loading ? (
        <SkeletonRows />
      ) : holdings.length === 0 ? (
        <div className={styles.emptyState}>No holdings found.</div>
      ) : (
        <>
          <div className={styles.tableScrollContainer}>
            <table className={styles.table} role="grid" aria-label="Crypto holdings">
              <thead>
                <tr>
                  <th>
                    <input
                      type="checkbox"
                      ref={selectAllRef}
                      id="select-all-checkbox"
                      checked={allSelected}
                      onChange={toggleAll}
                      aria-label="Select all holdings"
                    />
                  </th>
                  <th>Asset</th>
                  <th>
                    Holdings
                    <br />
                    <span style={{ fontWeight: 400, fontSize: '0.65rem' }}>Avg Buy Price</span>
                  </th>
                  <th>Current Price</th>
                  <th>Short-Term Gain</th>
                  <th>Long-Term Gain</th>
                  <th>Amount to Sell</th>
                </tr>
              </thead>
              <tbody>
                {displayedHoldings.map((holding, idx) => (
                  <HoldingRow
                    key={`${holding.coin}-${holding.coinName}-${idx}`}
                    holding={holding}
                    index={idx}
                    isSelected={selectedIndices.has(idx)}
                    onToggle={toggleHolding}
                  />
                ))}
              </tbody>
            </table>
          </div>

          {holdings.length > INITIAL_VISIBLE && (
            <div className={styles.tableFooter}>
              <button
                id="view-all-btn"
                className={styles.viewAllBtn}
                onClick={handleViewAll}
                aria-expanded={showAll}
                aria-controls="holdings-table"
              >
                {showAll ? 'View Less' : `View All (${holdings.length})`}
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  className={`${styles.viewAllChevron} ${showAll ? styles.expanded : ''}`}
                >
                  <path
                    d="M3 5L7 9L11 5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
