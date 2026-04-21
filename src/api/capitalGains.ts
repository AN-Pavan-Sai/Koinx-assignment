import type { CapitalGains } from '../types';

const MOCK_CAPITAL_GAINS: { capitalGains: CapitalGains } = {
  capitalGains: {
    stcg: {
      profits: 70200.88,
      losses: 1548.53,
    },
    ltcg: {
      profits: 5020,
      losses: 3050,
    },
  },
};

export const fetchCapitalGains = (): Promise<CapitalGains> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(MOCK_CAPITAL_GAINS.capitalGains), 600);
  });
};
