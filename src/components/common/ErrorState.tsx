import styles from './Common.module.css';

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({
  message = 'Something went wrong while loading data.',
  onRetry,
}: ErrorStateProps) {
  return (
    <div className={styles.errorWrapper} role="alert">
      <span className={styles.errorIcon}>⚠️</span>
      <h3 className={styles.errorTitle}>Failed to Load</h3>
      <p className={styles.errorMessage}>{message}</p>
      {onRetry && (
        <button className={styles.retryBtn} onClick={onRetry} id="retry-btn">
          Try Again
        </button>
      )}
    </div>
  );
}
