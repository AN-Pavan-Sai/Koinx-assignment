import type { CapitalGains, ComputedGains, Holding } from '../types';

export function computeAfterHarvesting(
  base: CapitalGains,
  selectedHoldings: Holding[]
): CapitalGains {
  let stcgProfitsDelta = 0;
  let stcgLossesDelta = 0;
  let ltcgProfitsDelta = 0;
  let ltcgLossesDelta = 0;

  for (const holding of selectedHoldings) {
    const stcgGain = holding.stcg.gain;
    const ltcgGain = holding.ltcg.gain;

    if (stcgGain > 0) {
      stcgProfitsDelta += stcgGain;
    } else if (stcgGain < 0) {
      stcgLossesDelta += Math.abs(stcgGain);
    }

    if (ltcgGain > 0) {
      ltcgProfitsDelta += ltcgGain;
    } else if (ltcgGain < 0) {
      ltcgLossesDelta += Math.abs(ltcgGain);
    }
  }

  return {
    stcg: {
      profits: base.stcg.profits + stcgProfitsDelta,
      losses: base.stcg.losses + stcgLossesDelta,
    },
    ltcg: {
      profits: base.ltcg.profits + ltcgProfitsDelta,
      losses: base.ltcg.losses + ltcgLossesDelta,
    },
  };
}

export function computeGains(capitalGains: CapitalGains): ComputedGains {
  const stcgNet = capitalGains.stcg.profits - capitalGains.stcg.losses;
  const ltcgNet = capitalGains.ltcg.profits - capitalGains.ltcg.losses;
  const realisedGains = stcgNet + ltcgNet;
  return { stcgNet, ltcgNet, realisedGains };
}

export function formatCurrency(value: number, compact = false): string {
  if (compact && Math.abs(value) >= 1000) {
    return new Intl.NumberFormat('en-IN', {
      maximumFractionDigits: 2,
      minimumFractionDigits: 2,
    }).format(value);
  }
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  }).format(value);
}

export function formatNumber(value: number, maxDecimals = 6): string {
  if (Math.abs(value) < 1e-6 && value !== 0) {
    return value.toExponential(4);
  }
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: maxDecimals,
  }).format(value);
}
