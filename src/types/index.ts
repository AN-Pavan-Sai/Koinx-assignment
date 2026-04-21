export interface GainInfo {
  balance: number;
  gain: number;
}

export interface Holding {
  coin: string;
  coinName: string;
  logo: string;
  currentPrice: number;
  totalHolding: number;
  averageBuyPrice: number;
  stcg: GainInfo;
  ltcg: GainInfo;
}

export interface CapitalGainsSplit {
  profits: number;
  losses: number;
}

export interface CapitalGains {
  stcg: CapitalGainsSplit;
  ltcg: CapitalGainsSplit;
}

export interface ComputedGains {
  stcgNet: number;
  ltcgNet: number;
  realisedGains: number;
}
