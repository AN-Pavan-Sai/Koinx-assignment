import CapitalGainsCards from './components/CapitalGainsCards/CapitalGainsCards';
import DisclaimerBanner from './components/DisclaimerBanner/DisclaimerBanner';
import Header from './components/Header/Header';
import HoldingsTable from './components/HoldingsTable/HoldingsTable';
import { ErrorState } from './components/common/ErrorState';
import { HarvestingProvider, useHarvesting } from './context/HarvestingContext';
import { ThemeProvider } from './context/ThemeContext';
import styles from './App.module.css';

function TaxHarvestingPage() {
  const { state, afterHarvestingGains, savings } = useHarvesting();
  const { loading, error, capitalGains } = state;

  return (
    <div className={styles.app}>
      <Header />
      <main className={styles.main}>
        <div className={styles.pageTitle}>
          <h1 className={styles.pageTitleText}>Tax Harvesting</h1>
          <a
            href="https://koinx.com/tax-harvesting"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.howItWorksLink}
            id="how-it-works-link"
          >
            How it works?
          </a>
        </div>

        <DisclaimerBanner />

        {error ? (
          <div className={styles.errorContainer}>
            <ErrorState message={error} />
          </div>
        ) : (
          <>
            <CapitalGainsCards
              preGains={capitalGains ?? {
                stcg: { profits: 0, losses: 0 },
                ltcg: { profits: 0, losses: 0 },
              }}
              afterGains={afterHarvestingGains ?? {
                stcg: { profits: 0, losses: 0 },
                ltcg: { profits: 0, losses: 0 },
              }}
              savings={savings}
              loading={loading}
            />
            <HoldingsTable />
          </>
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <HarvestingProvider>
        <TaxHarvestingPage />
      </HarvestingProvider>
    </ThemeProvider>
  );
}
