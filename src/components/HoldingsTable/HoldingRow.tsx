import { useState } from 'react';
import type { Holding } from '../../types';
import { formatCurrency, formatNumber } from '../../utils/calculations';
import styles from './HoldingsTable.module.css';

interface HoldingRowProps {
  holding: Holding;
  index: number;
  isSelected: boolean;
  onToggle: (index: number) => void;
}

function CoinLogo({ src, alt, symbol }: { src: string; alt: string; symbol: string }) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div className={styles.coinLogoFallback} aria-label={alt}>
        {symbol.slice(0, 2)}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={styles.coinLogo}
      onError={() => setImgError(true)}
      loading="lazy"
    />
  );
}

function formatGain(gain: number): { text: string; cls: string } {
  if (gain === 0) return { text: '₹0.00', cls: '' };
  if (gain > 0) return { text: `+ ₹${formatCurrency(gain)}`, cls: styles.positive };
  return { text: `- ₹${formatCurrency(Math.abs(gain))}`, cls: styles.negative };
}

export function HoldingRow({ holding, index, isSelected, onToggle }: HoldingRowProps) {
  const stcgFormatted = formatGain(holding.stcg.gain);
  const ltcgFormatted = formatGain(holding.ltcg.gain);

  const handleClick = () => onToggle(index);
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onToggle(index);
    }
  };

  return (
    <tr
      className={isSelected ? styles.selected : ''}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="row"
      aria-selected={isSelected}
    >
      <td onClick={(e) => e.stopPropagation()}>
        <input
          type="checkbox"
          id={`holding-checkbox-${index}`}
          checked={isSelected}
          onChange={() => onToggle(index)}
          aria-label={`Select ${holding.coin}`}
        />
      </td>

      {/* Asset */}
      <td>
        <div className={styles.assetCell}>
          <CoinLogo src={holding.logo} alt={holding.coinName} symbol={holding.coin} />
          <div className={styles.coinInfo}>
            <span className={styles.coinSymbol}>{holding.coin}</span>
            <span className={styles.coinName} title={holding.coinName}>
              {holding.coinName}
            </span>
          </div>
        </div>
      </td>

      {/* Holdings / Avg Buy Price */}
      <td>
        <div className={styles.holdingsCell}>
          <span className={styles.holdingAmount}>
            {formatNumber(holding.totalHolding)} {holding.coin}
          </span>
          <span className={styles.holdingPrice}>
            ₹{formatCurrency(holding.averageBuyPrice)} / {holding.coin}
          </span>
        </div>
      </td>

      {/* Current Price */}
      <td>
        <span className={styles.holdingAmount}>₹{formatCurrency(holding.currentPrice)}</span>
      </td>

      {/* Short-Term Gain */}
      <td>
        <div className={styles.gainCell}>
          <span className={`${styles.gainValue} ${stcgFormatted.cls}`}>
            {stcgFormatted.text}
          </span>
          {holding.stcg.balance !== 0 && (
            <span className={styles.gainBalance}>
              {formatNumber(holding.stcg.balance)} {holding.coin}
            </span>
          )}
        </div>
      </td>

      {/* Long-Term Gain */}
      <td>
        <div className={styles.gainCell}>
          <span className={`${styles.gainValue} ${ltcgFormatted.cls}`}>
            {ltcgFormatted.text}
          </span>
          {holding.ltcg.balance !== 0 && (
            <span className={styles.gainBalance}>
              {formatNumber(holding.ltcg.balance)} {holding.coin}
            </span>
          )}
        </div>
      </td>

      {/* Amount to Sell */}
      <td>
        {isSelected ? (
          <span className={styles.amountToSell}>
            {formatNumber(holding.totalHolding)} {holding.coin}
          </span>
        ) : (
          <span className={styles.dashCell}>-</span>
        )}
      </td>
    </tr>
  );
}
